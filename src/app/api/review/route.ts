import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { FREE_COPY_PREFIX, checkReviewToken, productName } from "@/lib/reviews";
import { createAdminClient } from "@/lib/supabase/admin";

const OWNER = process.env.COURSE_WAITLIST_TO_EMAIL ?? HANDBOOK_FROM_EMAIL;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Saves a review for any product. A review from a buyer's own link is marked
// with its order; sending again from the same link replaces the first one.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "review", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const product = clip(body.product, 60);
  const rating = Number(body.rating);
  const message = clip(body.message, 2000);
  const name = clip(body.name, 80);
  const role = clip(body.role, 100);
  const email = clip(body.email, 200).toLowerCase();
  const showOk = body.show === true;
  if (!productName(product)) return NextResponse.json({ error: "Choose what you're reviewing." }, { status: 400 });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Tap a number from 1 to 5." }, { status: 400 });
  }
  if (message.length < 10) return NextResponse.json({ error: "Write a sentence about it." }, { status: 400 });

  const o = clip(body.order, 120);
  const verified = Boolean(o) && checkReviewToken(product, o, clip(body.token, 200));
  const orderId = verified ? o : null;
  if (!verified && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Add the email you bought it with, so I can check it." }, { status: 400 });
  }

  const db = createAdminClient();
  // Someone with a free copy may write without their own link. Label that review too.
  let freeCopy = verified && o.startsWith(FREE_COPY_PREFIX);
  if (!verified) {
    const { data } = await db.from("free_copies").select("email").eq("product", product).eq("email", email).maybeSingle();
    freeCopy = Boolean(data);
  }

  const row = {
    product,
    rating,
    message,
    name: name || null,
    role: role || null,
    show_ok: showOk,
    free_copy: freeCopy,
    order_id: orderId,
    email: verified ? null : email,
    status: "new",
  };
  const table = db.from("product_reviews");
  const { error } = verified ? await table.upsert(row, { onConflict: "product,order_id" }) : await table.insert(row);
  if (error) {
    console.error("[reviews] save failed:", error.message);
    return NextResponse.json({ error: "That didn't save. Please try again." }, { status: 500 });
  }

  await getResend()
    .emails.send({
      from: `Product With Rohan <${HANDBOOK_FROM_EMAIL}>`,
      to: OWNER,
      subject: `New review: ${rating} of 5, ${productName(product)}`,
      text: [
        `${rating} of 5 for ${productName(product)}.`,
        ``,
        message,
        ``,
        `${name || "No name given"}${role ? `, ${role}` : ""}`,
        verified ? (row.free_copy ? "Got a free copy." : "Bought it on the site.") : `Wrote without their own link, from ${email}.${freeCopy ? " Got a free copy." : ""} Check before it's shown.`,
        showOk ? "Said it's OK to show." : "Did NOT agree to show it. Keep it private.",
      ].join("\n"),
    })
    .catch((err) => console.error("[reviews] notice failed:", err));
  return NextResponse.json({ ok: true });
}
