import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { getResend, HANDBOOK_FROM_EMAIL } from "@/lib/resend";
import { createAdminClient } from "@/lib/supabase/admin";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Where new waitlist sign-ups are sent. Defaults to the site's own address.
const WAITLIST_TO = process.env.COURSE_WAITLIST_TO_EMAIL ?? HANDBOOK_FROM_EMAIL;

export async function POST(request: NextRequest) {
  if (isRateLimited(request, "course-waitlist", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as { email?: string; language?: string };
  const email = body.email?.trim().toLowerCase();
  const language = body.language === "Hindi" ? "Hindi" : "English";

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

  // 2. Send the notification email, as before.
  let emailed = false;
  try {
    const { error } = await getResend().emails.send({
      from: `AI for PMs course <${HANDBOOK_FROM_EMAIL}>`,
      to: WAITLIST_TO,
      replyTo: email,
      subject: `Course waitlist: ${email} (${language})`,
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
