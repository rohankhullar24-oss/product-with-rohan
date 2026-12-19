import { NextRequest, NextResponse } from "next/server";
import { downloadPath, recordKitPurchase, verifyKitCheckout } from "@/lib/kits";
import { isRateLimited } from "@/lib/rate-limit";
import { verifyRazorpaySignature } from "@/lib/razorpay";

// Called by the checkout after Razorpay says the payment went through.
// Saves the purchase, emails the buyer their link and returns the download page.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "kits-verify", 20, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
  }
  const b = (await request.json().catch(() => ({}))) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  const orderId = b.razorpay_order_id ?? "";
  const paymentId = b.razorpay_payment_id ?? "";
  if (!orderId || !paymentId || !b.razorpay_signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  try {
    if (!verifyRazorpaySignature(orderId, paymentId, b.razorpay_signature)) {
      return NextResponse.json({ error: "Payment not verified." }, { status: 400 });
    }
    const found = await verifyKitCheckout(orderId, paymentId);
    if (!found) return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
    await recordKitPurchase({ ...found, orderId, paymentId });
    return NextResponse.json({ ok: true, url: downloadPath(found.kit.slug, orderId) });
  } catch (error) {
    console.error("[kits] verify failed:", error);
    return NextResponse.json(
      { error: `We couldn't confirm that payment yet. If you were charged, email hello@productwithrohan.online with payment ID ${paymentId}.` },
      { status: 502 },
    );
  }
}
