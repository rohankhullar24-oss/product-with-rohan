import { NextRequest, NextResponse } from "next/server";
import { POLL } from "@/lib/earn-it";
import { isRateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

// One tap on "What should I try next?". Saves the choice, and nothing about the person.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "earn-vote", 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many taps. Please wait a few minutes." }, { status: 429 });
  }
  const body = (await request.json().catch(() => ({}))) as { choice?: unknown };
  const choice = body.choice;
  if (typeof choice !== "number" || !Number.isInteger(choice) || choice < 0 || choice >= POLL.options.length) {
    return NextResponse.json({ error: "Choose one of the three." }, { status: 400 });
  }
  try {
    const db = createAdminClient();
    const { error } = await db.from("earn_votes").insert({ poll: POLL.key, choice });
    if (error) throw new Error(error.message);
    const counts = await Promise.all(
      POLL.options.map(async (_, i) => {
        const r = await db.from("earn_votes").select("id", { count: "exact", head: true }).eq("poll", POLL.key).eq("choice", i);
        if (r.error) throw new Error(r.error.message);
        return r.count ?? 0;
      }),
    );
    return NextResponse.json({ counts });
  } catch (err) {
    console.error("[earn-it] vote failed:", err);
    return NextResponse.json({ error: "That didn't save. Please try again." }, { status: 500 });
  }
}
