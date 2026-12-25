import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Metadata } from "next";
import { COURSE, getWeek, isOpen } from "@/lib/course/content";
import { courseAccess } from "@/lib/course/access";
import { loadWeek } from "@/lib/course/paid";
import LessonVideo from "@/components/course/LessonVideo";
import Quiz from "@/components/course/Quiz";
import FreeWeekNext from "@/components/course/FreeWeekNext";

type Props = { params: Promise<{ id: string; lessonId: string }> };

// Paid lessons depend on the buyer's cookie and on the release date.
export const dynamic = "force-dynamic";

function outlineLesson(id: string, lessonId: string) {
  const week = getWeek(Number(id));
  const lesson = week?.lessons.find((l) => l.id === lessonId);
  return week && lesson ? { week, lesson } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, lessonId } = await params;
  const found = outlineLesson(id, lessonId);
  if (!found) return {};
  return {
    alternates: { canonical: `/course/week/${id}/lesson/${lessonId}` },
    title: `${found.lesson.id} ${found.lesson.title} | ${COURSE.short}`,
    description: found.lesson.summary,
  };
}

export default async function LessonPage({ params }: Props) {
  const { id, lessonId } = await params;
  const found = outlineLesson(id, lessonId);
  if (!found) notFound();
  const buyer = await courseAccess();
  if (found.week.status !== "free" && !(isOpen(found.week) && buyer)) {
    redirect(`/course/week/${id}`);
  }
  const week = await loadWeek(found.week.number);
  if (!week) notFound();
  const index = week.lessons.findIndex((l) => l.id === lessonId);
  if (index < 0) notFound();
  const lesson = week.lessons[index];
  const prev = week.lessons[index - 1];
  const next = week.lessons[index + 1];
  const t = lesson.tutorial;

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Link href={`/course/week/${week.number}`} className="text-sm text-accent hover:underline">
          ← Week {week.number}: {week.title}
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          Lesson {lesson.id} · {lesson.minutes} min
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">{lesson.title}</h1>
        <p className="mt-1 text-slate dark:text-slate-500" lang="hi">
          {lesson.titleHi}
        </p>
        <p className="mt-3 text-slate dark:text-slate-400">{lesson.summary}</p>
        <p className="mt-1 text-sm text-slate dark:text-slate-500" lang="hi">
          {lesson.summaryHi}
        </p>

        <div className="mt-8">
          <LessonVideo lesson={lesson} />
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-navy dark:text-white">Step-by-step tutorial</h2>
          <p className="mt-2 text-slate dark:text-slate-400">{t.intro}</p>
          <ol className="mt-6 space-y-5">
            {t.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-navy dark:text-white">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate dark:text-slate-400">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {t.example && (
          <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">Worked example</p>
            <h3 className="mt-1 font-semibold text-navy dark:text-white">{t.example.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate dark:text-slate-400">{t.example.body}</p>
          </section>
        )}

        <section className="mt-6 rounded-xl border border-accent/40 bg-accent-light/30 p-5 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">{t.realWorld.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate dark:text-slate-300">{t.realWorld.body}</p>
          <p className="mt-2 text-xs text-slate dark:text-slate-400">
            Source:{" "}
            {t.realWorld.url ? (
              <a href={t.realWorld.url} className="text-accent hover:underline">
                {t.realWorld.source}
              </a>
            ) : (
              t.realWorld.source
            )}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Key takeaways</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate dark:text-slate-400">
            {t.takeaways.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Check yourself</h2>
          <div className="mt-4">
            <Quiz questions={lesson.quiz} />
          </div>
        </section>

        {found.week.status === "free" && !buyer && <FreeWeekNext />}

        <nav className="mt-14 flex flex-col gap-3 sm:flex-row sm:justify-between">
          {prev ? (
            <Link href={`/course/week/${week.number}/lesson/${prev.id}`} className="text-sm text-accent hover:underline">
              ← {prev.id} {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/course/week/${week.number}/lesson/${next.id}`} className="text-sm text-accent hover:underline">
              {next.id} {next.title} →
            </Link>
          ) : (
            <Link href={`/course/week/${week.number}#build`} className="text-sm text-accent hover:underline">
              On to this week&apos;s tool, case and build →
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
