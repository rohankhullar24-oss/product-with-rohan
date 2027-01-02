import { NextRequest, NextResponse } from "next/server";
import { checkPass } from "@/lib/friend-riddle-pass";

/** Says whether a link's pass is a paid one. */
export async function POST(request: NextRequest) {
  const b = (await request.json().catch(() => ({}))) as { o?: unknown; t?: unknown };
  let ok = false;
  try {
    ok = typeof b.o === "string" && typeof b.t === "string" && checkPass(b.o, b.t);
  } catch (error) {
    console.error("[friend-riddle] pass check failed:", error);
  }
  return NextResponse.json({ ok });
}
