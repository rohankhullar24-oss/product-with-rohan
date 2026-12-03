import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { GIFT_TAGS_PRICE_INR } from "@/lib/gift-tags";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay } from "@/lib/razorpay";

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "gift-tags-order", 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }

  try {
    const order = await getRazorpay().orders.create({
      amount: GIFT_TAGS_PRICE_INR * 100,
      currency: "INR",
      receipt: `gt_${randomUUID().slice(0, 30)}`,
      notes: { product: "gift-tags" },
    });
    return NextResponse.json({ order_id: order.id, amount: order.amount, currency: order.currency });
  } catch (error) {
    console.error("[gift-tags] order creation failed:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
