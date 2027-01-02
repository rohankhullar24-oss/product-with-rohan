// Server-only. A few free copies of each product in return for an honest review.
// The steps: ask with an email, press a button on the link that arrives, get the
// files. The place is theirs whatever they write, or if they write nothing.

import crypto from "crypto";
import { COURSE } from "@/lib/course/content";
import { sendWelcome } from "@/lib/course/mail";
import { getKit } from "@/lib/kits-catalog";
import { SITE_URL, downloadPath, sendKitLinks } from "@/lib/kits";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { COURSE_SLUG, FREE_COPY_PREFIX } from "@/lib/reviews";
import { createAdminClient } from "@/lib/supabase/admin";

export const PLACES = 5;
const LINK_TTL_MS = 48 * 3600_000;

export const FREE_COPY_PRODUCTS = [
  { slug: COURSE_SLUG, name: COURSE.name, note: "The full course, with the Handbook and all four kits" },
  { slug: "handbook", name: "The Product Manager Handbook", note: "278 pages in five volumes" },
  { slug: "ai-pm-interview-pack", name: "The AI PM Interview Pack", note: "60 questions and 4 worked answers" },
  { slug: "pm-resume-kit", name: "The PM Resume and Portfolio Kit", note: "Word templates and 40 bullets" },
  { slug: "ai-prd-eval-kit", name: "The AI PRD and Eval Kit", note: "A spec template and a test sheet" },
  { slug: "ai-prompt-pack", name: "The AI Prompt Pack for Product Managers", note: "50 prompts" },
];

export const freeCopyProduct = (slug: string) => FREE_COPY_PRODUCTS.find((p) => p.slug === slug);

function secret(): string {
  const s = process.env.COURSE_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET;
  if (!s) throw new Error("COURSE_ACCESS_SECRET / RAZORPAY_KEY_SECRET is not set.");
  return s;
}
// Encrypted, so the address in the link shows nothing about the person.
const key = () => crypto.createHash("sha256").update(`free-copy:${secret()}`).digest();

export function claimToken(product: string, email: string, now = Date.now()): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const text = JSON.stringify({ p: product, e: email, x: now + LINK_TTL_MS });
  const body = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

export function readClaim(token: string | undefined, now = Date.now()): { product: string; email: string } | null {
  try {
    const raw = Buffer.from(token ?? "", "base64url");
    if (raw.length < 30) return null;
    const decipher = crypto.createDecipheriv("aes-256-gcm", key(), raw.subarray(0, 12));
    decipher.setAuthTag(raw.subarray(12, 28));
    const text = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
    const c = JSON.parse(text) as { p?: string; e?: string; x?: number };
    if (!c.p || !c.e || !c.x || now > c.x || !freeCopyProduct(c.p)) return null;
    return { product: c.p, email: c.e };
  } catch {
    return null;
  }
}

// Addresses that are thrown away after use. Not complete; the limit per network does the rest.
const THROWAWAY =
  /(^|\.)(mailinator\.com|guerrillamail\.(com|net|org|biz|de)|sharklasers\.com|yopmail\.(com|fr|net)|10minutemail\.(com|net)|temp-mail\.(org|io)|tempmail\.(com|dev|plus)|tempmailo\.com|trashmail\.(com|de)|getnada\.com|throwawaymail\.com|maildrop\.cc|dispostable\.com|fakeinbox\.com|mail\.tm|moakt\.(com|cc)|emailondeck\.com|mohmal\.com|mintemail\.com)$/;
export const isThrowaway = (email: string) => THROWAWAY.test(email.slice(email.lastIndexOf("@") + 1));

/** The same inbox written in other ways (me+1@, m.e@gmail.com) counts as one person. */
export function personKey(email: string): string {
  const at = email.lastIndexOf("@");
  let name = email.slice(0, at).toLowerCase().split("+")[0];
  let domain = email.slice(at + 1).toLowerCase();
  if (domain === "googlemail.com") domain = "gmail.com";
  if (domain === "gmail.com") name = name.replaceAll(".", "");
  return `${name}@${domain}`;
}

/** A scrambled form of the network address. It can't be turned back, and it's used only to limit copies. */
export function networkKey(request: Request): string {
  let ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  // One home or phone holds a whole IPv6 block (the first four groups), so count the block.
  if (ip.includes(":") && !ip.includes(".")) ip = ip.split("::")[0].split(":").slice(0, 4).join(":");
  return crypto.createHmac("sha256", key()).update(ip).digest("hex").slice(0, 32);
}

/** Places left for each product. If the count can't be read, nothing is offered. */
export async function placesLeft(): Promise<Record<string, number>> {
  const left = Object.fromEntries(FREE_COPY_PRODUCTS.map((p) => [p.slug, 0]));
  try {
    const { data, error } = await createAdminClient().from("free_copies").select("product");
    if (error) throw new Error(error.message);
    for (const p of FREE_COPY_PRODUCTS) {
      left[p.slug] = Math.max(0, PLACES - (data ?? []).filter((r) => r.product === p.slug).length);
    }
  } catch (err) {
    console.error("[free-copies] count failed:", err);
  }
  return left;
}

export async function sendClaimLink(product: string, email: string) {
  const name = freeCopyProduct(product)!.name;
  const { error } = await getResend().emails.send({
    from: `Product With Rohan <${HANDBOOK_FROM_EMAIL}>`,
    to: email,
    replyTo: HANDBOOK_FROM_EMAIL,
    subject: `Your free copy of ${name}`,
    text: [
      `You asked for a free copy of ${name}.`,
      ``,
      `Open this page and press "Get my copy". The link works for 48 hours, while places last:`,
      `${SITE_URL}/free-copies/confirm?t=${encodeURIComponent(claimToken(product, email))}`,
      ``,
      `In about a week I'll send one email asking what you thought. Write what's true, good or bad. Your copy is yours either way.`,
      ``,
      `If you didn't ask for this, you can ignore this email.`,
      ``,
      `Rohan`,
    ].join("\n"),
  });
  if (error) throw new Error(error.message);
}

export type ClaimResult = { state: "ok"; url: string } | { state: "gone" | "already" | "network" };

/** Takes the next place and gives access. The database picks the place, one person at a time, and keeps every limit. */
export async function claimCopy(product: string, email: string, network: string): Promise<ClaimResult> {
  const db = createAdminClient();
  const claimed = await db.rpc("claim_free_copy", {
    p_product: product,
    p_email: email,
    p_person: personKey(email),
    p_network: network,
  });
  if (claimed.error) throw new Error(claimed.error.message);
  const place = Number(claimed.data);
  if (place === -1) return { state: "already" };
  if (place === -2) return { state: "network" };
  if (!(place >= 1 && place <= PLACES)) return { state: "gone" };

  const orderId = `${FREE_COPY_PREFIX}${product}-${place}`;
  if (product === COURSE_SLUG) {
    const { error } = await db
      .from("course_purchases")
      .upsert(
        { email, order_id: orderId, payment_id: "free-copy", amount_paise: 0 },
        { onConflict: "order_id", ignoreDuplicates: true },
      );
    if (error) throw new Error(error.message);
    // Sent every time, so a second press helps when the first email failed.
    await sendWelcome(email, null);
    return { state: "ok", url: "/course#buy" };
  }

  const kit = getKit(product)!;
  const { data, error } = await db
    .from("kit_purchases")
    .upsert(
      { order_id: orderId, product, email, payment_id: "free-copy", amount_paise: 0 },
      { onConflict: "order_id", ignoreDuplicates: true },
    )
    .select("order_id");
  if (error) throw new Error(error.message);
  if (data?.length) await sendKitLinks(email, [{ kit, orderId }]);
  return { state: "ok", url: downloadPath(product, orderId) };
}
