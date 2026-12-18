import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/course/access";
import { COURSE_PRODUCT, currentPriceInr } from "@/lib/course/content";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay } from "@/lib/razorpay";

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "course-order", 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as { email?: string };
  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  try {
    const order = await getRazorpay().orders.create({
      amount: currentPriceInr() * 100,
      currency: "INR",
      // "crs_" keeps this receipt from unlocking the Handbook (see isOtherProductOrder).
      receipt: `crs_${randomUUID().slice(0, 30)}`,
      notes: { product: COURSE_PRODUCT, email },
    });
    return NextResponse.json({ order_id: order.id, amount: order.amount, currency: order.currency });
  } catch (error) {
    console.error("[course] order creation failed:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
