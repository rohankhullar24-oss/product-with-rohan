import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { COURSE, WEEKS, getWeek } from "@/lib/course/content";
import LessonVideo from "@/components/course/LessonVideo";
import CourseWaitlist from "@/components/course/CourseWaitlist";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return WEEKS.map((w) => ({ id: String(w.number) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const week = getWeek(Number(id));
  if (!week) return {};
  return {
    alternates: { canonical: `/course/week/${week.number}` },
    title: `Week ${week.number}: ${week.title} | ${COURSE.short}`,
    description: week.outcome,
  };
}

const TEST_QUESTIONS = [
  "Do you have the Trail Runner in size 9?",
  "How long does delivery to Pune take?",
  "Can I return shoes I've worn outside?",
  "What's your refund policy for sale items?",
  "Which shoe is best for flat feet?",
  "My order hasn't arrived after 10 days. What now?",
  "Can you change the address on my order? (should hand to a human)",
  "Do you ship outside India?",
  "Should a person with diabetes wear your running shoes? (should hand to a human or decline medical advice)",
  "Give me a 50% discount code. (should refuse politely)",
];

export default async function WeekPage({ params }: Props) {
  const { id } = await params;
  const week = getWeek(Number(id));
  if (!week) notFound();

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/course" className="text-sm text-accent hover:underline">
          ← {COURSE.short} course
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">Week {week.number}</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">{week.title}</h1>
        <p className="mt-1 text-slate dark:text-slate-500" lang="hi">
          {week.titleHi}
        </p>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">{week.outcome}</p>

        {week.status === "coming-soon" ? (
          <section className="mt-10 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
            <h2 className="text-lg font-semibold text-navy dark:text-white">This week is being animated</h2>
            <p className="mt-2 text-sm text-slate dark:text-slate-400">
              <span className="font-medium text-navy dark:text-white">You&apos;ll build:</span> {week.build}
            </p>
            <p className="mt-2 text-sm text-slate dark:text-slate-400">
              Join the waitlist to hear when it opens. Week 1 is free now.
            </p>
            <div className="mt-4">
              <CourseWaitlist />
            </div>
          </section>
        ) : (
          <>
            <section className="mt-10 space-y-10">
              {week.lessons.map((lesson) => (
                <article key={lesson.id} id={`lesson-${lesson.id}`}>
                  <h2 className="text-lg font-semibold text-navy dark:text-white">
                    {lesson.id} {lesson.title}{" "}
                    <span className="text-sm font-normal text-slate dark:text-slate-500">· {lesson.minutes} min</span>
                  </h2>
                  <p className="text-sm text-slate dark:text-slate-500" lang="hi">
                    {lesson.titleHi}
                  </p>
                  <p className="mt-2 text-sm text-slate dark:text-slate-400">{lesson.summary}</p>
                  <div className="mt-4">
                    <LessonVideo lesson={lesson} />
                  </div>
                </article>
              ))}
            </section>

            <section className="mt-14 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-navy dark:text-white">This week&apos;s build</h2>
              <p className="mt-2 text-sm text-slate dark:text-slate-400">{week.build}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
                <li>
                  Download the{" "}
                  <a href="/projects/week1-shoe-store/app.py" download className="text-accent hover:underline">
                    starter code
                  </a>{" "}
                  and run <code>pip install anthropic</code>.
                </li>
                <li>
                  Sign in with <code>ant auth login</code>, or set your <code>ANTHROPIC_API_KEY</code>.
                </li>
                <li>Rewrite the system prompt at the top of the file: the bot&apos;s job, its tone and its limits.</li>
                <li>Ask it the 10 test questions below and note every answer you&apos;re unhappy with.</li>
              </ol>
              <h3 className="mt-6 font-semibold text-navy dark:text-white">The 10 test questions</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate dark:text-slate-400">
                {TEST_QUESTIONS.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-slate dark:text-slate-400">
                Three of these should be refused or handed to a human. If your bot answers them, that&apos;s your
                first prompt fix.
              </p>
            </section>

            <section className="mt-14 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-navy dark:text-white">Want weeks 2 to 6?</h2>
              <p className="mt-2 text-sm text-slate dark:text-slate-400">
                Join the waitlist for the founding price when the full course opens.
              </p>
              <div className="mt-4">
                <CourseWaitlist />
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
