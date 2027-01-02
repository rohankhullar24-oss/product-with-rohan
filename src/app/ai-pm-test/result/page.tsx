import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import ShareTest from "@/components/aitest/ShareTest";
import RateTool from "@/components/reviews/RateTool";
import TestEmail from "@/components/aitest/TestEmail";
import { COURSE, currentPriceInr } from "@/lib/course/content";
import { kitOffer } from "@/lib/kits-catalog";
import { QUESTIONS, parseAnswers, scoreTest, shareCode } from "@/lib/ai-pm-test";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Your AI PM test result | Product With Rohan",
  robots: { index: false },
};

type Props = { searchParams: Promise<{ a?: string }> };

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function headline(total: number): { title: string; text: string } {
  if (total >= 9)
    return { title: "You'd be good in the launch meeting.", text: "You made almost every call the way I would. The next step is having something you built to show for it." };
  if (total >= 6)
    return { title: "You have the instincts. A few gaps to close.", text: "You made most of the calls the way I would. Start with the topic below where you dropped points." };
  return { title: "A good time to learn this properly.", text: "Most of these calls look simple after you've built one AI feature yourself. Start with the topic below." };
}

export default async function TestResultPage({ searchParams }: Props) {
  const answers = parseAnswers((await searchParams).a);
  if (!answers) redirect("/ai-pm-test");
  const { total, right, topics } = scoreTest(answers);
  const weakest = [...topics].sort((a, b) => a.right - b.right)[0];
  const head = headline(total);
  const price = currentPriceInr();
  const offer = kitOffer("ai-pm-course");

  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">Your result</p>
        <p className="mt-2 text-5xl font-semibold text-navy dark:text-white">
          {total} <span className="text-2xl font-medium text-slate dark:text-slate-400">out of {QUESTIONS.length}</span>
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-navy dark:text-white">{head.title}</h1>
        <p className="mt-2 text-slate dark:text-slate-400">{head.text}</p>

        <ul className="mt-6 space-y-3">
          {topics.map((t) => (
            <li key={t.key} className="flex items-center justify-between gap-4">
              <span className="text-navy dark:text-white">{t.name}</span>
              <span className="flex items-center gap-1.5">
                {Array.from({ length: t.total }, (_, n) => (
                  <span
                    key={n}
                    aria-hidden="true"
                    className={`h-3 w-8 rounded-full ${n < t.right ? "bg-accent" : "bg-slate-200 dark:bg-slate-700"}`}
                  />
                ))}
                <span className="sr-only">
                  {t.right} of {t.total}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <section className="mt-8 rounded-2xl border border-slate-200 p-5 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-semibold text-navy dark:text-white">
            {weakest.right === weakest.total ? "One thing to keep doing" : `Work on this first: ${weakest.name.toLowerCase()}`}
          </h2>
          <p className="mt-2 text-slate dark:text-slate-400">{weakest.tip}</p>
          <p className="mt-3 text-sm text-slate dark:text-slate-400">
            {weakest.week === 1 ? (
              <>
                It&apos;s what the free first week of my course is about.{" "}
                <Link href="/course/week/1/lesson/1.1" className="text-accent hover:underline">
                  Watch the first lesson
                </Link>
                .
              </>
            ) : (
              <>
                It&apos;s week {weakest.week} of my course. The first week is free, and it starts with how these models
                work.{" "}
                <Link href="/course/week/1/lesson/1.1" className="text-accent hover:underline">
                  Watch the first lesson
                </Link>
                .
              </>
            )}
          </p>
        </section>

        <section className="mt-6 rounded-2xl bg-[#0f172a] p-6 text-white">
          <h2 className="text-xl font-semibold">Build one AI feature, and have it ready to show</h2>
          <p className="mt-2 text-slate-300">
            {COURSE.name} covers all five topics. In six self-paced weeks you build a support chatbot, test it, and
            write the spec and the case study. You can do every build in an AI chat app, with no code.
          </p>
          <p className="mt-3 text-slate-300">
            It comes with my PM Handbook and all four PM kits. {inr(price)}, once
            {offer && `, until ${offer.lastDay}. After that it's ${inr(offer.usualInr)}`}.
          </p>
          <Link
            href="/course"
            className="mt-4 inline-block rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-[#0f172a] hover:opacity-90"
          >
            See the course
          </Link>
        </section>

        <ShareTest total={total} code={shareCode(answers)} />

        <section className="mt-6 rounded-2xl border border-slate-200 p-5 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="font-semibold text-navy dark:text-white">Want your weakest topic by email?</h2>
          <p className="mb-3 mt-1 text-sm text-slate dark:text-slate-400">
            Today you get a short lesson on {weakest.name.toLowerCase()} and the links to five free lessons. Over the
            next five days, two more emails: one exercise, and what the full course covers and costs. Three in all.
            Unsubscribe any time.
          </p>
          <TestEmail code={shareCode(answers)} />
        </section>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ai-pm-test"
            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-600 dark:text-white"
          >
            Take it again
          </Link>
        </div>

        <RateTool tool="ai-pm-test" />

        <details className="mt-8">
          <summary className="cursor-pointer font-semibold text-navy dark:text-white">See all ten answers</summary>
          <ol className="mt-4 space-y-5">
            {QUESTIONS.map((q, i) => (
              <li key={q.q} className="text-sm">
                <p className="font-semibold text-navy dark:text-white">
                  {i + 1}. {q.q}
                </p>
                <p className={`mt-1 ${right[i] ? "text-teal-700 dark:text-teal-300" : "text-red-700 dark:text-red-300"}`}>
                  You: {q.options[answers[i]]}
                </p>
                {!right[i] && <p className="text-teal-700 dark:text-teal-300">My pick: {q.options[q.answer]}</p>}
                <p className="mt-1 text-slate dark:text-slate-400">{q.why}</p>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </main>
  );
}
