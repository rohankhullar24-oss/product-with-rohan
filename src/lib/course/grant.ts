// Server-only. Records a verified course purchase and sends the buyer's
// welcome email. Both the checkout's verify step and the Razorpay webhook
// call this, so whichever runs first saves the purchase and sends the email,
// and the other one finds the row already there and sends nothing.

import { createAdminClient } from "@/lib/supabase/admin";
import { notifySale, sendWelcome } from "./mail";

export type Purchase = { email: string; orderId: string; paymentId: string; amountPaise: number };

/** Saves the purchase. Returns true when this call created it (first time). */
export async function grantAccess(p: Purchase): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("course_purchases")
    .upsert(
      { email: p.email.toLowerCase(), order_id: p.orderId, payment_id: p.paymentId, amount_paise: p.amountPaise },
      { onConflict: "order_id", ignoreDuplicates: true },
    )
    .select("id");
  if (error) throw new Error(`course_purchases save: ${error.message}`);
  const created = (data?.length ?? 0) > 0;
  if (created) {
    await Promise.allSettled([
      sendWelcome(p.email, p.paymentId).catch((e) => console.error("[course] welcome email failed:", e)),
      notifySale(p.email, p.amountPaise, p.paymentId).catch((e) => console.error("[course] sale email failed:", e)),
    ]);
  }
  return created;
}
