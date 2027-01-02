import type { Metadata } from "next";
import TestRunner from "@/components/aitest/TestRunner";

const title = "AI Product Manager Test: 10 Decisions, Free";
const description =
  "Ten decisions product managers make on AI features, from prompts to launch. See what I'd choose and why, then your score by topic. About three minutes, no sign-up.";

export const metadata: Metadata = {
  alternates: { canonical: "/ai-pm-test" },
  title: `${title} | Product With Rohan`,
  description,
  openGraph: {
    images: ["/og/ai-pm-test"],
    type: "website",
    url: "https://productwithrohan.online/ai-pm-test",
    title,
    description,
  },
  twitter: { card: "summary_large_image", images: ["/og/ai-pm-test"], title, description },
};

export default function AiPmTestPage() {
  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">Free, no sign-up, about 3 minutes</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
          Ten AI product decisions. What would you do?
        </h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          Pick an answer and see what I&apos;d choose, and why. At the end you get your score by topic and one thing to
          work on.
        </p>
        <TestRunner />
        <p className="mt-6 text-sm text-slate dark:text-slate-400">
          Written by Rohan Khullar, a product manager. The examples are made up, and I don&apos;t ask for your name or email to see your score.
        </p>
      </div>
    </main>
  );
}
