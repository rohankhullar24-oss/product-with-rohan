// Server-only. A short, stable certificate number for a buyer.
import crypto from "crypto";

export function certificateId(email: string): string {
  const secret = process.env.COURSE_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET || "";
  const h = crypto.createHmac("sha256", secret).update(`certificate:${email.toLowerCase()}`).digest("hex");
  return `PWR-AIPM-${h.slice(0, 8).toUpperCase()}`;
}
