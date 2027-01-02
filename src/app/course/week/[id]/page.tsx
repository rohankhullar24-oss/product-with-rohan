import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  COURSE,
  STARTERS,
  currentPriceInr,
  getWeek,
  isOpen,
  opensLabel,
  type WeekOutline,
} from "@/lib/course/content";
import { kitOffer } from "@/lib/kits-catalog";
import { courseAccess } from "@/lib/course/access";
import { NO_CODE_SLUG } from "@/lib/course/bonus";
import { loadWeek } from "@/lib/course/paid";
import CaseScenario from "@/components/course/CaseScenario";
import CopyBlock from "@/components/course/CopyBlock";
import { BuildFeedback, TestimonialForm } from "@/components/course/CourseFeedback";
import CourseBuy from "@/components/course/CourseBuy";
import FreeWeekNext from "@/components/course/FreeWeekNext";
import NoCodeWeekOne from "@/components/course/NoCodeWeekOne";
import WeekTool from "@/components/course/tools";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ welcome?: string }>;
};

// Paid weeks depend on the buyer's cookie and on the release date.
export const dynamic = "force-dynamic";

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

export default async function WeekPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { welcome } = await searchParams;
  const outline = getWeek(Number(id));
  if (!outline) notFound();
  const open = isOpen(outline);
  const buyer = await courseAccess();
  const unlocked = outline.status === "free" || (open && !!buyer);
  if (!unlocked) return <LockedWeek week={outline} open={open} buyer={!!buyer} />;

  const week = await loadWeek(outline.number);
  if (!week) notFound();
  const next = getWeek(week.number + 1);
  const starters = STARTERS[week.number] ?? [];
  const totalMin = week.lessons.reduce((s, l) => s + l.minutes, 0);

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/course" className="text-sm text-accent hover:underline">
          ← {COURSE.short} course
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          Week {week.number} · {week.lessons.length} lessons · about {totalMin} min
        </p>
        {welcome && (
          <p className="mt-4 rounded-lg border border-accent/40 bg-accent-light/40 p-4 text-sm text-navy dark:bg-slate-900 dark:text-white">
            You&apos;re in. Thanks for buying the course. Your sign-in link is in your email, so you can open it on
            any device. New weeks open here as they come out. Your bonuses are on the{" "}
            <Link href="/course/bonuses" className="text-accent hover:underline">
              bonuses page
            </Link>
            .
          </p>
        )}
        {buyer && !welcome && (
          <p className="mt-3 text-sm">
            <Link href="/course/bonuses" className="text-accent hover:underline">
              Your bonuses: the Handbook, all four kits, and every build without code →
            </Link>
          </p>
        )}
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">{week.title}</h1>
        <p className="mt-1 text-slate dark:text-slate-500" lang="hi">
          {week.titleHi}
        </p>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">{week.outcome}</p>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Lessons</h2>
          <ol className="mt-4 space-y-3">
            {week.lessons.map((lesson) => (
              <li key={lesson.id}>
                <Link
                  href={`/course/week/${week.number}/lesson/${lesson.id}`}
                  className="block rounded-xl border border-slate-200 p-4 transition hover:border-accent dark:border-slate-800"
                >
                  <p className="font-semibold text-navy dark:text-white">
                    {lesson.id} {lesson.title}{" "}
                    <span className="text-sm font-normal text-slate dark:text-slate-500">· {lesson.minutes} min</span>
                  </p>
                  <p className="text-sm text-slate dark:text-slate-500" lang="hi">
                    {lesson.titleHi}
                  </p>
                  <p className="mt-1 text-sm text-slate dark:text-slate-400">{lesson.summary}</p>
                  <p className="mt-2 text-xs text-accent">
                    {lesson.video ? "Video, step-by-step" : "Step-by-step"} tutorial and {lesson.quiz.length}-question quiz
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section id="build" className="mt-14">
          <WeekTool tool={week.tool} />
        </section>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Real-world case</h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            Make the calls a PM makes on the job. Each choice shows you what happens next.
          </p>
          <div className="mt-4">
            <CaseScenario study={week.case} />
          </div>
        </section>

        <section className="mt-14 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy dark:text-white">This week&apos;s build</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">{week.build}</p>
          {week.number === 1 ? (
            <NoCodeWeekOne />
          ) : week.number < 6 ? (
            <p className="mt-3 text-sm">
              <Link href={`/course/bonuses/${NO_CODE_SLUG}`} className="font-semibold text-accent hover:underline">
                Do this build without code, in an AI chat app →
              </Link>
            </p>
          ) : null}
          {week.number < 6 && (
            <h3 className="mt-6 font-semibold text-navy dark:text-white">Or with the starter code</h3>
          )}
          {starters.length > 0 && (
            <div className="mt-2">
              <p className="text-sm font-semibold text-navy dark:text-white">Files</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {starters.map((f) => (
                  <li key={f.href}>
                    <a
                      href={f.href}
                      download
                      className="inline-block rounded-full border border-slate-300 px-3 py-1 text-xs text-navy hover:border-accent dark:border-slate-700 dark:text-white"
                    >
                      ↓ {f.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
            {week.buildSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {week.number === 1 && (
            <>
              <h3 className="mt-6 font-semibold text-navy dark:text-white">The 10 test questions</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate dark:text-slate-400">
                {TEST_QUESTIONS.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </>
          )}
        </section>

        {week.templates && week.templates.length > 0 && (
          <section className="mt-14">
            <h2 className="text-lg font-semibold text-navy dark:text-white">Templates to copy</h2>
            <p className="mt-1 text-sm text-slate dark:text-slate-400">
              Copy these into your notes.md and fill them in for your own feature.
            </p>
            <div className="mt-4 space-y-4">
              {week.templates.map((t) => (
                <CopyBlock key={t.title} title={t.title} body={t.body} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-14 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Get feedback on your build</h2>
          {buyer ? (
            <>
              <p className="mt-1 mb-4 text-sm text-slate dark:text-slate-400">
                Paste this week&apos;s build to get instant automatic feedback: a score for each part of the rubric,
                what works and what to fix next.
              </p>
              <BuildFeedback week={week.number} />
            </>
          ) : (
            <p className="mt-1 text-sm text-slate dark:text-slate-400">
              With the full course, you paste each week&apos;s build and get scored feedback on what to fix next, straight
              away.{" "}
              <Link href="/course#buy" className="text-accent hover:underline">
                See the full course
              </Link>
              .
            </p>
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-navy dark:text-white">How was week {week.number}?</h2>
          <p className="mt-1 mb-4 text-sm text-slate dark:text-slate-400">
            Tell me what helped and what didn&apos;t. I read every note.
          </p>
          <TestimonialForm week={week.number} />
        </section>

        {outline.status === "free" && !buyer && <FreeWeekNext />}

        {next ? (
          <Link
            href={`/course/week/${next.number}`}
            className="mt-10 block rounded-xl border border-accent/40 bg-accent-light/40 p-5 transition hover:border-accent dark:bg-slate-900"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              Next: week {next.number}
              {!isOpen(next) && ` · opens ${opensLabel(next)}`}
            </p>
            <p className="mt-1 font-semibold text-navy dark:text-white">{next.title}</p>
          </Link>
        ) : (
          <section className="mt-14 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
            <h2 className="text-lg font-semibold text-navy dark:text-white">You&apos;ve reached the end</h2>
            <p className="mt-2 text-sm text-slate dark:text-slate-400">
              Publish your portfolio case and share it, then{" "}
              <Link href="/course/certificate" className="text-accent hover:underline">
                get your certificate of completion
              </Link>
              .
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

function LockedWeek({ week, open, buyer }: { week: WeekOutline; open: boolean; buyer: boolean }) {
  const totalMin = week.lessons.reduce((s, l) => s + l.minutes, 0);
  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/course" className="text-sm text-accent hover:underline">
          ← {COURSE.short} course
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          Week {week.number} · {week.lessons.length} lessons · about {totalMin} min ·{" "}
          {open ? "Open now for buyers" : `Opens ${opensLabel(week)}`}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">{week.title}</h1>
        <p className="mt-1 text-slate dark:text-slate-500" lang="hi">
          {week.titleHi}
        </p>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">{week.outcome}</p>

        <section className="mt-8 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
          {buyer ? (
            <>
              <h2 className="text-lg font-semibold text-navy dark:text-white">This week opens {opensLabel(week)}</h2>
              <p className="mt-2 text-sm text-slate dark:text-slate-400">
                You already have the course. Come back on {opensLabel(week)} and this page will open for you.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg font-semibold text-navy dark:text-white">
                {open ? "Get the full course to open this week" : "Get the full course"}
              </h2>
              <p className="mt-1 mb-4 text-sm text-slate dark:text-slate-400">
                {open
                  ? "Weeks 2 to 6 are part of the paid course."
                  : `This week opens ${opensLabel(week)}. Buy now and every week opens for you as it comes out.`}
              </p>
              <CourseBuy
                price={currentPriceInr()}
                offer={kitOffer("ai-pm-course")}
                courseName={COURSE.name}
                next={`/course/week/${week.number}`}
              />
            </>
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Lessons</h2>
          <ol className="mt-4 space-y-3">
            {week.lessons.map((lesson) => (
              <li key={lesson.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <p className="font-semibold text-navy dark:text-white">
                  <span aria-hidden>🔒 </span>
                  {lesson.id} {lesson.title}{" "}
                  <span className="text-sm font-normal text-slate dark:text-slate-500">· {lesson.minutes} min</span>
                </p>
                <p className="text-sm text-slate dark:text-slate-500" lang="hi">
                  {lesson.titleHi}
                </p>
                <p className="mt-1 text-sm text-slate dark:text-slate-400">{lesson.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy dark:text-white">This week&apos;s build</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">{week.build}</p>
          <p className="mt-2 text-xs text-slate dark:text-slate-500">
            Each lesson has a step-by-step tutorial and a quiz. The week also has a real-world case to play
            through and an interactive tool.
          </p>
        </section>
      </div>
    </main>
  );
}
