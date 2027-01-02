// Server-only. Review links, saved reviews and the review request email.

import crypto from "crypto";
import { COURSE } from "@/lib/course/content";
import { KITS } from "@/lib/kits-catalog";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { unsubscribeUrlFor } from "@/lib/email/welcome";

const SITE_URL = "https://productwithrohan.online";
export const COURSE_SLUG = "ai-pm-course";
/** Free copies use this order id, so their reviews can be labelled. */
export const FREE_COPY_PREFIX = "free-copy-";

/** Everything on sale, with its name. The riddle book is sold on Topmate, so it has no order here. */
export const REVIEW_PRODUCTS: { slug: string; name: string }[] = [
  { slug: COURSE_SLUG, name: COURSE.name },
  ...KITS.map((k) => ({ slug: k.slug, name: k.name })),
  { slug: "riddle-book", name: "Solve Before You Scroll: 100 Riddles with Answers" },
];

export const productName = (slug: string) => REVIEW_PRODUCTS.find((p) => p.slug === slug)?.name;

function secret(): string {
  const s = process.env.COURSE_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET;
  if (!s) throw new Error("COURSE_ACCESS_SECRET / RAZORPAY_KEY_SECRET is not set.");
  return s;
}

export function reviewToken(product: string, orderId: string): string {
  return crypto.createHmac("sha256", secret()).update(`review:${product}:${orderId}`).digest("base64url");
}

export function checkReviewToken(product: string, orderId: string, token: string): boolean {
  const a = Buffer.from(reviewToken(product, orderId));
  const b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function reviewPath(product: string, orderId: string): string {
  return `/review?${new URLSearchParams({ p: product, o: orderId, t: reviewToken(product, orderId) })}`;
}

export type ShownReview = { id: number; rating: number; message: string; name: string | null; role: string | null; free_copy: boolean };

/** Reviews approved for this product's page, newest first. An empty list means the page shows nothing. */
export async function shownReviews(product: string): Promise<{ count: number; average: number; items: ShownReview[] }> {
  const none = { count: 0, average: 0, items: [] };
  try {
    const { data, error } = await createAdminClient()
      .from("product_reviews")
      .select("id, rating, message, name, role, free_copy")
      .eq("product", product)
      .eq("status", "shown")
      .eq("show_ok", true)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    if (!data?.length) return none;
    const average = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
    return { count: data.length, average, items: data.slice(0, 12) as ShownReview[] };
  } catch (err) {
    console.error("[reviews] read failed:", err);
    return none;
  }
}

/** The one email a buyer gets about a week after they paid. It asks for the truth, not for praise. */
export function reviewRequestEmail(product: string, orderId: string, email: string) {
  const name = productName(product) ?? "your purchase";
  const free = orderId.startsWith(FREE_COPY_PREFIX);
  return {
    subject: `How was ${name}?`,
    text: [
      `Hi,`,
      ``,
      `${free ? "You got a free copy of" : "You bought"} ${name} about a week ago. Could you tell me how it's been? Good or bad, both help.`,
      ``,
      `It takes about a minute:`,
      `${SITE_URL}${reviewPath(product, orderId)}`,
      ``,
      `Haven't opened it yet? That's useful to know too. Just reply and say so.`,
      ``,
      `You choose whether your words and name show on the site. I don't edit reviews, and I don't leave out the bad ones.`,
      ``,
      `Rohan`,
      ``,
      `This is the only email I'll send you about a review.`,
      `Stop all emails: ${unsubscribeUrlFor(email)}`,
    ].join("\n"),
  };
}

const DAY = 24 * 3600_000;
// Buyers before this date weren't told about this email, so they never get it.
const ASK_BUYERS_SINCE = process.env.REVIEW_ASK_SINCE ?? "2027-01-03T00:00:00+05:30";

/** Run by the daily cron: asks each person once, 7 to 21 days after they paid or claimed. */
export async function sendReviewRequests(now = Date.now()): Promise<number> {
  const db = createAdminClient();
  const from = new Date(Math.max(now - 21 * DAY, Date.parse(ASK_BUYERS_SINCE))).toISOString();
  const to = new Date(now - 7 * DAY).toISOString();
  const [kits, course] = await Promise.all([
    db.from("kit_purchases").select("order_id, product, email").gte("created_at", from).lte("created_at", to).limit(100),
    db.from("course_purchases").select("order_id, email").eq("revoked", false).gte("created_at", from).lte("created_at", to).limit(100),
  ]);
  if (kits.error) throw new Error(kits.error.message);
  if (course.error) throw new Error(course.error.message);
  const due = [
    ...(kits.data ?? []),
    ...(course.data ?? []).map((r) => ({ ...r, product: COURSE_SLUG })),
  ].filter((r) => productName(r.product));
  if (!due.length) return 0;

  const { data: unsubs, error: unsubError } = await db.from("mailing_unsubscribes").select("email");
  if (unsubError) throw new Error(unsubError.message);
  const blocked = new Set((unsubs ?? []).map((u) => String(u.email).toLowerCase()));

  let sent = 0;
  for (const r of due) {
    if (blocked.has(r.email.toLowerCase())) continue;
    // One email for each person, whatever they bought. Claim it first, so a second run sends nothing.
    const { data: claimed, error } = await db
      .from("review_requests")
      .upsert(
        { email: r.email.toLowerCase(), product: r.product, order_id: r.order_id },
        { onConflict: "email", ignoreDuplicates: true },
      )
      .select("email");
    if (error) throw new Error(error.message);
    if (!claimed?.length) continue;
    const mail = reviewRequestEmail(r.product, r.order_id, r.email);
    const { error: sendError } = await getResend().emails.send({
      from: `Rohan from Product With Rohan <${HANDBOOK_FROM_EMAIL}>`,
      to: r.email,
      replyTo: HANDBOOK_FROM_EMAIL,
      ...mail,
    });
    if (sendError) console.error("[reviews] request failed:", sendError.message);
    else sent++;
  }
  return sent;
}
