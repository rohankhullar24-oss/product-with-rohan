// Server-only. Course access for buyers, with no accounts or passwords:
// a verified payment (or a sign-in link sent to the buyer's email) sets a
// signed, httpOnly cookie that carries the buyer's email. Every check also
// confirms the purchase is still on record and not revoked.

import crypto from "crypto";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

export const ACCESS_COOKIE = "course_access";
export const ACCESS_MAX_AGE_S = 365 * 24 * 60 * 60;
export const LINK_TTL_MS = 24 * 60 * 60 * 1000;

type Kind = "access" | "link";

function key(): Buffer {
  const secret = process.env.COURSE_ACCESS_SECRET || process.env.RAZORPAY_KEY_SECRET;
  if (!secret) throw new Error("COURSE_ACCESS_SECRET / RAZORPAY_KEY_SECRET is not set.");
  return Buffer.from(crypto.hkdfSync("sha256", secret, "", "course-access-v1", 32));
}

function mac(body: string): string {
  return crypto.createHmac("sha256", key()).update(body).digest("base64url");
}

export function signToken(kind: Kind, email: string, ttlMs: number, now = Date.now()): string {
  const body = Buffer.from(JSON.stringify({ k: kind, e: email.toLowerCase(), x: now + ttlMs })).toString(
    "base64url",
  );
  return `${body}.${mac(body)}`;
}

/** The email inside a valid, unexpired token of this kind, or null. */
export function readToken(token: string | undefined, kind: Kind, now = Date.now()): string | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = Buffer.from(mac(body));
  const actual = Buffer.from(sig);
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString()) as { k?: string; e?: string; x?: number };
    if (p.k !== kind || typeof p.e !== "string" || typeof p.x !== "number" || now > p.x) return null;
    return p.e;
  } catch {
    return null;
  }
}

export async function hasPurchase(email: string): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("course_purchases")
    .select("id")
    .ilike("email", email.replace(/[\\%_]/g, (c) => `\\${c}`))
    .eq("revoked", false)
    .limit(1);
  if (error) throw new Error(`course_purchases lookup: ${error.message}`);
  return (data?.length ?? 0) > 0;
}

/** The buyer's email when this visitor has course access, otherwise null. */
export async function courseAccess(): Promise<string | null> {
  const store = await cookies();
  const email = readToken(store.get(ACCESS_COOKIE)?.value, "access");
  if (!email) return null;
  try {
    return (await hasPurchase(email)) ? email : null;
  } catch (err) {
    console.error("[course] access check failed:", err);
    return null;
  }
}

export function accessCookie(email: string) {
  return {
    name: ACCESS_COOKIE,
    value: signToken("access", email, ACCESS_MAX_AGE_S * 1000),
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: ACCESS_MAX_AGE_S,
  };
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Sign-in links always point at the real site, never at a host taken from the request.
export const SITE_URL = "https://productwithrohan.online";
