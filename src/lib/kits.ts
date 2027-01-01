// Server-only. Orders, purchase records, download links and emails for the
// small paid downloads in kits-catalog.ts. Never import from a Client Component.

import crypto from "crypto";
import { readFile } from "fs/promises";
import path from "path";
import { getKit, lowestPriceInr, type Kit, type KitFile } from "@/lib/kits-catalog";
import { getRazorpay } from "@/lib/razorpay";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";

export const KIT_RECEIPT_PREFIX = "kit_";
export const SITE_URL = "https://productwithrohan.online";
const OWNER = process.env.COURSE_WAITLIST_TO_EMAIL ?? HANDBOOK_FROM_EMAIL;

function secret(): string {
  const s = process.env.COURSE_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET;
  if (!s) throw new Error("COURSE_ACCESS_SECRET / RAZORPAY_KEY_SECRET is not set.");
  return s;
}

/** A token that proves the link came from us. It never expires, so buyers can bookmark it. */
export function downloadToken(slug: string, orderId: string): string {
  return crypto.createHmac("sha256", secret()).update(`kit-download:${slug}:${orderId}`).digest("base64url");
}

export function checkToken(slug: string, orderId: string, token: string): boolean {
  const a = Buffer.from(downloadToken(slug, orderId));
  const b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function downloadPath(slug: string, orderId: string): string {
  return `/products/${slug}?o=${encodeURIComponent(orderId)}&t=${downloadToken(slug, orderId)}`;
}

type Order = { status?: string; amount?: unknown; amount_paid?: unknown; receipt?: string | null; notes?: unknown };

/** The kit and buyer email when this Razorpay order is a fully paid kit order, else null. */
export function paidKitOrder(order: Order, amountPaise?: number): { kit: Kit; email: string } | null {
  const notes = (order.notes ?? {}) as Record<string, unknown>;
  const kit = typeof notes.product === "string" ? getKit(notes.product) : undefined;
  if (!kit || !(order.receipt ?? "").startsWith(KIT_RECEIPT_PREFIX)) return null;
  if (typeof notes.email !== "string" || !notes.email) return null;
  const paid = amountPaise ?? Number(order.amount_paid);
  // The order holds the price of the moment it was made, so a payment that lands just after an offer ends still counts.
  if (!(paid >= Number(order.amount) && paid >= lowestPriceInr(kit) * 100)) return null;
  if (amountPaise === undefined && order.status !== "paid") return null;
  return { kit, email: notes.email.toLowerCase() };
}

export type KitPurchase = { kit: Kit; email: string; orderId: string; paymentId: string; amountPaise: number };

/**
 * Saves the purchase and, the first time only, emails the buyer their link
 * and tells Rohan about the sale. The checkout's verify step and the webhook
 * both call this; whichever runs second finds the row and sends nothing.
 */
export async function recordKitPurchase(p: KitPurchase): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("kit_purchases")
    .upsert(
      { order_id: p.orderId, product: p.kit.slug, email: p.email, payment_id: p.paymentId, amount_paise: p.amountPaise },
      { onConflict: "order_id", ignoreDuplicates: true },
    )
    .select("order_id");
  if (error) throw new Error(`kit_purchases save: ${error.message}`);
  const created = (data?.length ?? 0) > 0;
  if (created) {
    await Promise.allSettled([
      sendKitLinks(p.email, [{ kit: p.kit, orderId: p.orderId }], p.paymentId).catch((e) =>
        console.error("[kits] buyer email failed:", e),
      ),
      notifyKitSale(p).catch((e) => console.error("[kits] sale email failed:", e)),
    ]);
  }
  return created;
}

/** Whether this order was recorded as a paid purchase of this kit. */
export async function hasKitPurchase(slug: string, orderId: string): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("kit_purchases")
    .select("order_id")
    .eq("order_id", orderId)
    .eq("product", slug)
    .maybeSingle();
  if (error) throw new Error(`kit_purchases read: ${error.message}`);
  return !!data;
}

/** Every kit order recorded for this email. */
export async function purchasesForEmail(email: string): Promise<{ kit: Kit; orderId: string }[]> {
  const { data, error } = await createAdminClient()
    .from("kit_purchases")
    .select("order_id, product")
    .ilike("email", email.replace(/[\\%_]/g, (c) => `\\${c}`))
    .order("created_at", { ascending: true });
  if (error) throw new Error(`kit_purchases read: ${error.message}`);
  return (data ?? []).flatMap((r) => {
    const kit = getKit(r.product);
    return kit ? [{ kit, orderId: r.order_id }] : [];
  });
}

export async function loadKitFile(file: KitFile): Promise<Buffer | null> {
  if (file.onDisk) {
    // The Handbook files ship with the site (see outputFileTracingIncludes).
    return readFile(path.join(process.cwd(), "handbook-assets", path.basename(file.path))).catch(() => null);
  }
  const { data, error } = await createAdminClient().from("kit_files").select("data_b64").eq("path", file.path).maybeSingle();
  if (error) throw new Error(`kit_files ${file.path}: ${error.message}`);
  return data?.data_b64 ? Buffer.from(data.data_b64, "base64") : null;
}

/** Checks the signature from the checkout and that the order really is a paid kit order. */
export async function verifyKitCheckout(orderId: string, paymentId: string) {
  const rzp = getRazorpay();
  const [order, payment] = await Promise.all([rzp.orders.fetch(orderId), rzp.payments.fetch(paymentId)]);
  if (payment.order_id !== orderId || payment.status !== "captured") return null;
  const found = paidKitOrder(order as Order, Number(payment.amount));
  return found ? { ...found, amountPaise: Number(payment.amount) } : null;
}

export async function sendKitLinks(email: string, items: { kit: Kit; orderId: string }[], paymentId?: string) {
  const lines = items.flatMap(({ kit, orderId }) => [kit.name, `${SITE_URL}${downloadPath(kit.slug, orderId)}`, ``]);
  const one = items.length === 1 ? items[0].kit : null;
  const { error } = await getResend().emails.send({
    from: `Product With Rohan <${HANDBOOK_FROM_EMAIL}>`,
    to: email,
    replyTo: HANDBOOK_FROM_EMAIL,
    subject: one ? `Your download: ${one.name}` : "Your Product With Rohan downloads",
    text: [
      paymentId ? `Thanks for buying ${one?.name ?? "from Product With Rohan"}.` : `Here are your download links.`,
      ``,
      `Download your files here. The link keeps working, so you can bookmark it, and you'll get any updated version there for free:`,
      ``,
      ...lines,
      paymentId ? `Payment ID: ${paymentId}` : ``,
      `Questions or a problem with the file? Just reply to this email.`,
      ``,
      `Rohan`,
    ].join("\n"),
  });
  if (error) throw new Error(error.message);
}

async function notifyKitSale(p: KitPurchase) {
  const { error } = await getResend().emails.send({
    from: `Product With Rohan <${HANDBOOK_FROM_EMAIL}>`,
    to: OWNER,
    subject: `Sale: ${p.kit.name}, ₹${p.amountPaise / 100}`,
    text: `New sale of ${p.kit.name}.\n\nBuyer: ${p.email}\nAmount: ₹${p.amountPaise / 100}\nPayment ID: ${p.paymentId}\nOrder ID: ${p.orderId}\n`,
  });
  if (error) throw new Error(error.message);
}
