import { NextRequest, NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const FILES = {
  "hr-call": { pdf: "/downloads/HR-Call-Script-Sheet.pdf", png: "/downloads/hr-call-script-sheet.png" },
  appraisal: { pdf: "/downloads/Appraisal-Talk-Sheet.pdf", png: "/downloads/appraisal-talk-sheet.png" },
} as const;

// Counts a tap on a free sheet (the HR call one, or ?sheet=appraisal), then opens
// the file. A failed count never blocks the reader.
export async function GET(request: NextRequest) {
  const sheet = request.nextUrl.searchParams.get("sheet") === "appraisal" ? "appraisal" : "hr-call";
  const type = request.nextUrl.searchParams.get("type") === "png" ? "png" : "pdf";
  const bot = /bot|crawl|spider|preview|facebookexternalhit/i.test(request.headers.get("user-agent") ?? "");

  if (!bot && !isRateLimited(request, "hr-call-sheet", 20, 10 * 60_000)) {
    try {
      const { error } = await createAdminClient().from("free_downloads").insert({ file: `${sheet}-sheet-${type}` });
      if (error) console.error("Download count failed:", error.message);
    } catch (error) {
      console.error("Download count failed:", error);
    }
  }

  return NextResponse.redirect(new URL(FILES[sheet][type], request.url), 302);
}
