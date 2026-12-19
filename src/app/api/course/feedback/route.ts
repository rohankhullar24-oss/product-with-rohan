import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, courseAccess } from "@/lib/course/access";
import { notifyFeedback, sendBuildReview } from "@/lib/course/mail";
import { REVIEWS_PER_WEEK, reviewBuild, reviewConfigured, reviewText, type BuildReview } from "@/lib/course/review";
import { isRateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// The AI review of a build can take up to about a minute.
export const maxDuration = 90;

// Takes a buyer's build for feedback, or anyone's testimonial. Each one is
// saved first so it's never lost. A build gets an automatic AI review, shown
// on the page and emailed to the buyer; Rohan gets a copy for his records.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "course-feedback", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const kind: "build" | "testimonial" | null =
    body.kind === "build" ? "build" : body.kind === "testimonial" ? "testimonial" : null;
  if (!kind) return NextResponse.json({ error: "Unknown form." }, { status: 400 });

  const weekNum = Number(body.week);
  const week = Number.isInteger(weekNum) && weekNum >= 1 && weekNum <= 6 ? weekNum : null;
  const message = clip(body.message, kind === "build" ? 15000 : 3000);
  const name = clip(body.name, 100);
  const role = clip(body.role, 120);
  let link = clip(body.link, 500);
  if (link && !/^https:\/\/\S+$/i.test(link)) {
    return NextResponse.json({ error: "Links need to start with https://" }, { status: 400 });
  }

  let email: string;
  if (kind === "build") {
    const buyer = await courseAccess();
    if (!buyer) {
      return NextResponse.json({ error: "Build feedback is part of the full course." }, { status: 403 });
    }
    email = buyer;
    if (!link && !message) {
      return NextResponse.json({ error: "Add a link to your build or a note about it." }, { status: 400 });
    }
  } else {
    email = clip(body.email, 200).toLowerCase();
    if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "Write a sentence or two." }, { status: 400 });
    link = "";
  }
  if (kind === "build" && week !== null) {
    const { count } = await createAdminClient()
      .from("course_feedback")
      .select("id", { count: "exact", head: true })
      .eq("kind", "build")
      .eq("week", week)
      .ilike("email", email.replace(/[\\%_]/g, (c) => `\\${c}`))
      .not("ai_review", "is", null);
    if ((count ?? 0) >= REVIEWS_PER_WEEK) {
      return NextResponse.json(
        { error: `You've had ${REVIEWS_PER_WEEK} reviews for week ${week}. Move on to the next week, and use the last review's fixes.` },
        { status: 429 },
      );
    }
  }
  const consent = kind === "testimonial" && body.consent === true;
  const row = { kind, week, email, name: name || null, role: role || null, link: link || null, message, consent };

  let review: BuildReview | null = null;
  if (kind === "build" && week !== null && reviewConfigured()) {
    try {
      review = await reviewBuild({ week, text: message, link });
    } catch (err) {
      console.error("[course] AI review failed:", err);
    }
  }
  const aiReview = review && week !== null ? reviewText(week, review) : null;

  let saved = false;
  try {
    const { error } = await createAdminClient()
      .from("course_feedback")
      .insert({ ...row, ai_review: review });
    if (error) throw new Error(error.message);
    saved = true;
  } catch (err) {
    console.error("[course] feedback save failed:", err);
  }
  if (aiReview && week !== null) {
    await sendBuildReview(email, week, aiReview).catch((err) => console.error("[course] review email failed:", err));
  }
  let emailed = false;
  try {
    await notifyFeedback({ ...row, name, role, link, week, aiReview });
    emailed = true;
  } catch (err) {
    console.error("[course] feedback email failed:", err);
  }
  if (!saved && !emailed) {
    return NextResponse.json({ error: "That didn't send. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, review });
}
