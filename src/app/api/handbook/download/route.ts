import { createReadStream } from "fs";
import { stat } from "fs/promises";
import { Readable } from "stream";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { isOtherProductOrder, verifyRazorpaySignature } from "@/lib/razorpay";

const FILES = {
  pdf: {
    filename: "The-Product-Manager-Handbook.pdf",
    contentType: "application/pdf",
  },
  // Older links ask for this type; there is one PDF now.
  "pdf-compressed": {
    filename: "The-Product-Manager-Handbook.pdf",
    contentType: "application/pdf",
  },
  templates: {
    filename: "Handbook-Templates.docx",
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
  docx: {
    filename: "The-Product-Manager-Handbook.docx",
    contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
} as const;

type FileType = keyof typeof FILES;

function isFileType(value: string | null): value is FileType {
  return value === "pdf" || value === "pdf-compressed" || value === "docx" || value === "templates";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const orderId = searchParams.get("order_id");
  const paymentId = searchParams.get("payment_id");
  const signature = searchParams.get("signature");

  if (!isFileType(type)) {
    return NextResponse.json({ error: "Invalid file type." }, { status: 400 });
  }

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json({ error: "Missing payment details." }, { status: 400 });
  }

  let verified: boolean;
  try {
    verified = verifyRazorpaySignature(orderId, paymentId, signature);
  } catch (error) {
    console.error("Razorpay signature verification failed:", error);
    return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
  }

  if (!verified) {
    return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
  }

  try {
    if (await isOtherProductOrder(orderId)) {
      return NextResponse.json({ error: "Payment not verified." }, { status: 402 });
    }
  } catch (error) {
    console.error("Razorpay order lookup failed:", error);
    return NextResponse.json({ error: "Couldn't verify the payment. Try again." }, { status: 502 });
  }

  const file = FILES[type];
  const filePath = path.join(process.cwd(), "handbook-assets", file.filename);
  const { size } = await stat(filePath);
  const stream = Readable.toWeb(createReadStream(filePath)) as ReadableStream;

  return new NextResponse(stream, {
    headers: {
      "Content-Type": file.contentType,
      "Content-Disposition": `attachment; filename="${file.filename}"`,
      "Content-Length": String(size),
    },
  });
}
