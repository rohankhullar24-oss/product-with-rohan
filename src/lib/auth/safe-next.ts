/**
 * Returns `next` only if it is a same-origin path, else `fallback`.
 *
 * The auth callbacks build `${origin}${next}`, so an unchecked `next` such as
 * "@evil.com" or "//evil.com" turns into a redirect off-site (an open
 * redirect that can be chained into phishing right after a real sign-in).
 */
export function safeNextPath(next: string | null, fallback: string): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return fallback;
  }
  return next;
}
