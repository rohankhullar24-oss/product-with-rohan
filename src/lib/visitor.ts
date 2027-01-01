// Server-only. Where a visitor seems to be, from the host's own lookup of their address.
import { headers } from "next/headers";

/** True only when the host names a country and it isn't India. Unknown counts as India, so nothing changes. */
export async function seemsAbroad(): Promise<boolean> {
  const country = (await headers()).get("x-vercel-ip-country");
  return !!country && country !== "IN";
}
