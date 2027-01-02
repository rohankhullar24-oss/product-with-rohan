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

// Prices that change on a date by themselves. Nobody has to edit anything on the day:
// after `endsAt` every page, the checkout and the order go back to the usual price.
type Offer = { usualInr: number; offerInr: number; lastDay: string; endsAt: string };
export type OfferNote = { usualInr: number; lastDay: string };

const JANUARY = { lastDay: "January 31", endsAt: "2027-01-31T23:59:59+05:30" };
const PRICES: Record<string, Offer> = {
  handbook: { usualInr: 499, offerInr: 199, ...JANUARY },
  "pm-career-bundle": { usualInr: 999, offerInr: 499, ...JANUARY },
  "ai-pm-course": { usualInr: 2999, offerInr: 1499, ...JANUARY },
};

function offerNow(slug: string): Offer | null {
  const o = PRICES[slug];
  return o && Date.now() <= Date.parse(o.endsAt) ? o : null;
}

/** The dated price, or the usual one once the offer has ended. */
function datedPrice(slug: string): number {
  return offerNow(slug)?.offerInr ?? PRICES[slug].usualInr;
}

/** What to show next to an offer price: the usual price and the last day. */
export function kitOffer(slug: string): OfferNote | null {
  const o = offerNow(slug);
  return o && { usualInr: o.usualInr, lastDay: o.lastDay };
}

export const handbookPriceInr = () => datedPrice("handbook");
export const coursePriceInr = () => datedPrice("ai-pm-course");
/** The least a paid course order can have cost, before or after an offer ends. */
export const courseLowestInr = () => PRICES["ai-pm-course"].offerInr;

/** The least a paid order for this product can have cost, before or after an offer ends. */
export function lowestPriceInr(kit: Kit): number {
  return PRICES[kit.slug]?.offerInr ?? kit.priceInr;
}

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
      "PDF to read and Word file to copy from, 10 pages",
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
      "Blank AI PRD template in Word, with sections for AI behaviour, failure modes, quality bar and cost",
      "Eval plan template in the same file, plus how to write test cases two judges agree on",
      "12-point pre-launch checklist for AI features",
      "A filled-in example for a support chatbot, with its policy text and the cost maths worked out",
      "Excel eval sheet that scores your pass rate for you: a blank tab for your feature and 20 example test cases",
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
      { key: "template", label: "Download the blank PRD and eval plan (Word)", filename: "AI-PRD-and-Eval-Plan-Template.docx", contentType: DOCX, path: "ai-prd-eval-kit/template" },
      { key: "xlsx", label: "Download the eval sheet (Excel)", filename: "AI-Eval-Sheet.xlsx", contentType: XLSX, path: "ai-prd-eval-kit/xlsx" },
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
      "60 practice questions across product sense, evals, technical depth, strategy and behavioural rounds, each with a note on what a strong answer covers",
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
    tagline: "One-page PM resume templates, 40 before-and-after bullets and a case study template.",
    description:
      "Recruiters want three answers from a PM resume in seconds: your level, what you shipped and whether it worked. This kit gives you three Word templates with the right sections for a working PM, a fresher and a career switcher, a bullet formula with 40 rewritten examples, four finished sample resumes, and templates for a portfolio case study and a teardown.",
    includes: [
      "3 one-page resume templates in Word: working PM, fresher and career switcher",
      "A bullet formula and 40 before-and-after bullets for growth, retention, monetisation, B2B, AI features and career switchers",
      "How to find your own numbers, and what to write when you have none",
      "4 finished sample resumes in Word: a working PM, an engineer and a marketer moving into product, and a fresher",
      "Case study and teardown templates for your portfolio",
      "A send-ready checklist, plus LinkedIn headline and About formulas",
      "15-page guide in PDF and Word",
    ],
    forWho: [
      "PMs updating their resume for their next role",
      "Students, engineers, analysts and marketers applying for their first PM job",
    ],
    previews: [
      { src: "/kits/pm-resume-kit-cover.png", alt: "Cover of The PM Resume and Portfolio Kit" },
      { src: "/kits/pm-resume-kit-page.png", alt: "Before-and-after resume bullets" },
    ],
    files: [
      { key: "pdf", label: "Download the PDF guide", filename: "PM-Resume-and-Portfolio-Kit.pdf", contentType: PDF, path: "pm-resume-kit/pdf" },
      { key: "docx", label: "Download the Word guide", filename: "PM-Resume-and-Portfolio-Kit.docx", contentType: DOCX, path: "pm-resume-kit/docx" },
      { key: "template", label: "Resume template: working PM (Word)", filename: "PM-Resume-Template-Working-PM.docx", contentType: DOCX, path: "pm-resume-kit/template" },
      { key: "template-fresher", label: "Resume template: fresher (Word)", filename: "PM-Resume-Template-Fresher.docx", contentType: DOCX, path: "pm-resume-kit/template-fresher" },
      { key: "template-switcher", label: "Resume template: career switcher (Word)", filename: "PM-Resume-Template-Career-Switcher.docx", contentType: DOCX, path: "pm-resume-kit/template-switcher" },
      { key: "sample-1", label: "Sample resume: working PM", filename: "Sample-Resume-1-Working-PM.docx", contentType: DOCX, path: "pm-resume-kit/sample-1" },
      { key: "sample-2", label: "Sample resume: engineer to APM", filename: "Sample-Resume-2-Engineer-to-APM.docx", contentType: DOCX, path: "pm-resume-kit/sample-2" },
      { key: "sample-3", label: "Sample resume: marketer to PM", filename: "Sample-Resume-3-Marketer-to-PM.docx", contentType: DOCX, path: "pm-resume-kit/sample-3" },
      { key: "sample-4", label: "Sample resume: fresher", filename: "Sample-Resume-4-Fresher.docx", contentType: DOCX, path: "pm-resume-kit/sample-4" },
    ],
  },
  {
    // Sold on /handbook. Delivered the same way as the kits: email before
    // payment, saved purchase, webhook backup, bookmarkable link by email.
    slug: "handbook",
    name: "The Product Manager Handbook",
    get priceInr() {
      return handbookPriceInr();
    },
    tagline: "Five volumes and 93 chapters on product management, from foundations to interviews.",
    description:
      "PM foundations, product sense, execution, AI product management and company interview guides, with frameworks, templates and prompts in the appendices.",
    includes: ["PDF, Word file and a separate file of fill-in templates", "Five volumes, 93 chapters, glossary and index"],
    forWho: ["Aspiring and working PMs who want one reference to come back to"],
    previews: [],
    page: "/handbook",
    listed: false,
    files: [
      { key: "pdf", label: "Download PDF", filename: "The-Product-Manager-Handbook.pdf", contentType: PDF, path: "The-Product-Manager-Handbook.pdf", onDisk: true },
      { key: "docx", label: "Download Word (.docx)", filename: "The-Product-Manager-Handbook.docx", contentType: DOCX, path: "The-Product-Manager-Handbook.docx", onDisk: true },
      { key: "templates", label: "Download the templates (.docx)", filename: "Handbook-Templates.docx", contentType: DOCX, path: "Handbook-Templates.docx", onDisk: true },
    ],
  },
];

// Every file of the other products, on one download page. Keys are
// prefixed so they stay unique within the bundle.
const BUNDLE_PARTS = ["handbook", "ai-prompt-pack", "ai-prd-eval-kit", "ai-pm-interview-pack", "pm-resume-kit"];
const bundleValueInr = () => BUNDLE_PARTS.reduce((sum, slug) => sum + (KITS.find((k) => k.slug === slug)?.priceInr ?? 0), 0);
const bundleFiles: KitFile[] = BUNDLE_PARTS.flatMap((slug) => {
  const kit = KITS.find((k) => k.slug === slug);
  if (!kit) throw new Error(`Bundle part missing: ${slug}`);
  const short = slug === "handbook" ? "Handbook" : kit.name.replace(/^The /, "");
  return kit.files.map((f) => ({ ...f, key: `${slug}-${f.key}`, label: `${short}: ${f.label.replace(/^Download (the )?/, "")}` }));
});

KITS.unshift({
  slug: "pm-career-bundle",
  name: "The PM Career Bundle",
  get priceInr() {
    return datedPrice("pm-career-bundle");
  },
  get valueInr() {
    return bundleValueInr();
  },
  tagline: "The Handbook and all four PM kits in one download, for less than buying them separately.",
  get description() {
    return `Everything you need to learn the job, do it well with AI and get hired: The Product Manager Handbook, the AI Prompt Pack, the AI PRD and Eval Kit, the AI PM Interview Pack and the PM Resume and Portfolio Kit. Bought separately they cost ₹${bundleValueInr().toLocaleString("en-IN")}.`;
  },
  get includes() {
    return [
      `The Product Manager Handbook (₹${handbookPriceInr()}): 93 chapters, PDF and Word`,
      "The AI Prompt Pack for Product Managers (₹199): 50 prompts",
      "The AI PRD and Eval Kit (₹299): a blank Word template, a worked example and an Excel eval sheet",
      "The AI PM Interview Pack (₹249): 60 questions, 4 worked answers, a 14-day plan",
      "The PM Resume and Portfolio Kit (₹199): 3 Word templates, 40 bullets, 4 sample resumes",
      "20 files on one download page that keeps working, with free updates",
    ];
  },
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

/** The choice to take all five instead of one, shown on the Handbook and kit pages. */
// The same products on Topmate, which takes payment in the buyer's own currency.
const TOPMATE_ID: Record<string, string> = {
  handbook: "2469460",
  "ai-prompt-pack": "2469639",
  "ai-prd-eval-kit": "2469644",
  "ai-pm-interview-pack": "2469649",
  "pm-resume-kit": "2469654",
  "pm-career-bundle": "2469661",
};

export function topmateUrl(slug: string): string | undefined {
  return TOPMATE_ID[slug] && `https://topmate.io/rohan_khullar/${TOPMATE_ID[slug]}`;
}

export function fullSetChoice(slug: string) {
  const set = getKit("pm-career-bundle");
  if (!set || slug === set.slug || !BUNDLE_PARTS.includes(slug)) return undefined;
  return {
    slug: set.slug,
    name: set.name,
    priceInr: set.priceInr,
    offer: kitOffer(set.slug),
    label: slug === "handbook" ? "Handbook and all 4 kits" : "This kit, the Handbook and 3 more kits",
    detail: `The Handbook, AI Prompt Pack, AI PRD and Eval Kit, AI PM Interview Pack, and Resume and Portfolio Kit. ₹${bundleValueInr().toLocaleString("en-IN")} if you buy them one by one.`,
    abroadUrl: topmateUrl(set.slug)!,
  };
}

/** Kits with their own /products/[slug] page. */
export const LISTED_KITS = KITS.filter((k) => k.listed !== false);

export function kitPage(kit: Kit): string {
  return kit.page ?? `/products/${kit.slug}`;
}
