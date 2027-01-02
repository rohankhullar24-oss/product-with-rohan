import Link from "next/link";
import {
  COURSE,
  FREE_WEEK,
  WEEKS,
  currentPriceInr,
  isOpen,
  opensLabel,
} from "@/lib/course/content";
import { getKit, handbookPriceInr, kitOffer } from "@/lib/kits-catalog";
import LessonVideo from "@/components/course/LessonVideo";
import CourseBuy from "@/components/course/CourseBuy";
import Reviews from "@/components/reviews/Reviews";
import { COURSE_SLUG, shownReviews } from "@/lib/reviews";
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
  const reviews = await shownReviews(COURSE_SLUG);
  const handbookOffer = kitOffer("handbook");
  const { link } = await searchParams;
  const price = currentPriceInr();
  const offer = kitOffer("ai-pm-course");
  // What the Handbook and the four kits cost when bought one by one today.
  const extrasInr = getKit("pm-career-bundle")?.valueInr ?? 0;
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

        <p className="mt-6 text-sm font-semibold text-accent">For product managers. Self-paced, in English and हिंदी</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
          Build one AI feature you can show in your next interview
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-slate dark:text-slate-400">
          Six weeks, one support chatbot. You write its instructions, test it, decide if it&apos;s ready to launch, and
          turn that into a spec and a one-page case study. No code needed.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="#buy"
            className="rounded-lg bg-accent px-6 py-3 text-center font-semibold text-white transition hover:opacity-90"
          >
            Get everything for {inr(price)}
          </a>
          <Link
            href="/course/week/1/lesson/1.1"
            className="rounded-lg border border-slate-300 px-6 py-3 text-center font-semibold text-navy transition hover:border-accent dark:border-slate-700 dark:text-white"
          >
            Watch the first lesson free
          </Link>
        </div>
        <p className="mt-3 text-sm text-slate dark:text-slate-400">
          {offer && `${inr(price)} until ${offer.lastDay}. Then ${inr(offer.usualInr)}. `}
          All of week 1 is free to watch and read, with no sign-up.
        </p>

        <section id="example" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">What you&apos;ll have at the end</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate dark:text-slate-400">
            A spec and a test sheet like these, for a support chatbot at a made-up shoe store. You get this finished
            example with the course, and write your own by week 6, for the
            shoe store or a product you choose.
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
          <div className="mt-6 rounded-lg border border-slate-200 p-4 dark:border-slate-700">
            <p className="font-semibold text-navy dark:text-white">And a one-page case study, like this one</p>
            <p className="mt-1 text-sm text-slate dark:text-slate-400">
              A bot for a made-up library got 30 of 30 test questions right, and still sent people away six times. The
              page shows the test, what the score hid, the fix and the launch decision. The tests in it were really
              run.
            </p>
            <a
              href="/course/example-case.webp"
              target="_blank"
              rel="noopener"
              className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
            >
              Read the case study
            </a>
          </div>
        </section>

        <section id="no-code" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Two ways to do every build</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-accent/40 bg-accent-light/40 p-4 text-sm text-slate dark:bg-slate-900 dark:text-slate-400">
              <p className="font-semibold text-navy dark:text-white">In an AI chat app</p>
              <p className="mt-1">
                On a laptop or a phone. You copy the text, paste it in and test your bot right there. Nothing to
                install, and no card.
              </p>
              <Link href="/course/week/1#no-code" className="mt-2 inline-block text-accent hover:underline">
                Try week 1&apos;s build free
              </Link>
            </div>
            <div className="rounded-lg border border-slate-200 p-4 text-sm text-slate dark:border-slate-800 dark:text-slate-400">
              <p className="font-semibold text-navy dark:text-white">With the starter code</p>
              <p className="mt-1">
                If you want to run it yourself. You need a laptop, Python and a Claude API key with a little credit in
                your own account.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">
            Watch a lesson: {sample.id} {sample.title}
          </h2>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            All 30 lessons have a video like this one, two to three minutes long, plus a written tutorial and a quiz.
          </p>
          <div className="mt-4">
            <LessonVideo lesson={sample} />
          </div>
        </section>

        <section id="included" className="mt-14">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Everything you get</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate dark:text-slate-400 sm:grid-cols-2">
            {[
              ["The full course.", `${COURSE.name}. Six weeks, 30 videos in English and Hindi, written tutorials, quizzes, a real-world case and a small tool each week.`],
              ["Feedback on every build.", "Paste your work and an automatic checker scores it against the course rubric, with what to fix next."],
              ["A certificate.", "With its own number, once week 6 opens and you finish."],
              ["The Product Manager Handbook.", `278 pages in five volumes, with interview guides for 14 companies. ${inr(handbookPriceInr())} on its own${handbookOffer ? ` until ${handbookOffer.lastDay}` : ""}.`],
              ["The AI PM Interview Pack.", "60 practice questions and 4 worked answers for AI PM interviews."],
              ["The Resume and Portfolio Kit.", "Word templates, 40 before-and-after bullets and a case study template."],
              ["The AI PRD and Eval Kit.", "A blank spec and test plan in Word, and an Excel sheet that works out your pass rate."],
              ["The AI Prompt Pack.", "50 prompts for discovery, specs, metrics, launches and interviews."],
            ].map(([name, text]) => (
              <li key={name} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <span className="font-semibold text-navy dark:text-white">{name}</span> {text}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate dark:text-slate-400">
            Bought one by one, the Handbook and the four kits cost {inr(extrasInr)}.
          </p>
        </section>

        <section id="know" className="mt-14 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
          <h2 className="text-lg font-semibold text-navy dark:text-white">Before you pay</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate dark:text-slate-400">
            {!reviews.count && <li>The course is new, so I have no student reviews to show you yet.</li>}
            <li>There are no live classes, and I can&apos;t promise you a job or an interview.</li>
            <li>There are no refunds. That&apos;s why all of week 1 is free: decide after you&apos;ve tried it.</li>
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
          <p className="mt-3 text-sm">
            <a href="https://www.linkedin.com/in/rohankhullar/" className="text-accent hover:underline">
              Rohan on LinkedIn
            </a>
          </p>
        </section>

        <Reviews product={COURSE_SLUG} />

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
          <h2 className="text-lg font-semibold text-navy dark:text-white">Get everything</h2>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">
            All six weeks, the Handbook, all four PM kits, feedback on every build and the certificate.
          </p>
          {link === "expired" && (
            <p className="mt-2 text-sm text-red-600 dark:text-red-400">
              That sign-in link has expired. Use &quot;Already bought?&quot; below to get a new one.
            </p>
          )}
          <p className="mt-2 mb-4 text-sm text-slate dark:text-slate-400">{openNow}</p>
          <CourseBuy price={price} offer={offer} courseName={COURSE.name} abroadUrl="https://topmate.io/rohan_khullar/2470201" />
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
                No. You can do every build in an AI chat app. If you&apos;d like to run the bot yourself, there&apos;s
                starter code too, which needs a laptop, Python and a Claude API key.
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
          <p className="mt-1 text-sm">
            <Link href="/ai-pm-test" className="text-accent hover:underline">
              Take the free AI PM test first
            </Link>{" "}
            <span className="text-slate dark:text-slate-400">Ten decisions, about three minutes, no sign-up.</span>
          </p>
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
