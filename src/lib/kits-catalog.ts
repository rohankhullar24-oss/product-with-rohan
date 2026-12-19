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
  /** What the parts cost bought separately, for a bundle. */
  valueInr?: number;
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
    slug: "ai-pm-interview-pack",
    name: "The AI PM Interview Pack",
    priceInr: 249,
    tagline: "60 practice questions and 4 worked answers for AI product manager interviews.",
    description:
      "AI PM interviews add three checks to every round: do you know when AI is the right tool, can you define good for an answer that changes every time, and do you think about cost, speed and failure. This pack trains all three, with answer structures, practice questions in five rounds, fully worked answers and a 14-day plan.",
    includes: [
      "Answer structures for AI product sense, evals and trade-off questions",
      "60 practice questions across product sense, evals, technical depth, strategy and behavioural rounds, with what a strong answer covers",
      "4 fully worked answers, from designing an AI feature to cutting its cost",
      "30 AI terms explained in one plain sentence each",
      "A 14-day prep plan and a mock interview scorecard",
      "PDF to read and Word file to copy from, 16 pages",
    ],
    forWho: [
      "PMs interviewing for AI product roles",
      "Aspiring PMs who keep getting AI questions in product interviews",
    ],
    previews: [
      { src: "/kits/ai-pm-interview-pack-cover.png", alt: "Cover of The AI PM Interview Pack" },
      { src: "/kits/ai-pm-interview-pack-page.png", alt: "The AI product sense answer structure page" },
    ],
    files: [
      { key: "pdf", label: "Download the PDF", filename: "AI-PM-Interview-Pack.pdf", contentType: PDF, path: "ai-pm-interview-pack/pdf" },
      { key: "docx", label: "Download the Word file", filename: "AI-PM-Interview-Pack.docx", contentType: DOCX, path: "ai-pm-interview-pack/docx" },
    ],
  },
  {
    slug: "pm-resume-kit",
    name: "The PM Resume and Portfolio Kit",
    priceInr: 199,
    tagline: "A one-page PM resume template, 40 before-and-after bullets and a case study template.",
    description:
      "Recruiters want three answers from a PM resume in seconds: your level, what you shipped and whether it worked. This kit gives you a Word template with the right sections, a bullet formula with 40 rewritten examples, three sample resumes for different paths into product, and templates for a portfolio case study and a teardown.",
    includes: [
      "Editable one-page resume template in Word",
      "A bullet formula and 40 before-and-after bullets for growth, retention, monetisation, B2B, AI features and career switchers",
      "3 sample resumes: a working PM, an engineer moving into product and a marketer moving into product",
      "Case study and teardown templates for your portfolio",
      "A send-ready checklist, plus LinkedIn headline and About formulas",
      "PDF guide, Word guide and Word resume template, 13 pages",
    ],
    forWho: [
      "PMs updating their resume for their next role",
      "Engineers, analysts and marketers applying for their first PM job",
    ],
    previews: [
      { src: "/kits/pm-resume-kit-cover.png", alt: "Cover of The PM Resume and Portfolio Kit" },
      { src: "/kits/pm-resume-kit-page.png", alt: "Before-and-after resume bullets" },
    ],
    files: [
      { key: "pdf", label: "Download the PDF guide", filename: "PM-Resume-and-Portfolio-Kit.pdf", contentType: PDF, path: "pm-resume-kit/pdf" },
      { key: "docx", label: "Download the Word guide", filename: "PM-Resume-and-Portfolio-Kit.docx", contentType: DOCX, path: "pm-resume-kit/docx" },
      { key: "template", label: "Download the resume template (Word)", filename: "PM-Resume-Template.docx", contentType: DOCX, path: "pm-resume-kit/template" },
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

// Every file of the other products, on one download page. Keys are
// prefixed so they stay unique within the bundle.
const BUNDLE_PARTS = ["handbook", "ai-prompt-pack", "ai-prd-eval-kit", "ai-pm-interview-pack", "pm-resume-kit"];
const bundleFiles: KitFile[] = BUNDLE_PARTS.flatMap((slug) => {
  const kit = KITS.find((k) => k.slug === slug);
  if (!kit) throw new Error(`Bundle part missing: ${slug}`);
  const short = slug === "handbook" ? "Handbook" : kit.name.replace(/^The /, "");
  return kit.files.map((f) => ({ ...f, key: `${slug}-${f.key}`, label: `${short}: ${f.label.replace(/^Download (the )?/, "")}` }));
});

KITS.unshift({
  slug: "pm-career-bundle",
  name: "The PM Career Bundle",
  priceInr: 999,
  valueInr: 1445,
  tagline: "The Handbook and all four PM kits in one download, for less than buying them separately.",
  description:
    "Everything you need to learn the job, do it well with AI and get hired: The Product Manager Handbook, the AI Prompt Pack, the AI PRD and Eval Kit, the AI PM Interview Pack and the PM Resume and Portfolio Kit. Bought separately they cost ₹1,445.",
  includes: [
    "The Product Manager Handbook (₹499): 93 chapters, PDF and Word",
    "The AI Prompt Pack for Product Managers (₹199): 50 prompts",
    "The AI PRD and Eval Kit (₹299): templates, a worked example and an Excel eval sheet",
    "The AI PM Interview Pack (₹249): 60 questions, 4 worked answers, a 14-day plan",
    "The PM Resume and Portfolio Kit (₹199): Word template, 40 bullets, 3 sample resumes",
    "13 files on one download page that keeps working, with free updates",
  ],
  forWho: [
    "PMs preparing for their next role who want the whole set",
    "Aspiring PMs who want one place to learn, practise and apply",
  ],
  previews: [
    { src: "/kits/pm-career-bundle-cover.png", alt: "Cover of The PM Career Bundle" },
    { src: "/kits/pm-career-bundle-page.png", alt: "The five products in the bundle" },
  ],
  files: bundleFiles,
});

export function getKit(slug: string): Kit | undefined {
  return KITS.find((k) => k.slug === slug);
}

/** Kits with their own /products/[slug] page. */
export const LISTED_KITS = KITS.filter((k) => k.listed !== false);

export function kitPage(kit: Kit): string {
  return kit.page ?? `/products/${kit.slug}`;
}
