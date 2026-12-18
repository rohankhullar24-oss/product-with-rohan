import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, courseAccess } from "@/lib/course/access";
import { notifyFeedback } from "@/lib/course/mail";
import { isRateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Takes a buyer's build for feedback, or anyone's testimonial. Each one is
// saved first so it's never lost, then emailed to Rohan.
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
  const message = clip(body.message, 3000);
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
  const consent = kind === "testimonial" && body.consent === true;
  const row = { kind, week, email, name: name || null, role: role || null, link: link || null, message, consent };

  let saved = false;
  try {
    const { error } = await createAdminClient().from("course_feedback").insert(row);
    if (error) throw new Error(error.message);
    saved = true;
  } catch (err) {
    console.error("[course] feedback save failed:", err);
  }
  let emailed = false;
  try {
    await notifyFeedback({ ...row, name, role, link, week });
    emailed = true;
  } catch (err) {
    console.error("[course] feedback email failed:", err);
  }
  if (!saved && !emailed) {
    return NextResponse.json({ error: "That didn't send. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
