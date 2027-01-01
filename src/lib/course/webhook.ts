// Server-only. Checks and reads Razorpay webhook calls for the course.

import crypto from "crypto";
import { courseLowestInr } from "@/lib/kits-catalog";
import { COURSE_PRODUCT } from "./content";

/** True when the signature is Razorpay's HMAC-SHA256 of the raw body. */
export function verifyWebhookSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = Buffer.from(crypto.createHmac("sha256", secret).update(rawBody).digest("hex"), "hex");
  let actual: Buffer;
  try {
    actual = Buffer.from(signature, "hex");
  } catch {
    return false;
  }
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

type Entity = Record<string, unknown> & { notes?: Record<string, unknown> | unknown[] };

export type WebhookPayment = { orderId: string; paymentId: string; amountPaise: number };

/** The captured payment in a payment.captured or order.paid event, or null for anything else. */
export function capturedPayment(event: unknown): WebhookPayment | null {
  const e = event as { event?: string; payload?: { payment?: { entity?: Entity } } };
  if (e?.event !== "payment.captured" && e?.event !== "order.paid") return null;
  const p = e.payload?.payment?.entity;
  if (!p || p.status !== "captured") return null;
  const orderId = typeof p.order_id === "string" ? p.order_id : "";
  const paymentId = typeof p.id === "string" ? p.id : "";
  const amountPaise = Number(p.amount);
  if (!orderId || !paymentId || !Number.isFinite(amountPaise)) return null;
  return { orderId, paymentId, amountPaise };
}

/** The buyer's email when this order is a fully paid course order, otherwise null. */
export function courseOrderEmail(
  order: { notes?: unknown; amount?: unknown },
  amountPaise: number,
): string | null {
  const notes = (order.notes ?? {}) as Record<string, unknown>;
  if (notes.product !== COURSE_PRODUCT) return null;
  if (typeof notes.email !== "string" || !notes.email) return null;
  if (amountPaise < courseLowestInr() * 100) return null;
  return notes.email.toLowerCase();
}
