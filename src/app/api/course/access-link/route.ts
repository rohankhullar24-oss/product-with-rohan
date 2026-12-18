import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE, hasPurchase } from "@/lib/course/access";
import { sendSignInLink } from "@/lib/course/mail";
import { isRateLimited } from "@/lib/rate-limit";

// Emails a sign-in link to a buyer. The reply is the same whether or not the
// email bought the course, so this can't be used to check who's a buyer.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "course-access-link", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as { email?: string };
  const email = body.email?.trim().toLowerCase();
  if (!email || !EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  try {
    if (await hasPurchase(email)) await sendSignInLink(email);
  } catch (err) {
    console.error("[course] access link failed:", err);
  }
  return NextResponse.json({ ok: true });
}
