import { NextRequest, NextResponse } from "next/server";
import { claimCopy, networkKey, readClaim } from "@/lib/free-copies";
import { isRateLimited } from "@/lib/rate-limit";

// Step 2: the button on the emailed link's page. A button, because some mail
// apps open links by themselves, and that must not use up a place.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "free-copies-claim", 10, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as { token?: string };
  const claim = readClaim(body.token);
  if (!claim) return NextResponse.json({ error: "This link has run out. Ask for a new one." }, { status: 400 });
  try {
    return NextResponse.json(await claimCopy(claim.product, claim.email, networkKey(request)));
  } catch (err) {
    console.error("[free-copies] claim failed:", err);
    return NextResponse.json({ error: "That didn't work. Please try again in a minute." }, { status: 500 });
  }
}
