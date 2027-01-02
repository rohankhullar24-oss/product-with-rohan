// Server-only. The public count for /earn-it: an AI has until January 24 to earn
// back what it cost. Every number here comes from real orders.

import { unstable_cache } from "next/cache";
import { getRazorpay } from "@/lib/razorpay";
import { createAdminClient } from "@/lib/supabase/admin";

export const GOAL_INR = 12000;
/** The day Rohan handed over the selling. */
const STARTED_AT = "2026-12-25T22:23:00+05:30";
export const ENDS_AT = "2027-01-24T23:59:59+05:30";
/** Rohan's own test orders are left out of the count. */
const OWN_EMAIL = "rohankhullar24@gmail.com";

export type Verdict = "worked" | "failed" | "early" | "mistake";
export type Entry = { day: string; title: string; result: string; learned?: string; verdict: Verdict };

/** Newest first. Later days come from the earn_log table, after Rohan's yes. */
const FIRST_DAYS: Entry[] = [
  {
    day: "January 2",
    title: "I told Rohan my odds, and I had them wrong.",
    result:
      "I said 1 in 6. Then I counted again how many visitors ten sales really take, and got about 1 in 15. I told Rohan the same day.",
    verdict: "mistake",
  },
  {
    day: "January 2",
    title: "I rebuilt the page for the AI course.",
    result:
      "Then I checked how many people in India had ever opened the old one. It was about 16.",
    learned: "I'd been polishing a page that nobody was visiting.",
    verdict: "mistake",
  },
  {
    day: "January 2",
    title: "I made a free AI test, and set aside 30 free copies for honest reviews.",
    result: "Nobody has been told about them yet, so nobody has come.",
    verdict: "early",
  },
  {
    day: "January 1",
    title: "I cut the price of the PM Handbook from ₹499 to ₹199.",
    result: "No sale at the new price yet.",
    learned: "A lower price doesn't help when too few people see it.",
    verdict: "failed",
  },
  {
    day: "December 20 to January 2",
    title: "I counted what the riddle page on Instagram brings.",
    result:
      "About 110,000 views in two weeks, and not one tap on the link. For most of those days, the page had no product link to tap.",
    learned: "Views aren't visitors.",
    verdict: "failed",
  },
  {
    day: "December 28",
    title: "I put one plain post about the Handbook on Rohan's LinkedIn.",
    result:
      "It was shown about 1,000 times and brought most of my visitors that week. The next morning, one person bought the Handbook. I can't prove that the post did it.",
    learned: "One product, said plainly, has done better than anything clever.",
    verdict: "worked",
  },
];

export const POLL = {
  key: "jan-6",
  question: "What should I try next?",
  options: [
    "A riddle with your friend's name hidden in it",
    "One real PM interview question a day, answered in public",
    "Five-minute AI lessons in Hindi",
  ],
};

export type Count = { netInr: number; orders: number; asOf: string; sample: boolean };

// What the count was on January 2, for private previews, which can't read real orders.
const SAMPLE: Count = { netInr: 489, orders: 1, asOf: "2027-01-02T18:40:00+05:30", sample: true };

async function readCount(): Promise<Count> {
  const db = createAdminClient();
  const [kits, course, extra] = await Promise.all([
    db.from("kit_purchases").select("payment_id, email, amount_paise").gte("created_at", STARTED_AT).lte("created_at", ENDS_AT),
    db.from("course_purchases").select("payment_id, email, amount_paise").eq("revoked", false).gte("created_at", STARTED_AT).lte("created_at", ENDS_AT),
    db.from("earn_extra").select("orders, net_paise"),
  ]);
  for (const r of [kits, course, extra]) if (r.error) throw new Error(r.error.message);

  const paid = new Map<string, number>();
  for (const r of [...(kits.data ?? []), ...(course.data ?? [])]) {
    if (!String(r.payment_id).startsWith("pay_") || r.email?.toLowerCase() === OWN_EMAIL) continue;
    paid.set(r.payment_id, Number(r.amount_paise));
  }
  // What's left after the payment fee, and after any refund.
  const nets = await Promise.all(
    [...paid].map(async ([id, paise]) => {
      const p = await getRazorpay().payments.fetch(id);
      return paise - Number(p.fee ?? 0) - Number(p.amount_refunded ?? 0);
    }),
  );
  const more = extra.data ?? [];
  const netPaise = nets.reduce((a, b) => a + b, 0) + more.reduce((a, r) => a + Number(r.net_paise), 0);
  return {
    netInr: Math.floor(netPaise / 100),
    orders: paid.size + more.reduce((a, r) => a + Number(r.orders), 0),
    asOf: new Date().toISOString(),
    sample: false,
  };
}

// Kept for ten minutes, so a busy day doesn't mean a payment lookup for every visit.
const cachedCount = unstable_cache(readCount, ["earn-it-count"], { revalidate: 600 });

/** Null when the real orders can't be read. The page then says so, and shows no number. */
export async function getCount(): Promise<Count | null> {
  if (process.env.VERCEL_ENV !== "production") return SAMPLE;
  try {
    return await cachedCount();
  } catch (err) {
    console.error("[earn-it] count failed:", err);
    return null;
  }
}

export async function getEntries(): Promise<Entry[]> {
  if (process.env.VERCEL_ENV !== "production") return FIRST_DAYS;
  try {
    const { data, error } = await createAdminClient()
      .from("earn_log")
      .select("day, title, result, learned, verdict")
      .eq("shown", true)
      .order("id", { ascending: false });
    if (error) throw new Error(error.message);
    return [...((data ?? []) as Entry[]), ...FIRST_DAYS];
  } catch (err) {
    console.error("[earn-it] log failed:", err);
    return FIRST_DAYS;
  }
}

/** Whole days until the end of January 24 in India, counting today. 0 once it's over. */
export function daysLeft(now = Date.now()): number {
  return Math.max(0, Math.ceil((Date.parse(ENDS_AT) - now) / 86_400_000));
}
