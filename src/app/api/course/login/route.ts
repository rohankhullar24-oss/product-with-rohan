import { NextRequest, NextResponse } from "next/server";
import { SITE_URL, accessCookie, hasPurchase, readToken } from "@/lib/course/access";

// Opens the course from an emailed sign-in link.
export async function GET(request: NextRequest) {
  const email = readToken(request.nextUrl.searchParams.get("t") ?? undefined, "link");
  let ok = false;
  if (email) {
    try {
      ok = await hasPurchase(email);
    } catch (err) {
      console.error("[course] login lookup failed:", err);
    }
  }
  if (!email || !ok) {
    return NextResponse.redirect(`${SITE_URL}/course?link=expired#buy`, 303);
  }
  const res = NextResponse.redirect(`${SITE_URL}/course/week/2`, 303);
  res.cookies.set(accessCookie(email));
  return res;
}
