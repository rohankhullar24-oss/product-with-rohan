import Link from "next/link";
import { COURSE, WEEKS } from "@/lib/course/content";
import LessonVideo from "@/components/course/LessonVideo";
import CourseWaitlist from "@/components/course/CourseWaitlist";

const sample = WEEKS[0].lessons.find((l) => l.video)!;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function CourseLanding() {
  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          Self-paced · Animated · English and हिंदी
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">{COURSE.name}</h1>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">{COURSE.tagline}</p>
        <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-500" lang="hi">
          {COURSE.taglineHi}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/course/week/1"
            className="rounded-lg bg-accent px-6 py-3 text-center font-semibold text-white transition hover:opacity-90"
          >
            Start week 1 free
          </Link>
          <a
            href="#waitlist"
            className="rounded-lg border border-slate-300 px-6 py-3 text-center font-semibold text-navy transition hover:border-accent dark:border-slate-700 dark:text-white"
          >
            Join the waitlist
          </a>
        </div>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            Watch a lesson: {sample.id} {sample.title}
          </h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            Every lesson is a short animated video, in English and in Hindi. Pick your language.
          </p>
          <div className="mt-4">
            <LessonVideo lesson={sample} />
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">What you leave with</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate dark:text-slate-400 sm:grid-cols-3">
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">A working prototype.</span> A support
              chatbot you build and improve week by week.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">An AI PRD.</span> Written the way AI
              features need: failure cases, hand-offs and cost.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">An eval plan.</span> Test cases and a
              pass bar, so you know it works before launch.
            </li>
          </ul>
        </section>

        <section id="curriculum" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Six weeks</h2>
          <ol className="mt-4 space-y-3">
            {WEEKS.map((w) => (
              <li key={w.number} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-accent">Week {w.number}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      w.status === "free"
                        ? "bg-accent-light text-navy"
                        : "bg-slate-100 text-slate dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {w.status === "free" ? "Free now" : "Coming soon"}
                  </span>
                </div>
                <h3 className="mt-1 font-semibold text-navy dark:text-white">
                  {w.status === "free" ? (
                    <Link href={`/course/week/${w.number}`} className="hover:text-accent">
                      {w.title}
                    </Link>
                  ) : (
                    w.title
                  )}
                </h3>
                <p className="text-sm text-slate dark:text-slate-500" lang="hi">
                  {w.titleHi}
                </p>
                <p className="mt-2 text-sm text-slate dark:text-slate-400">{w.outcome}</p>
                <p className="mt-1 text-sm text-slate dark:text-slate-400">
                  <span className="font-medium text-navy dark:text-white">Build:</span> {w.build}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="waitlist" className="mt-14 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Get the full course first</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">
            Weeks 2 to 6 are being animated now. The full course will be {inr(COURSE.priceInr)} (or $
            {COURSE.priceUsd}), with both languages included. Join the waitlist and you&apos;ll get it at the
            founding price of {inr(COURSE.foundingPriceInr)} when it opens. Nothing is charged today.
          </p>
          <div className="mt-4">
            <CourseWaitlist />
          </div>
        </section>

        <p className="mt-10 text-xs text-slate-400 dark:text-slate-500">
          Made by Rohan Khullar. Lessons are animated, and the voices are AI-generated from scripts written and
          reviewed by Rohan. See the{" "}
          <Link href="/privacy" className="text-accent hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
