import { NextRequest, NextResponse } from "next/server";
import { freeCopyProduct, isThrowaway, placesLeft, sendClaimLink } from "@/lib/free-copies";
import { isRateLimited } from "@/lib/rate-limit";

// Step 1: someone asks for a free copy. Nothing is saved yet; they get a link by email.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "free-copies", 3, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as { product?: string; email?: string };
  const email = body.email?.trim().toLowerCase() ?? "";
  if (!body.product || !freeCopyProduct(body.product)) {
    return NextResponse.json({ error: "Choose one of the products." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (isThrowaway(email)) {
    return NextResponse.json({ error: "Use an email address you keep. Your copy's link goes there." }, { status: 400 });
  }
  if (!(await placesLeft())[body.product]) {
    return NextResponse.json({ error: "All copies of this one are taken. Try another." }, { status: 409 });
  }
  try {
    await sendClaimLink(body.product, email);
  } catch (err) {
    console.error("[free-copies] link failed:", err);
    return NextResponse.json({ error: "The email didn't send. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
