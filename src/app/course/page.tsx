import Link from "next/link";
import { COURSE, FREE_WEEK, WEEKS, isOpen, opensLabel } from "@/lib/course/content";
import LessonVideo from "@/components/course/LessonVideo";
import CourseBuy from "@/components/course/CourseBuy";
import CourseWaitlist from "@/components/course/CourseWaitlist";

const sample = FREE_WEEK.lessons.find((l) => l.video)!;

// The weekly release labels depend on today's date.
export const dynamic = "force-dynamic";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Props = { searchParams: Promise<{ link?: string }> };

export default async function CourseLanding({ searchParams }: Props) {
  const { link } = await searchParams;
  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: COURSE.name,
            description: COURSE.tagline,
            url: "https://productwithrohan.online/course",
            inLanguage: ["en", "hi"],
            provider: { "@type": "Person", name: "Rohan Khullar", url: "https://productwithrohan.online" },
            offers: {
              "@type": "Offer",
              category: "Paid",
              price: COURSE.foundingPriceInr,
              priceCurrency: "INR",
              url: "https://productwithrohan.online/course",
              availability: "https://schema.org/InStock",
            },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "Online",
              inLanguage: ["en", "hi"],
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-accent hover:underline">
          ← Back to home
        </Link>

        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-accent">
          Self-paced · English and हिंदी · A new week every Friday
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
            href="#buy"
            className="rounded-lg border border-slate-300 px-6 py-3 text-center font-semibold text-navy transition hover:border-accent dark:border-slate-700 dark:text-white"
          >
            Get the full course for {inr(COURSE.foundingPriceInr)}
          </a>
        </div>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            Watch a lesson: {sample.id} {sample.title}
          </h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            Lesson videos are being added, in English and in Hindi, starting with this one. Every lesson also has a
            written step-by-step tutorial and a quiz.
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
          <ul className="mt-3 grid gap-3 text-sm text-slate dark:text-slate-400 sm:grid-cols-3">
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">Feedback on your builds.</span> Send each
              week&apos;s build and I reply by email with what to fix next.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">Copy-ready templates.</span> Prompts, test
              logs, a safety sheet, a readiness sheet and an AI PRD outline.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">A certificate of completion.</span> With
              a certificate number, to add to LinkedIn once week 6 opens.
            </li>
          </ul>
        </section>

        <section className="mt-14 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Who teaches this</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate dark:text-slate-400">
            I&apos;m Rohan Khullar, a product manager with about four years in fintech and now in automotive
            marketplaces. I&apos;ve owned a B2B merchant onboarding and lifecycle platform used by more than 600,000
            merchant and retail partners, and I build AI agents and automations myself, from prompts and evals to
            working code. I hold an MBA in International Business from the Delhi School of Economics and the Google AI
            Professional Certificate.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate dark:text-slate-400">
            I made this course because most AI courses for PMs stop at theory. Here you build the thing, test it,
            and write the PRD a real team would ask you for.
          </p>
          <p className="mt-3 text-sm">
            <a href="https://www.linkedin.com/in/rohankhullar/" className="text-accent hover:underline">
              Rohan on LinkedIn
            </a>
          </p>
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
                    {w.status === "free"
                      ? "Free now"
                      : isOpen(w)
                        ? "Full course · open now"
                        : `Full course · opens ${opensLabel(w)}`}
                  </span>
                </div>
                <h3 className="mt-1 font-semibold text-navy dark:text-white">
                  <Link href={`/course/week/${w.number}`} className="hover:text-accent">
                    {w.title}
                  </Link>
                </h3>
                <p className="text-sm text-slate dark:text-slate-500" lang="hi">
                  {w.titleHi}
                </p>
                <p className="mt-2 text-sm text-slate dark:text-slate-400">{w.outcome}</p>
                <p className="mt-1 text-sm text-slate dark:text-slate-400">
                  <span className="font-medium text-navy dark:text-white">Build:</span> {w.build}
                </p>
                <p className="mt-1 text-xs text-slate dark:text-slate-500">
                  {w.lessons.length} lessons · step-by-step tutorials · quizzes · a real-world case · an interactive tool
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="buy" className="mt-14 rounded-xl border border-accent/40 bg-accent-light/40 p-6 dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Get the full course</h2>
          {link === "expired" && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">
              That sign-in link has expired. Use &quot;Already bought?&quot; below to get a new one.
            </p>
          )}
          <p className="mt-2 mb-4 text-sm text-slate dark:text-slate-400">
            Week 2 is open now, and a new week opens every Friday until week 6. Buy once and each week opens for you
            as it comes out. Every lesson has a written tutorial, a worked example and a quiz, and every week has a
            real-world case, an interactive tool, templates and written feedback on your build. You get a certificate
            when you finish. Videos are being added.
          </p>
          <CourseBuy price={COURSE.foundingPriceInr} fullPrice={COURSE.priceInr} courseName={COURSE.name} />
        </section>

        <section id="waitlist" className="mt-10">
          <h2 className="text-base font-semibold text-navy dark:text-white">Not ready yet?</h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            Leave your email and I&apos;ll tell you when new weeks and videos come out.
          </p>
          <div className="mt-3">
            <CourseWaitlist />
          </div>
        </section>

        <p className="mt-10 text-xs text-slate-400 dark:text-slate-500">
          Made by Rohan Khullar. Lesson videos are animated, and the voices are AI-generated from scripts written
          and reviewed by Rohan. See the{" "}
          <Link href="/privacy" className="text-accent hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
