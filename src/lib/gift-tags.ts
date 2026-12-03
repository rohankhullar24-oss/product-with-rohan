import { getRazorpay, verifyRazorpaySignature } from "@/lib/razorpay";

export { GIFT_TAGS_PRICE_INR } from "@/lib/gift-tags-price";

// A valid signature only proves *a* payment was made, so also check what it bought.
export async function isPaidGiftTagOrder(orderId: string, paymentId: string, signature: string) {
  if (!verifyRazorpaySignature(orderId, paymentId, signature)) return false;
  const order = await getRazorpay().orders.fetch(orderId);
  return order.status === "paid" && order.notes?.product === "gift-tags";
}
