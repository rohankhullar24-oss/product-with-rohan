import { NextRequest, NextResponse } from "next/server";
import { getKit } from "@/lib/kits-catalog";
import { checkToken, hasKitPurchase, loadKitFile } from "@/lib/kits";

// Buyer-only file downloads. The link carries the order ID and a token we
// signed; the order must also be a recorded paid purchase of this kit.
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const kit = getKit(q.get("slug") ?? "");
  const orderId = q.get("o") ?? "";
  const token = q.get("t") ?? "";
  const file = kit?.files.find((f) => f.key === q.get("file"));
  if (!kit || !file || !orderId || !token) return NextResponse.json({ error: "Not found." }, { status: 404 });

  try {
    if (!checkToken(kit.slug, orderId, token) || !(await hasKitPurchase(kit.slug, orderId))) {
      return NextResponse.json({ error: "This download link isn't valid." }, { status: 403 });
    }
    const data = await loadKitFile(file.path);
    if (!data) return NextResponse.json({ error: "File not found." }, { status: 404 });
    return new NextResponse(new Uint8Array(data), {
      headers: {
        "Content-Type": file.contentType,
        "Content-Disposition": `attachment; filename="${file.filename}"`,
        "Content-Length": String(data.length),
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("[kits] download failed:", error);
    return NextResponse.json({ error: "Download unavailable right now. Try again." }, { status: 503 });
  }
}
