import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { COURSE_EMAILS, COURSE_SOURCE, TEST_SOURCE } from "@/lib/email/course-series";
import { sendReviewRequests } from "@/lib/reviews";
import { WELCOME_EMAILS, WELCOME_GAP_DAYS, unsubscribeUrlFor } from "@/lib/email/welcome";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Run once a day by Vercel Cron (vercel.json). Sends welcome emails 2 and 3
// to subscribers whose next one is due, skipping anyone who unsubscribed.
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // The welcome emails go first. Then one question to each buyer, about a week after they paid.
  const drip = await sendDrip();
  const asked = await sendReviewRequests().catch((err) => {
    console.error("[reviews] requests failed:", err);
    return 0;
  });
  return NextResponse.json({ ok: !drip.error, ...drip, asked }, { status: drip.error ? 500 : 200 });
}

async function sendDrip(): Promise<{ sent: number; due?: number; error?: string }> {
  const db = createAdminClient();
  const now = new Date();
  const { data: due, error } = await db
    .from("email_subscribers")
    .select("id, email, source, welcome_step")
    .not("next_send_at", "is", null)
    .lte("next_send_at", now.toISOString())
    .lt("welcome_step", WELCOME_EMAILS.length)
    .limit(200);
  if (error) return { sent: 0, error: error.message };
  if (!due?.length) return { sent: 0, due: 0 };

  const { data: unsubs } = await db.from("mailing_unsubscribes").select("email");
  const blocked = new Set((unsubs ?? []).map((u) => String(u.email).toLowerCase()));

  // Course buyers don't need the emails that lead up to buying it.
  const { data: buyers } = await db.from("course_purchases").select("email").eq("revoked", false);
  const bought = new Set((buyers ?? []).map((b) => String(b.email).toLowerCase()));

  let sent = 0;
  for (const row of due) {
    const step = row.welcome_step as number;
    const nextStep = step + 1;
    const nextSendAt =
      nextStep < WELCOME_EMAILS.length
        ? new Date(now.getTime() + WELCOME_GAP_DAYS[nextStep] * 24 * 3600_000).toISOString()
        : null;

    // Claim the row first, so an overlapping run can't send the same email twice.
    const { data: claimed } = await db
      .from("email_subscribers")
      .update({ welcome_step: nextStep, next_send_at: nextSendAt })
      .eq("id", row.id)
      .eq("welcome_step", step)
      .select("id");
    if (!claimed?.length) continue;
    if (blocked.has(String(row.email).toLowerCase())) continue;

    const isCourse = row.source === COURSE_SOURCE || row.source === TEST_SOURCE;
    if (isCourse && bought.has(String(row.email).toLowerCase())) continue;

    const mail = (isCourse ? COURSE_EMAILS : WELCOME_EMAILS)[step];
    const { error: sendError } = await getResend().emails.send({
      from: `Rohan from ${isCourse ? "AI for PMs" : "Product Shots"} <${HANDBOOK_FROM_EMAIL}>`,
      to: row.email,
      subject: mail.subject,
      text: mail.body(unsubscribeUrlFor(row.email)),
    });
    if (sendError) console.error("[subscribe] drip send failed:", sendError.message);
    else sent++;
  }
  return { due: due.length, sent };
}
