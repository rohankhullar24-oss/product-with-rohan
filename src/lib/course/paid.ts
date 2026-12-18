// Server-only. Loads a paid week (2 to 6) from the course_content table.
// The table has row-level security with no policies, so only the
// service-role key can read it. Never import this from a Client Component.

import { createAdminClient } from "@/lib/supabase/admin";
import { FREE_WEEK, type Week, withVideos } from "./content";

const cache = new Map<number, { week: Week; at: number }>();
const TTL_MS = 10 * 60_000;

export async function loadWeek(n: number): Promise<Week | null> {
  if (n === FREE_WEEK.number) return FREE_WEEK;
  const hit = cache.get(n);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.week;

  const { data, error } = await createAdminClient()
    .from("course_content")
    .select("data")
    .eq("week", n)
    .maybeSingle();
  if (error) throw new Error(`course_content week ${n}: ${error.message}`);
  if (!data) return null;

  const week = withVideos(data.data, "full");
  cache.set(n, { week, at: Date.now() });
  return week;
}
