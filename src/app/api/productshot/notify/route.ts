import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { nextStepFor } from "@/lib/shots/next-step";
import { SHOT_TYPE_LABELS, type ShotQuestion } from "@/types/database";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SITE = "https://productwithrohan.online";

// Run once a day by Vercel Cron (vercel.json). Emails each new Shot to the
// readers who ticked "Email me when a new Shot is posted", then marks the
// Shot as sent, so a second call sends nothing. Only Shots from the last
// three days are sent, so a late run never emails an old one.
export async function GET(request: NextRequest) {
  try {
    return await notify(request);
  } catch (err) {
    console.error("[shots] notify failed:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "failed" }, { status: 500 });
  }
}

async function notify(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = createAdminClient();
  const since = new Date(Date.now() - 3 * 24 * 3600_000).toISOString();
  const { data: shots, error } = await db
    .from("shots_questions")
    .select("id, type, domain, question, created_at")
    .is("notified_at", null)
    .gte("created_at", since)
    .order("created_at", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!shots?.length) return NextResponse.json({ ok: true, sent: 0 });

  const { data: optins } = await db.from("shots_email_optins").select("user_id");
  const { data: unsubs } = await db.from("mailing_unsubscribes").select("email");
  const blocked = new Set((unsubs ?? []).map((u) => String(u.email).toLowerCase()));
  const emails: string[] = [];
  for (const o of optins ?? []) {
    const { data } = await db.auth.admin.getUserById(o.user_id);
    const email = data.user?.email?.toLowerCase();
    if (email && !blocked.has(email)) emails.push(email);
  }
  // Readers who joined the list without an account (EmailSignup).
  const optinSet = new Set(emails);
  const listOnly = new Set<string>();
  const { data: subs } = await db.from("email_subscribers").select("email").not("source", "in", "(course,course-test)");
  for (const s of subs ?? []) {
    const email = String(s.email).toLowerCase();
    if (!blocked.has(email) && !optinSet.has(email) && !listOnly.has(email)) {
      listOnly.add(email);
      emails.push(email);
    }
  }

  let sent = 0;
  for (const shot of shots as Pick<ShotQuestion, "id" | "type" | "domain" | "question" | "created_at">[]) {
    // Mark first, so an overlapping run can't send the same Shot twice.
    const { data: claimed } = await db
      .from("shots_questions")
      .update({ notified_at: new Date().toISOString() })
      .eq("id", shot.id)
      .is("notified_at", null)
      .select("id");
    if (!claimed?.length) continue;
    const next = nextStepFor(shot);
    for (const to of emails) {
      const { error: sendError } = await getResend().emails.send({
        from: `Product Shots <${HANDBOOK_FROM_EMAIL}>`,
        to,
        subject: `New Product Shot: ${SHOT_TYPE_LABELS[shot.type]}`,
        text: [
          `This week's Product Shot (${SHOT_TYPE_LABELS[shot.type]}${shot.domain ? `, ${shot.domain}` : ""}):`,
          ``,
          shot.question,
          ``,
          `Try it, then reveal the worked answer: ${SITE}/productshot/shots`,
          ``,
          `Go deeper: ${next.label}. ${next.blurb}`,
          `${SITE}${next.href}`,
          ``,
          listOnly.has(to)
            ? `You get this because you joined the Product Shots list on productwithrohan.online. Unsubscribe from all emails: ${SITE}/unsubscribe?email=${encodeURIComponent(to)}`
            : `You get this because you ticked "Email me when a new Shot is posted" on Product Shots. Turn it off there, or unsubscribe from all emails: ${SITE}/unsubscribe?email=${encodeURIComponent(to)}`,
        ].join("\n"),
      });
      if (sendError) console.error("[shots] notify send failed:", sendError.message);
      else sent++;
    }
  }
  return NextResponse.json({ ok: true, shots: shots.length, readers: emails.length, sent });
}
