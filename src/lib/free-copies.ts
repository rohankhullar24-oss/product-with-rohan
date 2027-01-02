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
const mac = (body: string) => crypto.createHmac("sha256", secret()).update(`free-copy:${body}`).digest("base64url");

export function claimToken(product: string, email: string, now = Date.now()): string {
  const body = Buffer.from(JSON.stringify({ p: product, e: email, x: now + LINK_TTL_MS })).toString("base64url");
  return `${body}.${mac(body)}`;
}

export function readClaim(token: string | undefined, now = Date.now()): { product: string; email: string } | null {
  const [body, sig] = (token ?? "").split(".");
  if (!body || !sig) return null;
  const a = Buffer.from(mac(body));
  const b = Buffer.from(sig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const c = JSON.parse(Buffer.from(body, "base64url").toString()) as { p?: string; e?: string; x?: number };
    if (!c.p || !c.e || !c.x || now > c.x || !freeCopyProduct(c.p)) return null;
    return { product: c.p, email: c.e };
  } catch {
    return null;
  }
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

export type ClaimResult = { state: "ok"; url: string } | { state: "gone" | "already" };

/** Takes the next place and gives access. The database keeps places unique, so two people can't share one. */
export async function claimCopy(product: string, email: string): Promise<ClaimResult> {
  const db = createAdminClient();
  const mine = await db.from("free_copies").select("product, place").eq("email", email).maybeSingle();
  if (mine.error) throw new Error(mine.error.message);
  let place = mine.data?.product === product ? Number(mine.data.place) : 0;
  if (mine.data && !place) return { state: "already" };

  for (let n = 1; !place && n <= PLACES; n++) {
    const { error } = await db.from("free_copies").insert({ product, place: n, email });
    if (!error) place = n;
    else if (error.code !== "23505") throw new Error(error.message);
  }
  if (!place) return { state: "gone" };

  const orderId = `${FREE_COPY_PREFIX}${product}-${place}`;
  if (product === COURSE_SLUG) {
    const { data, error } = await db
      .from("course_purchases")
      .upsert(
        { email, order_id: orderId, payment_id: "free-copy", amount_paise: 0 },
        { onConflict: "order_id", ignoreDuplicates: true },
      )
      .select("id");
    if (error) throw new Error(error.message);
    if (data?.length) await sendWelcome(email, null);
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
