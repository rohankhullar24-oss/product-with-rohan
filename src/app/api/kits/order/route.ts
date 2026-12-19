import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getKit } from "@/lib/kits-catalog";
import { KIT_RECEIPT_PREFIX } from "@/lib/kits";
import { isRateLimited } from "@/lib/rate-limit";
import { getRazorpay } from "@/lib/razorpay";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "kits-order", 10, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as { slug?: string; email?: string };
  const kit = getKit(body.slug ?? "");
  const email = (body.email ?? "").trim().toLowerCase();
  if (!kit) return NextResponse.json({ error: "Unknown product." }, { status: 400 });
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter the email where you want your download link." }, { status: 400 });
  }

  try {
    const order = await getRazorpay().orders.create({
      amount: kit.priceInr * 100,
      currency: "INR",
      // "kit_" keeps this receipt from unlocking the Handbook (see isOtherProductOrder).
      receipt: `${KIT_RECEIPT_PREFIX}${randomUUID().slice(0, 30)}`,
      notes: { product: kit.slug, email },
    });
    return NextResponse.json({ order_id: order.id, amount: order.amount, currency: order.currency });
  } catch (error) {
    console.error("[kits] order creation failed:", error);
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 500 });
  }
}
