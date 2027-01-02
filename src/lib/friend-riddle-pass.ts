// Server-only. A paid pass is a signed order id, so it can sit in a link and nothing
// about the buyer or the friend has to be stored.
import crypto from "crypto";

export function passToken(orderId: string): string {
  const s = process.env.COURSE_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET;
  if (!s) throw new Error("COURSE_ACCESS_SECRET / RAZORPAY_KEY_SECRET is not set.");
  return crypto.createHmac("sha256", s).update(`friend-riddle:${orderId}`).digest("base64url");
}

export function checkPass(orderId: string, token: string): boolean {
  // Private previews have no payment keys. This word opens the longer version there, and only there.
  if (process.env.VERCEL_ENV !== "production" && token === "preview") return true;
  const a = Buffer.from(passToken(orderId));
  const b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
