import { createReadStream } from "fs";
import { stat } from "fs/promises";
import { Readable } from "stream";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { courseAccess } from "@/lib/course/access";
import { BONUS_KIT_FILES } from "@/lib/course/bonus";
import { loadKitFile } from "@/lib/kits";

// Buyer-only downloads for the course bonuses.
const HANDBOOK = {
  "handbook-pdf": { filename: "The-Product-Manager-Handbook.pdf", type: "application/pdf" },
  "handbook-docx": {
    filename: "The-Product-Manager-Handbook.docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
  "handbook-templates": {
    filename: "Handbook-Templates.docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
} as const;

export async function GET(request: NextRequest) {
  const buyer = await courseAccess();
  if (!buyer) {
    return NextResponse.json({ error: "Sign in to the course to download your bonuses." }, { status: 401 });
  }
  const file = new URL(request.url).searchParams.get("file") ?? "";

  if (Object.hasOwn(BONUS_KIT_FILES, file)) {
    const f = BONUS_KIT_FILES[file];
    const data = await loadKitFile(f).catch(() => null);
    if (!data) return NextResponse.json({ error: "File not found." }, { status: 404 });
    return new NextResponse(new Uint8Array(data), {
      headers: {
        "Content-Type": f.contentType,
        "Content-Disposition": `attachment; filename="${f.filename}"`,
        "Content-Length": String(data.length),
        "Cache-Control": "private, no-store",
      },
    });
  }

  if (file in HANDBOOK) {
    const h = HANDBOOK[file as keyof typeof HANDBOOK];
    const filePath = path.join(process.cwd(), "handbook-assets", h.filename);
    const { size } = await stat(filePath);
    const stream = Readable.toWeb(createReadStream(filePath)) as ReadableStream;
    return new NextResponse(stream, {
      headers: {
        "Content-Type": h.type,
        "Content-Disposition": `attachment; filename="${h.filename}"`,
        "Content-Length": String(size),
        "Cache-Control": "private, no-store",
      },
    });
  }

  return NextResponse.json({ error: "Unknown file." }, { status: 400 });
}
