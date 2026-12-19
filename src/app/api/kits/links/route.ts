import { NextRequest, NextResponse } from "next/server";
import { purchasesForEmail, sendKitLinks } from "@/lib/kits";
import { isRateLimited } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// "Lost your link?" Emails the download links for every kit bought with this
// email. Always answers the same way, so it doesn't reveal who has bought.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "kits-links", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many requests. Try again in a few minutes." }, { status: 429 });
  }
  const { email = "" } = (await request.json().catch(() => ({}))) as { email?: string };
  const clean = email.trim().toLowerCase();
  if (!EMAIL_RE.test(clean)) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  try {
    const items = await purchasesForEmail(clean);
    if (items.length) await sendKitLinks(clean, items);
  } catch (error) {
    console.error("[kits] resend links failed:", error);
  }
  return NextResponse.json({ ok: true });
}
