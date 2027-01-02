import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";
import { COURSE_EMAILS, COURSE_SOURCE, TEST_SOURCE, testFirstEmail } from "@/lib/email/course-series";
import { parseShareCode } from "@/lib/ai-pm-test";
import { WELCOME_GAP_DAYS, unsubscribeUrlFor } from "@/lib/email/welcome";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Where new waitlist sign-ups are sent. Defaults to the site's own address.
const WAITLIST_TO = process.env.COURSE_WAITLIST_TO_EMAIL ?? HANDBOOK_FROM_EMAIL;

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "course-waitlist", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as { email?: string; language?: string; test?: string };
  const email = body.email?.trim().toLowerCase();
  const language = body.language === "Hindi" ? "Hindi" : "English";
  // Set when someone joins at the end of the free test: their points by topic.
  const test = parseShareCode(body.test) ? body.test : undefined;

  if (!email || !EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  // 1. Save the sign-up so it is never lost, even if the email fails.
  let saved = false;
  try {
    const { error } = await createAdminClient()
      .from("course_waitlist")
      .insert({ email, language });
    // 23505 = unique_violation: this email already joined, which is fine.
    if (error && error.code !== "23505") throw new Error(error.message);
    saved = true;
  } catch (err) {
    console.error("Course waitlist save failed:", err);
  }

  // 2. Send the free lessons and start the short course series.
  try {
    await startCourseSeries(email, test);
  } catch (err) {
    console.error("Course series start failed:", err);
  }

  // 3. Tell Rohan, as before.
  let emailed = false;
  try {
    const { error } = await getResend().emails.send({
      from: `AI for PMs course <${HANDBOOK_FROM_EMAIL}>`,
      to: WAITLIST_TO,
      replyTo: email,
      subject: `Course waitlist: ${email} (${test ? "from the test" : language})`,
      text: `New waitlist sign-up for "From PRD to Prototype: AI for Product Managers".\n\nEmail: ${email}\nLanguage: ${language}\n`,
    });
    if (error) throw new Error(error.message);
    emailed = true;
  } catch (err) {
    console.error("Course waitlist email failed:", err);
  }

  if (!saved && !emailed) {
    return NextResponse.json({ error: "Couldn't join right now. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// Sends course email 1. New addresses also get emails 2 and 3 from the daily
// drip. Someone already on a list only gets the lessons they just asked for.
// A repeat request inside the series sends nothing more.
async function startCourseSeries(email: string, test?: string) {
  const db = createAdminClient();
  const { data: unsub } = await db.from("mailing_unsubscribes").select("email").eq("email", email).maybeSingle();
  if (unsub) return;

  const nextSendAt = new Date(Date.now() + WELCOME_GAP_DAYS[1] * 24 * 3600_000).toISOString();
  const { error } = await db
    .from("email_subscribers")
    .insert({ email, source: test ? TEST_SOURCE : COURSE_SOURCE, welcome_step: 1, next_send_at: nextSendAt });
  if (error && error.code !== "23505") throw new Error(error.message);
  if (error) {
    const { data: row } = await db.from("email_subscribers").select("source").eq("email", email).maybeSingle();
    // Someone from the free lessons still gets their test email, but the series doesn't start again.
    if (row?.source === TEST_SOURCE || (row?.source === COURSE_SOURCE && !test)) return;
  }

  const first = test ? testFirstEmail(test) : COURSE_EMAILS[0];
  const { error: sendError } = await getResend().emails.send({
    from: `Rohan from AI for PMs <${HANDBOOK_FROM_EMAIL}>`,
    to: email,
    subject: first.subject,
    text: first.body(unsubscribeUrlFor(email)),
  });
  if (sendError) throw new Error(sendError.message);
}
