import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { FRIEND_RIDDLE_PRICE_INR, FRIEND_RIDDLE_PRODUCT, FRIEND_RIDDLE_RECEIPT } from "@/lib/friend-riddle";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay } from "@/lib/razorpay";

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "friend-riddle-order", 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }
  try {
    const order = await getRazorpay().orders.create({
      amount: FRIEND_RIDDLE_PRICE_INR * 100,
      currency: "INR",
      receipt: `${FRIEND_RIDDLE_RECEIPT}${randomUUID().slice(0, 30)}`,
      notes: { product: FRIEND_RIDDLE_PRODUCT },
    });
    return NextResponse.json({ order_id: order.id, amount: order.amount, currency: order.currency });
  } catch (error) {
    console.error("[friend-riddle] order failed:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
