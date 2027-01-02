import Reviews from "@/components/reviews/Reviews";
import FreeLessonCard from "@/components/course/FreeLessonCard";
import Link from "next/link";
import { Metadata } from "next";
import KitCheckout from "@/components/kits/KitCheckout";
import SampleCase from "@/components/handbook/SampleCase";
import { coursePriceInr, fullSetChoice, handbookPriceInr, kitOffer, topmateUrl } from "@/lib/kits-catalog";
import { seemsAbroad } from "@/lib/visitor";

// The price follows the date, so the page is made fresh for each visit.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/handbook" },
  title: "The Product Manager Handbook | Rohan Khullar",
  description:
    "A complete Product Manager handbook — five volumes covering PM foundations, product sense, execution, AI product management, and company interview guides. One-time payment, instant download.",
  openGraph: {
    images: ["/og"],
    type: "website",
    url: "https://productwithrohan.online/handbook",
    title: "The Product Manager Handbook | Rohan Khullar",
    description:
      "A complete Product Manager handbook — five volumes covering foundations, product sense, execution, AI product management, and company interview guides. One-time payment, instant download.",
  },
};

const volumes = [
  {
    numeral: "I",
    title: "Product Management Foundations",
    description:
      "The core discipline of product management — the PM mindset, customer research, prioritization, strategy, metrics, roadmaps, stakeholder management, PRDs, launches, and the operating habits that separate good PMs from great ones.",
    chapters: 16,
  },
  {
    numeral: "II",
    title: "Product Sense",
    description:
      "A practical, case-study-driven training ground for product sense — a structured framework, 19 solved case studies (food delivery, maps, fintech, healthcare, B2B SaaS, AI products), 5 executive-level mock interviews and 100 practice prompts.",
    chapters: 29,
  },
  {
    numeral: "III",
    title: "Product Execution",
    description:
      "The operational backbone of shipping product — discovery and validation, prioritization, PRDs, agile delivery, analytics, experimentation, launches, and cross-functional leadership, with 4 worked cases from problem to review.",
    chapters: 16,
  },
  {
    numeral: "IV",
    title: "AI Product Management",
    description:
      "A ground-up guide to building AI-native products — LLM fundamentals, prompt engineering, RAG, agents, MCP and tool use, evaluation, safety and governance, cost optimization, and 4 worked AI cases.",
    chapters: 16,
  },
  {
    numeral: "V",
    title: "Company Interview Guides",
    description:
      "Interview playbooks for 14 companies, from Google, Amazon and Microsoft to Uber, Flipkart and Meesho, checked in December 2026, each with a note on what it rests on, and capped with a full mock interview marathon.",
    chapters: 16,
  },
];

const appendices = [
  "100 PM Frameworks",
  "PRD Templates",
  "Roadmap Templates",
  "KPI Library",
  "SQL Cheat Sheets",
  "AI Prompt Library",
  "Interview Checklists",
  "Resume Templates",
];


const pages = [
  { src: "/handbook/case.webp", label: "A solved case", alt: "Page 43: a solved case on improving a calendar app, with the prompt, clarifying questions and user segments" },
  { src: "/handbook/company-guide.webp", label: "A company guide", alt: "Page 238: the Flipkart interview guide, with the rounds, how to prepare and what could not be confirmed" },
  { src: "/handbook/frameworks.webp", label: "The 100 frameworks", alt: "Page 245: the start of the list of 100 PM frameworks, each explained in a line" },
];

export default async function HandbookPage() {
  const price = handbookPriceInr();
  const offer = kitOffer("handbook");
  return (
    <main className="flex-1 bg-white dark:bg-slate-950 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          ₹{price}
          {offer && ` until ${offer.lastDay}`} · One-time payment
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
          The Product Manager Handbook
        </h1>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">
          A complete guide from foundations to AI-native product leadership — five volumes,
          93 chapters, a glossary, an index, and a full set of PM templates and cheat sheets.
          278 pages.
        </p>

        <div id="buy" className="scroll-mt-20" />
        <KitCheckout
          slug="handbook"
          name="The Product Manager Handbook"
          priceInr={price}
          offer={offer}
          choiceLabel="The Handbook"
          fullSet={fullSetChoice("handbook")}
          abroadUrl={topmateUrl("handbook")}
          abroad={await seemsAbroad()}
        />
        <Link
          href="/course"
          className="mt-4 block rounded-xl border border-accent/40 bg-accent-light/40 p-5 transition hover:border-accent dark:bg-slate-900"
        >
          <span className="block font-semibold text-navy dark:text-white">
            Want to learn AI product management too?
          </span>
          <span className="mt-1 block text-sm text-slate dark:text-slate-400">
            My six-week course comes with this Handbook and all four kits, for ₹{coursePriceInr().toLocaleString("en-IN")}.
            You build one AI feature, with no code, and leave with a case study to show.
          </span>
          <span className="mt-2 block text-sm font-semibold text-accent">See the course →</span>
        </Link>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Look inside</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">
            Three real pages. Tap one to read it, or{" "}
            <a href="#sample" className="text-accent hover:underline">
              read one full case free
            </a>
            .
          </p>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-6">
            {pages.map((pg) => (
              <a key={pg.src} href={pg.src} target="_blank" rel="noopener" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pg.src}
                  alt={pg.alt}
                  width={1075}
                  height={1521}
                  className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700"
                />
                <span className="mt-2 block text-xs font-medium text-navy dark:text-white">{pg.label}</span>
              </a>
            ))}
          </div>
        </section>

        <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
          Sold by Rohan Khullar, Gurugram, India. This handbook is AI-assisted content, curated
          and reviewed by the author. Payments are processed by Razorpay — I never see your card
          or bank details. All sales are final on delivery; see the{" "}
          <Link href="/refund-policy" className="text-accent hover:underline">
            Refund Policy
          </Link>{" "}
          for the one exception (failed/duplicate payments). See also the{" "}
          <Link href="/privacy" className="text-accent hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-accent hover:underline">
            Terms of Service
          </Link>
          .
        </p>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">What&apos;s inside</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm text-slate dark:text-slate-400 sm:grid-cols-2">
            <li>19 solved product sense cases, each ending with interviewer follow-ups</li>
            <li>5 executive mock interviews and 100 practice prompts</li>
            <li>Interview guides for 14 companies, checked in December 2026</li>
            <li>AI product management: LLMs, RAG, agents, evals and cost</li>
            <li>100 PM frameworks, a KPI library and SQL cheat sheets</li>
            <li>A separate Word file of templates to fill in</li>
          </ul>
        </section>

        <SampleCase />

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">The five volumes</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {volumes.map((volume) => (
              <div
                key={volume.numeral}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  Volume {volume.numeral} · {volume.chapters} chapters
                </p>
                <h3 className="mt-2 text-lg font-semibold text-navy dark:text-white">
                  {volume.title}
                </h3>
                <p className="mt-2 text-sm text-slate dark:text-slate-400">
                  {volume.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Appendices</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">
            Practical, reusable reference material to keep on hand after you&apos;ve read the book.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {appendices.map((item) => (
              <span
                key={item}
                className="rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-navy dark:bg-slate-800 dark:text-accent"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <a
          href="#buy"
          className="mt-10 inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Get the Handbook for ₹{price}
        </a>

        <Reviews product="handbook" />

        <FreeLessonCard />

        <section className="mt-14 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-navy dark:text-white">A note on this edition</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">
            This is version 1.1 of the handbook, from December 2026. If you already bought it, your download link gives you this version for free. If you spot an error or have feedback, reach out
            via the{" "}
            <Link href="/#contact" className="text-accent hover:underline">
              contact section
            </Link>{" "}
            — future editions will incorporate reader corrections.
          </p>
        </section>
      </div>
    </main>
  );
}
