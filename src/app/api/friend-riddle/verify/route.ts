import { NextRequest, NextResponse } from "next/server";
import { FRIEND_RIDDLE_PRICE_INR, FRIEND_RIDDLE_PRODUCT } from "@/lib/friend-riddle";
import { passToken } from "@/lib/friend-riddle-pass";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay, verifyRazorpaySignature } from "@/lib/razorpay";
import { createAdminClient } from "@/lib/supabase/admin";

/** Checks the payment and hands back the pass that goes into the links. */
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "friend-riddle-verify", 20, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }
  const b = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const [orderId, paymentId, signature] = [b.razorpay_order_id, b.razorpay_payment_id, b.razorpay_signature];
  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }
  try {
    if (!verifyRazorpaySignature(orderId, paymentId, signature)) {
      return NextResponse.json({ error: "That payment didn't check out." }, { status: 400 });
    }
    const rzp = getRazorpay();
    const [order, payment] = await Promise.all([rzp.orders.fetch(orderId), rzp.payments.fetch(paymentId)]);
    const paid =
      payment.order_id === orderId &&
      payment.status === "captured" &&
      order.notes?.product === FRIEND_RIDDLE_PRODUCT &&
      Number(payment.amount) >= FRIEND_RIDDLE_PRICE_INR * 100;
    if (!paid) return NextResponse.json({ error: "That payment hasn't gone through yet." }, { status: 402 });

    // Counted as a sale. No name and no email: this product asks for neither.
    const { error } = await createAdminClient()
      .from("kit_purchases")
      .upsert(
        { order_id: orderId, product: FRIEND_RIDDLE_PRODUCT, email: "", payment_id: paymentId, amount_paise: Number(payment.amount) },
        { onConflict: "order_id", ignoreDuplicates: true },
      );
    if (error) console.error("[friend-riddle] sale not recorded:", error.message);
    return NextResponse.json({ pass: { o: orderId, t: passToken(orderId) } });
  } catch (error) {
    console.error("[friend-riddle] verify failed:", error);
    return NextResponse.json({ error: "I couldn't check that payment." }, { status: 502 });
  }
}
