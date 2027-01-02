import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

const TOOLS = new Set(["ai-pm-test", "resume-builder", "hr-call", "appraisal"]);

// One tap on a free tool: 1 no, 2 a little, 3 yes. Saves the tool and the tap, nothing else.
export async function POST(request: NextRequest) {
  if (isRateLimited(request, "rate", 10, 10 * 60_000)) return NextResponse.json({ ok: true });
  const body = (await request.json().catch(() => ({}))) as { tool?: string; rating?: number };
  if (!body.tool || !TOOLS.has(body.tool) || ![1, 2, 3].includes(Number(body.rating))) {
    return NextResponse.json({ error: "Unknown rating." }, { status: 400 });
  }
  const { error } = await createAdminClient().from("tool_ratings").insert({ tool: body.tool, rating: Number(body.rating) });
  if (error) console.error("[rate] save failed:", error.message);
  return NextResponse.json({ ok: !error }, { status: error ? 500 : 200 });
}
