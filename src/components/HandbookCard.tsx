import Link from "next/link";

// Topics where a kit fits the reader better than a general line about the Handbook.
const KIT_FOR: { match: RegExp; href: string; name: string; line: string }[] = [
  {
    match: /resume|portfolio|switch|career|hiring/,
    href: "/products/pm-resume-kit",
    name: "The PM Resume and Portfolio Kit",
    line: "has 3 Word templates and 40 before-and-after bullets.",
  },
  {
    match: /prd|eval|spec/,
    href: "/products/ai-prd-eval-kit",
    name: "The AI PRD and Eval Kit",
    line: "has a blank AI PRD, a filled-in one and a test sheet.",
  },
  {
    match: /prompt/,
    href: "/products/ai-prompt-pack",
    name: "The AI Prompt Pack",
    line: "has 50 prompts to copy.",
  },
  {
    match: /interview/,
    href: "/products/ai-pm-interview-pack",
    name: "The AI PM Interview Pack",
    line: "has 60 questions and a 14-day plan.",
  },
];

/** Ends an article at the Handbook. Left out when the article's own last lines already link to it. */
export default function HandbookCard({ slug = "", content = "" }: { slug?: string; content?: string }) {
  if (content.slice(-900).includes("/handbook")) return null;
  const kit = KIT_FOR.find((k) => k.match.test(slug));
  return (
    <aside className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900">
      <p className="font-semibold text-navy dark:text-white">The Product Manager Handbook</p>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        19 solved product cases, 100 frameworks and interview guides for 14 companies. You can read one full case
        before you decide.
      </p>
      <Link href="/handbook" className="mt-3 inline-flex text-sm font-semibold text-accent hover:underline">
        See the Handbook →
      </Link>
      {kit && (
        <p className="mt-4 border-t border-slate-200 pt-4 text-sm text-slate dark:border-slate-700 dark:text-slate-400">
          On this topic,{" "}
          <Link href={kit.href} className="text-accent hover:underline">
            {kit.name}
          </Link>{" "}
          {kit.line}
        </p>
      )}
    </aside>
  );
}
