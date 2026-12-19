import { NextRequest, NextResponse } from "next/server";
import { grantAccess } from "@/lib/course/grant";
import { capturedPayment, courseOrderEmail, verifyWebhookSignature } from "@/lib/course/webhook";
import { paidKitOrder, recordKitPurchase } from "@/lib/kits";
import { getRazorpay } from "@/lib/razorpay";

// Razorpay calls this when a payment is captured, even if the buyer closed
// the tab or the UPI app before the checkout could confirm. It grants course
// access and sends the welcome email, so nobody pays and gets nothing.
// Set it up in Razorpay: Account & Settings > Webhooks, URL
// https://productwithrohan.online/api/course/webhook, events payment.captured
// and order.paid, and put the same secret in RAZORPAY_WEBHOOK_SECRET.
// It also delivers the small paid downloads (kits): it saves the purchase
// and emails the buyer their download link.
export async function POST(request: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[course] webhook called but RAZORPAY_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }

  const raw = await request.text();
  if (!verifyWebhookSignature(raw, request.headers.get("x-razorpay-signature"), secret)) {
    return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  }

  let event: unknown;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Bad body." }, { status: 400 });
  }

  const payment = capturedPayment(event);
  // Other events and other products need nothing from us.
  if (!payment) return NextResponse.json({ ok: true, ignored: true });

  try {
    // Read the order from Razorpay rather than trusting the event body.
    const order = await getRazorpay().orders.fetch(payment.orderId);
    const email = courseOrderEmail(order, payment.amountPaise);
    if (!email) {
      const kitOrder = paidKitOrder(order, payment.amountPaise);
      if (!kitOrder) return NextResponse.json({ ok: true, ignored: true });
      const created = await recordKitPurchase({ ...kitOrder, ...payment });
      return NextResponse.json({ ok: true, created });
    }

    const created = await grantAccess({ email, ...payment });
    return NextResponse.json({ ok: true, created });
  } catch (error) {
    // A 5xx makes Razorpay retry the call later.
    console.error("[course] webhook failed:", error);
    return NextResponse.json({ error: "Try again." }, { status: 500 });
  }
}
