// Server-only. The course bonuses that buyers get on /course/bonuses.
// The Prompt Pack, the PRD and Eval Kit and the eval sheet live in the
// course_files table (row-level security, no policies), so only the
// service-role key can read them. Never import this from a Client Component.

import { createAdminClient } from "@/lib/supabase/admin";
import { CAPSTONE_REVIEW_LIMIT } from "./content";

export type BonusDoc = { slug: string; title: string; blurb: string; path: string };

export const BONUS_DOCS: BonusDoc[] = [
  {
    slug: "prompt-pack",
    title: "The AI Prompt Pack for Product Managers",
    blurb: "40 prompts for discovery, specs, metrics, launches, AI features and interviews.",
    path: "bonus/ai-prompt-pack-for-pms.md",
  },
  {
    slug: "prd-and-eval-kit",
    title: "The AI PRD and Eval Kit",
    blurb: "An AI PRD template, an eval plan template and a filled-in example for a support chatbot.",
    path: "bonus/ai-prd-and-eval-kit.md",
  },
];

export const EVAL_SHEET_PATH = "bonus/ai-eval-sheet.csv";

export function bonusDoc(slug: string): BonusDoc | undefined {
  return BONUS_DOCS.find((d) => d.slug === slug);
}

export async function loadBonusFile(path: string): Promise<string | null> {
  const { data, error } = await createAdminClient()
    .from("course_files")
    .select("content")
    .eq("path", path)
    .maybeSingle();
  if (error) throw new Error(`course_files ${path}: ${error.message}`);
  return data?.content ?? null;
}

async function countPurchases(before?: string): Promise<number> {
  let q = createAdminClient().from("course_purchases").select("id", { count: "exact", head: true }).eq("revoked", false);
  if (before) q = q.lte("created_at", before);
  const { count, error } = await q;
  if (error) throw new Error(`course_purchases count: ${error.message}`);
  return count ?? 0;
}

/** Capstone review places still open. Shown on the course page. */
export async function reviewSpotsLeft(): Promise<number | null> {
  try {
    return Math.max(0, CAPSTONE_REVIEW_LIMIT - (await countPurchases()));
  } catch (err) {
    console.error("[course] review spots:", err);
    return null;
  }
}

/** Whether this buyer is among the first buyers who get the capstone review. */
export async function hasCapstoneReview(email: string): Promise<boolean> {
  const { data, error } = await createAdminClient()
    .from("course_purchases")
    .select("created_at")
    .ilike("email", email.replace(/[\\%_]/g, (c) => `\\${c}`))
    .eq("revoked", false)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();
  if (error || !data) return false;
  return (await countPurchases(data.created_at)) <= CAPSTONE_REVIEW_LIMIT;
}
