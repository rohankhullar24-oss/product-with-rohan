import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { WELCOME_EMAILS, WELCOME_GAP_DAYS, unsubscribeUrlFor } from "@/lib/email/welcome";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCES = new Set(["shot-answer", "blog", "site"]);

// Joins the Product Shots list without an account and sends welcome email 1.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "subscribe", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as { email?: string; source?: string };
  const email = body.email?.trim().toLowerCase();
  const source = body.source && SOURCES.has(body.source) ? body.source : "site";
  if (!email || !EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const db = createAdminClient();

  const nextSendAt = new Date(Date.now() + WELCOME_GAP_DAYS[1] * 24 * 3600_000).toISOString();
  const { data: inserted, error } = await db
    .from("email_subscribers")
    .insert({ email, source, welcome_step: 1, next_send_at: nextSendAt })
    .select("id");
  if (error) {
    // 23505 = already on the list: say yes, but don't restart the series.
    if (error.code === "23505") return NextResponse.json({ ok: true, already: true });
    console.error("Subscribe save failed:", error);
    return NextResponse.json({ error: "Couldn't join right now. Please try again." }, { status: 500 });
  }

  // Anyone who unsubscribed before stays unsubscribed: no email goes out.
  const { data: unsub } = await db.from("mailing_unsubscribes").select("email").eq("email", email).maybeSingle();

  if (inserted?.length && !unsub) {
    const first = WELCOME_EMAILS[0];
    const { error: sendError } = await getResend().emails.send({
      from: `Rohan from Product Shots <${HANDBOOK_FROM_EMAIL}>`,
      to: email,
      subject: first.subject,
      text: first.body(unsubscribeUrlFor(email)),
    });
    if (sendError) console.error("Welcome email 1 failed:", sendError.message);
  }

  return NextResponse.json({ ok: true });
}
