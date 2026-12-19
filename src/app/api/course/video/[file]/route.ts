import { NextRequest, NextResponse } from "next/server";
import { courseAccess } from "@/lib/course/access";
import { getWeek, isOpen, VIDEO_BUCKET } from "@/lib/course/content";
import { createAdminClient } from "@/lib/supabase/admin";

// Lesson videos live in a private Supabase Storage bucket. This route checks
// the same rules as the lesson page (week 1 is free; paid weeks need a
// purchase and must be open), then redirects to a short-lived signed URL.
export const dynamic = "force-dynamic";

const FILE_RE = /^lesson-(\d)-(\d)-(en|hi)\.mp4$/;
const SIGNED_URL_TTL_S = 2 * 60 * 60;

export async function GET(_req: NextRequest, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const m = FILE_RE.exec(file);
  const week = m ? getWeek(Number(m[1])) : undefined;
  if (!m || !week || !week.lessons.some((l) => l.id === `${m[1]}.${m[2]}`)) {
    return new NextResponse("Not found", { status: 404 });
  }
  if (week.status !== "free" && !(isOpen(week) && (await courseAccess()))) {
    return new NextResponse("This lesson is part of the paid course.", { status: 403 });
  }
  const { data, error } = await createAdminClient().storage.from(VIDEO_BUCKET).createSignedUrl(file, SIGNED_URL_TTL_S);
  if (error || !data?.signedUrl) {
    console.error("[course] video signed URL failed:", file, error?.message);
    return new NextResponse("Video unavailable right now.", { status: 503 });
  }
  return NextResponse.redirect(data.signedUrl, { status: 302, headers: { "Cache-Control": "private, no-store" } });
}
