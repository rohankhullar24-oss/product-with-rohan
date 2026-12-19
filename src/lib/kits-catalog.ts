// The small paid downloads. Safe to import from Client Components:
// no secrets and no file contents here. Change a price here and it
// changes on the page, in the checkout and in the order check.

export type KitFile = {
  key: string;
  label: string;
  filename: string;
  contentType: string;
  /** Row in kit_files, or a file in the repo when `onDisk` is true. */
  path: string;
  onDisk?: boolean;
};

export type Kit = {
  slug: string;
  name: string;
  priceInr: number;
  tagline: string;
  description: string;
  includes: string[];
  forWho: string[];
  previews: { src: string; alt: string }[];
  files: KitFile[];
  /** The sales page, when it isn't /products/[slug]. */
  page?: string;
  /** False keeps it out of the /products/[slug] pages (it has its own page). */
  listed?: boolean;
};

const PDF = "application/pdf";
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

export const HANDBOOK_PRICE_INR = 499;

export const KITS: Kit[] = [
  {
    slug: "ai-prompt-pack",
    name: "The AI Prompt Pack for Product Managers",
    priceInr: 199,
    tagline: "50 copy-paste prompts for the work PMs do every week.",
    description:
      "Prompts for discovery, PRDs, prioritisation, metrics, launches, AI features, prototyping and interviews. Each one has blanks to fill, asks for a clear format and ends by asking the AI to push back, so you get a useful draft instead of a generic one.",
    includes: [
      "50 prompts in 9 sections, from interview guides to OKRs",
      "5 prompts to try first, and a weak versus strong prompt example",
      "New for 2026: prompts for prototyping with Claude Code, Cursor and Replit, and for writing agent instructions",
      "PDF to read and Word file to copy from, 9 pages",
    ],
    forWho: [
      "PMs who use ChatGPT, Claude or Gemini and want better first drafts",
      "APMs and aspiring PMs building good habits early",
    ],
    previews: [
      { src: "/kits/ai-prompt-pack-cover.png", alt: "Cover of The AI Prompt Pack for Product Managers" },
      { src: "/kits/ai-prompt-pack-page.png", alt: "A sample page with discovery prompts" },
    ],
    files: [
      { key: "pdf", label: "Download the PDF", filename: "AI-Prompt-Pack-for-PMs.pdf", contentType: PDF, path: "ai-prompt-pack/pdf" },
      { key: "docx", label: "Download the Word file", filename: "AI-Prompt-Pack-for-PMs.docx", contentType: DOCX, path: "ai-prompt-pack/docx" },
    ],
  },
  {
    slug: "ai-prd-eval-kit",
    name: "The AI PRD and Eval Kit",
    priceInr: 299,
    tagline: "The PRD and test plan an AI feature needs before you build it.",
    description:
      "A normal PRD skips what makes AI features hard: answers that change, answers that are wrong, and a cost on every request. This kit adds those sections, gives you an eval plan to decide when the feature is good enough to launch, and shows both filled in for a support chatbot at a made-up shoe store.",
    includes: [
      "AI PRD template with sections for AI behaviour, failure modes, quality bar and cost",
      "Eval plan template, plus how to write test cases two judges agree on",
      "12-point pre-launch checklist for AI features",
      "A filled-in example for a support chatbot, with the cost maths worked out",
      "Excel eval sheet with 20 test cases that scores your pass rate for you",
      "PDF, Word and Excel files",
    ],
    forWho: [
      "PMs writing their first spec for an AI or LLM feature",
      "PMs preparing for AI PM interviews who want to show how they think about evals",
    ],
    previews: [
      { src: "/kits/ai-prd-eval-kit-cover.png", alt: "Cover of The AI PRD and Eval Kit" },
      { src: "/kits/ai-prd-eval-kit-page.png", alt: "The pre-launch checklist page" },
    ],
    files: [
      { key: "pdf", label: "Download the PDF", filename: "AI-PRD-and-Eval-Kit.pdf", contentType: PDF, path: "ai-prd-eval-kit/pdf" },
      { key: "docx", label: "Download the Word file", filename: "AI-PRD-and-Eval-Kit.docx", contentType: DOCX, path: "ai-prd-eval-kit/docx" },
      { key: "xlsx", label: "Download the eval sheet (Excel)", filename: "AI-Eval-Sheet-Stride-and-Co.xlsx", contentType: XLSX, path: "ai-prd-eval-kit/xlsx" },
    ],
  },
  {
    // Sold on /handbook. Delivered the same way as the kits: email before
    // payment, saved purchase, webhook backup, bookmarkable link by email.
    slug: "handbook",
    name: "The Product Manager Handbook",
    priceInr: HANDBOOK_PRICE_INR,
    tagline: "Five volumes and 93 chapters on product management, from foundations to interviews.",
    description:
      "PM foundations, product sense, execution, AI product management and company interview guides, with frameworks, templates and prompts in the appendices.",
    includes: ["PDF (compressed and original) and Word file", "Five volumes, 93 chapters, glossary and index"],
    forWho: ["Aspiring and working PMs who want one reference to come back to"],
    previews: [],
    page: "/handbook",
    listed: false,
    files: [
      { key: "pdf-compressed", label: "Download PDF (1.5MB, faster)", filename: "The-Product-Manager-Handbook-compressed.pdf", contentType: PDF, path: "The-Product-Manager-Handbook-compressed.pdf", onDisk: true },
      { key: "docx", label: "Download Word (.docx)", filename: "The-Product-Manager-Handbook.docx", contentType: DOCX, path: "The-Product-Manager-Handbook.docx", onDisk: true },
      { key: "pdf", label: "Download PDF (4.6MB, original)", filename: "The-Product-Manager-Handbook.pdf", contentType: PDF, path: "The-Product-Manager-Handbook.pdf", onDisk: true },
    ],
  },
];

export function getKit(slug: string): Kit | undefined {
  return KITS.find((k) => k.slug === slug);
}

/** Kits with their own /products/[slug] page. */
export const LISTED_KITS = KITS.filter((k) => k.listed !== false);

export function kitPage(kit: Kit): string {
  return kit.page ?? `/products/${kit.slug}`;
}
