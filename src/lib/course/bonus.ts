// Server-only. The course bonuses that buyers get on /course/bonuses.
// The Prompt Pack and the PRD and Eval Kit pages live in the
// course_files table (row-level security, no policies), so only the
// service-role key can read them. Never import this from a Client Component.

import { getKit, type KitFile } from "@/lib/kits-catalog";
import { createAdminClient } from "@/lib/supabase/admin";

export type BonusDoc = { slug: string; title: string; blurb: string; path: string };

/** The steps for doing every build in an AI chat app, with no code and no API key. */
export const NO_CODE_SLUG = "no-code-route";

export const BONUS_DOCS: BonusDoc[] = [
  {
    slug: NO_CODE_SLUG,
    title: "Every build without code",
    blurb: "The same six builds in any AI chat app, on a laptop or a phone. Nothing to install, no API key and no card.",
    path: "bonus/no-code-route.md",
  },
  {
    slug: "prompt-pack",
    title: "The AI Prompt Pack for Product Managers",
    blurb: "50 prompts for discovery, specs, metrics, launches, AI features, prototyping and interviews.",
    path: "bonus/ai-prompt-pack-for-pms.md",
  },
  {
    slug: "prd-and-eval-kit",
    title: "The AI PRD and Eval Kit",
    blurb: "A guide to the AI PRD and eval plan, with a filled-in example for a support chatbot. The blank template and eval sheet are separate files.",
    path: "bonus/ai-prd-and-eval-kit.md",
  },
];

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/** Kit files (kit_files table) that course buyers can download too. */
export const BONUS_KIT_FILES: Record<string, KitFile & { doc: string }> = {
  "prompt-pack-docx": { key: "docx", doc: "prompt-pack", label: "Word file", filename: "AI-Prompt-Pack-for-PMs.docx", contentType: DOCX, path: "ai-prompt-pack/docx" },
  "prd-template": { key: "template", doc: "prd-and-eval-kit", label: "Blank PRD and eval plan (Word)", filename: "AI-PRD-and-Eval-Plan-Template.docx", contentType: DOCX, path: "ai-prd-eval-kit/template" },
  "eval-sheet": { key: "xlsx", doc: "prd-and-eval-kit", label: "Eval sheet (Excel)", filename: "AI-Eval-Sheet.xlsx", contentType: XLSX, path: "ai-prd-eval-kit/xlsx" },
};

/** Two more kits that come with the course. Their files are the same ones sold on /products. */
export const BONUS_KITS = ["ai-pm-interview-pack", "pm-resume-kit"].map((slug) => {
  const kit = getKit(slug);
  if (!kit) throw new Error(`Course bonus missing: ${slug}`);
  return { slug, name: kit.name, tagline: kit.tagline, files: kit.files.map((f) => ({ id: `${slug}-${f.key}`, file: f })) };
});

/** Any bonus file a buyer can download, by the id in its link. */
export function bonusFile(id: string): KitFile | undefined {
  if (Object.hasOwn(BONUS_KIT_FILES, id)) return BONUS_KIT_FILES[id];
  return BONUS_KITS.flatMap((k) => k.files).find((f) => f.id === id)?.file;
}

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
