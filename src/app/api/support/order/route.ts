import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay } from "@/lib/razorpay";
import { SUPPORT_RECEIPT_PREFIX, isSupportAmount } from "@/lib/support";

// Starts an optional support payment for SMS Sorter. It unlocks nothing.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "support-order", 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }
  const body = ((await request.json().catch(() => null)) ?? {}) as { amountInr?: unknown };
  if (!isSupportAmount(body.amountInr)) {
    return NextResponse.json({ error: "Choose one of the amounts shown." }, { status: 400 });
  }
  try {
    const order = await getRazorpay().orders.create({
      amount: body.amountInr * 100,
      currency: "INR",
      // "sup_" keeps this receipt from unlocking the Handbook (see isOtherProductOrder).
      receipt: `${SUPPORT_RECEIPT_PREFIX}${randomUUID().slice(0, 30)}`,
      notes: { product: "sms-sorter-support" },
    });
    return NextResponse.json({ order_id: order.id, amount: order.amount, currency: order.currency });
  } catch (error) {
    console.error("[support] order creation failed:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
