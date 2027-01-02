import Link from "next/link";
import {
  COURSE,
  FREE_WEEK,
  WEEKS,
  currentPriceInr,
  isOpen,
  opensLabel,
} from "@/lib/course/content";
import { handbookPriceInr, kitOffer } from "@/lib/kits-catalog";
import LessonVideo from "@/components/course/LessonVideo";
import CourseBuy from "@/components/course/CourseBuy";
import CourseWaitlist from "@/components/course/CourseWaitlist";

const sample = FREE_WEEK.lessons.find((l) => l.video)!;

const examples = [
  {
    src: "/course/example-prd.webp",
    alt: "First half of an AI PRD for a support chatbot: the problem, why AI, the user, goals, the experience and how the AI behaves",
    label: "The AI PRD. Tap to read it.",
    width: 980,
    height: 1000,
  },
  {
    src: "/course/example-tests.webp",
    alt: "Rows from a test sheet: each customer question with what a good answer must include and must not include",
    label: "The test sheet: 12 of its 20 questions. Tap to read it.",
    width: 1092,
    height: 282,
  },
];

// The weekly release labels depend on today's date.
export const dynamic = "force-dynamic";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Props = { searchParams: Promise<{ link?: string }> };

export default async function CourseLanding({ searchParams }: Props) {
  const handbookOffer = kitOffer("handbook");
  const { link } = await searchParams;
  const price = currentPriceInr();
  const openWeeks = WEEKS.filter((w) => isOpen(w)).length;
  const openNow =
    openWeeks < WEEKS.length
      ? `Weeks 1 to ${openWeeks} are open now, and a new week opens every Friday until week ${WEEKS.length}. Buy once and each week opens for you as it comes out.`
      : "All six weeks are open now.";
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
              price,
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
          30 short video lessons in English and हिंदी · Written tutorials in English · Self-paced
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
          Your AI PM portfolio in 6 weeks
        </h1>
        <p className="mt-2 text-lg font-medium text-navy dark:text-slate-200">{COURSE.name}</p>
        <p className="mt-3 max-w-2xl text-slate dark:text-slate-400">
          Build a working AI prototype, write an AI PRD and plan the evals that prove it works. Leave with a
          portfolio case you can show in any interview.
        </p>
        <p className="mt-2 max-w-2xl text-sm text-slate dark:text-slate-500" lang="hi">
          {COURSE.taglineHi}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/course/week/1/lesson/1.1"
            className="rounded-lg bg-accent px-6 py-3 text-center font-semibold text-white transition hover:opacity-90"
          >
            Watch the first lesson free
          </Link>
          <a
            href="#buy"
            className="rounded-lg border border-slate-300 px-6 py-3 text-center font-semibold text-navy transition hover:border-accent dark:border-slate-700 dark:text-white"
          >
            Get the full course for {inr(price)}
          </a>
        </div>
        <p className="mt-3 text-sm text-slate dark:text-slate-400">
          <span className="font-semibold text-navy dark:text-white">Try it free:</span> all five week 1 lessons are
          open to watch and read, with no sign-up. Pay only if you want the rest.
        </p>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            Watch a lesson: {sample.id} {sample.title}
          </h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            All 30 lessons have a video like this one, about two to three minutes long, in English and in Hindi. Each
            also has a written step-by-step tutorial and a quiz.
          </p>
          <div className="mt-4">
            <LessonVideo lesson={sample} />
          </div>
        </section>

        <section id="example" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">See a finished one</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate dark:text-slate-400">
            This is part of a filled-in AI PRD and its test sheet, for a support chatbot at a made-up shoe store. The
            full example comes with the course. By week 6 you write your own.
          </p>
          <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
            {examples.map((x) => (
              <a key={x.src} href={x.src} target="_blank" rel="noopener" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={x.src}
                  alt={x.alt}
                  width={x.width}
                  height={x.height}
                  loading="lazy"
                  className="h-auto w-full rounded-lg border border-slate-200 bg-white dark:border-slate-700"
                />
                <span className="mt-2 block text-xs font-medium text-navy dark:text-white">{x.label}</span>
              </a>
            ))}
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
              <span className="font-semibold text-navy dark:text-white">Feedback on your builds.</span> Paste each
              week&apos;s build and get scored feedback on what to fix next, straight away.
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

        <section id="bonuses" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Bonuses with the full course</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate dark:text-slate-400 sm:grid-cols-2">
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">The Product Manager Handbook.</span> 278
              pages in five volumes, including AI product management and company interview guides. Sold on its own
              for {inr(handbookPriceInr())}
              {handbookOffer && ` until ${handbookOffer.lastDay}, usually ${inr(handbookOffer.usualInr)}`}.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">The AI Prompt Pack for PMs.</span> 50
              prompts for discovery, specs, metrics, launches, AI features and interviews.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">The AI PRD and Eval Kit.</span> An AI PRD
              and eval plan template in Word, a filled-in example and an Excel eval sheet.
            </li>
            <li className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
              <span className="font-semibold text-navy dark:text-white">Instant feedback on every build.</span> Paste
              each week&apos;s build, capstone included, and get a score for each part and what to fix next, straight
              away. An automatic checker scores it against the course rubric.
            </li>
          </ul>
        </section>

        <section className="mt-14 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
            <h2 className="text-lg font-semibold text-navy dark:text-white">Try before you pay</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate dark:text-slate-400">
              Watch and read all of week 1 free. Pay only if you want the rest. Because week 1 is free, all sales
              are final.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
            <h2 className="text-lg font-semibold text-navy dark:text-white">Portfolio-ready promise</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate dark:text-slate-400">
              Paste your capstone AI PRD and portfolio case after week 6 opens. If the feedback says it isn&apos;t
              portfolio-ready yet, fix it and send it again. You get 3 reviews for every week.
            </p>
          </div>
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
          <ul className="mt-3 space-y-1 text-sm text-slate dark:text-slate-400">
            <li>Full course, all six weeks</li>
            <li>
              The Product Manager Handbook: {inr(handbookPriceInr())}
              {handbookOffer && ` until ${handbookOffer.lastDay}, usually ${inr(handbookOffer.usualInr)}`}
            </li>
            <li>The AI Prompt Pack for PMs</li>
            <li>The AI PRD and Eval Kit</li>
            <li>Instant automatic feedback on every build, capstone included</li>
            <li className="pt-1 font-semibold text-navy dark:text-white">
              You pay {inr(price)}, once.
            </li>
          </ul>
          {link === "expired" && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">
              That sign-in link has expired. Use &quot;Already bought?&quot; below to get a new one.
            </p>
          )}
          <p className="mt-2 mb-4 text-sm text-slate dark:text-slate-400">
            {openNow} Every lesson has a video, a written tutorial, a worked example and a quiz, and every week has a
            real-world case, an interactive tool, templates and instant automatic feedback on your build. You get a certificate
            when you finish.
          </p>
          <CourseBuy price={price} offer={kitOffer("ai-pm-course")} courseName={COURSE.name} abroadUrl="https://topmate.io/rohan_khullar/2470201" />
        </section>

        <section id="questions" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Questions</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-navy dark:text-white">Is it video?</dt>
              <dd className="mt-1 text-slate dark:text-slate-400">
                Yes. All 30 lessons have a short animated video, in English and Hindi, plus a written tutorial in
                English with the steps for your build.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy dark:text-white">Do I need to code?</dt>
              <dd className="mt-1 text-slate dark:text-slate-400">
                You don&apos;t write an app from scratch. You run starter files and edit the instructions inside them, and
                the tutorial gives you each step. The builds need a laptop, Python and a Claude API key, which needs a
                small amount of credit in your own Claude Console account. The videos, tutorials, quizzes and cases need
                none of that.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy dark:text-white">How do I get access?</dt>
              <dd className="mt-1 text-slate dark:text-slate-400">
                A sign-in link comes to your email, and it works on any device. Your bonuses are on your bonuses page
                once you&apos;re signed in.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-navy dark:text-white">Can I get a refund?</dt>
              <dd className="mt-1 text-slate dark:text-slate-400">
                No. Week 1 is free so you can decide before you pay.
              </dd>
            </div>
          </dl>
        </section>

        <section id="waitlist" className="mt-10">
          <h2 className="text-base font-semibold text-navy dark:text-white">Not ready yet?</h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            Leave your email and I&apos;ll send you the links to the five free lessons, then two short emails about the
            builds and the full course. Unsubscribe any time.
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
