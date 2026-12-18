import { NextRequest, NextResponse } from "next/server";
import { accessCookie } from "@/lib/course/access";
import { COURSE, COURSE_PRODUCT } from "@/lib/course/content";
import { notifySale, sendWelcome } from "@/lib/course/mail";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay, verifyRazorpaySignature } from "@/lib/razorpay";
import { HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// True once Razorpay shows this payment as captured for this course order.
async function isPaid(orderId: string, paymentId: string): Promise<{ ok: boolean; email?: string; amount?: number }> {
  const rp = getRazorpay();
  for (let attempt = 0; attempt < 3; attempt++) {
    const order = await rp.orders.fetch(orderId);
    const email = typeof order.notes?.email === "string" ? order.notes.email : undefined;
    if (order.notes?.product !== COURSE_PRODUCT || !email) return { ok: false };
    const payment = await rp.payments.fetch(paymentId);
    const captured = order.status === "paid" || payment.status === "captured";
    if (
      captured &&
      payment.order_id === orderId &&
      Number(payment.amount) >= COURSE.foundingPriceInr * 100
    ) {
      return { ok: true, email, amount: Number(payment.amount) };
    }
    if (payment.status === "failed") return { ok: false };
    await sleep(1500);
  }
  return { ok: false };
}

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "course-verify", 20, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  try {
    if (!verifyRazorpaySignature(orderId, paymentId, signature)) {
      return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
    }
  } catch (error) {
    console.error("[course] signature check failed:", error);
    return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
  }

  let result: Awaited<ReturnType<typeof isPaid>>;
  try {
    result = await isPaid(orderId, paymentId);
  } catch (error) {
    console.error("[course] Razorpay lookup failed:", error);
    return NextResponse.json({ error: "Couldn't confirm the payment yet. Please try again." }, { status: 502 });
  }
  if (!result.ok || !result.email) {
    return NextResponse.json({ error: "Payment not confirmed yet." }, { status: 402 });
  }
  const email = result.email;

  const { error: saveError } = await createAdminClient()
    .from("course_purchases")
    .upsert(
      { email, order_id: orderId, payment_id: paymentId, amount_paise: result.amount },
      { onConflict: "order_id", ignoreDuplicates: true },
    );
  if (saveError) {
    console.error("[course] purchase save failed:", saveError);
    return NextResponse.json(
      { error: `Your payment went through, but access didn't save. Email ${HANDBOOK_FROM_EMAIL} with payment ID ${paymentId}.` },
      { status: 500 },
    );
  }

  await Promise.allSettled([
    sendWelcome(email, paymentId).catch((e) => console.error("[course] welcome email failed:", e)),
    notifySale(email, result.amount ?? 0, paymentId).catch((e) => console.error("[course] sale email failed:", e)),
  ]);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(accessCookie(email));
  return res;
}
