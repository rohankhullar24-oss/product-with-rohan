import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isPaidGiftTagOrder } from "@/lib/gift-tags";

const FILENAME = "Christmas-Gift-Tag-Pack.pdf";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const orderId = q.get("order_id");
  const paymentId = q.get("payment_id");
  const signature = q.get("signature");
  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  try {
    if (!(await isPaidGiftTagOrder(orderId, paymentId, signature))) {
      return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
    }
  } catch (error) {
    console.error("[gift-tags] payment check failed:", error);
    return NextResponse.json({ error: "Couldn't verify the payment. Try again." }, { status: 502 });
  }

  const file = await readFile(path.join(process.cwd(), "gift-tag-assets", FILENAME));
  return new NextResponse(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${FILENAME}"`,
      "Content-Length": String(file.length),
    },
  });
}
