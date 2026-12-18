import Link from "next/link";
import { Metadata } from "next";
import { CAPSTONE_DEADLINE_LABEL, CAPSTONE_REVIEW_LIMIT, COURSE } from "@/lib/course/content";
import { courseAccess } from "@/lib/course/access";
import { BONUS_DOCS, hasCapstoneReview } from "@/lib/course/bonus";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Your bonuses | ${COURSE.short}`,
  robots: { index: false },
};

const card = "rounded-xl border border-slate-200 p-5 dark:border-slate-800";
const btn =
  "inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-700 dark:text-white";

export default async function BonusesPage() {
  const buyer = await courseAccess();
  const review = buyer ? await hasCapstoneReview(buyer).catch(() => false) : false;

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <Link href="/course" className="text-sm text-accent hover:underline">
          ← {COURSE.short} course
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-navy dark:text-white">Your course bonuses</h1>

        {!buyer ? (
          <p className="mt-3 text-slate dark:text-slate-400">
            The bonuses come with the full course. If you bought it, open the course from the sign-in link in your
            email, or use &quot;Already bought?&quot; on the{" "}
            <Link href="/course#buy" className="text-accent hover:underline">
              course page
            </Link>
            .
          </p>
        ) : (
          <div className="mt-8 space-y-4">
            <section className={card}>
              <h2 className="font-semibold text-navy dark:text-white">The Product Manager Handbook</h2>
              <p className="mt-1 text-sm text-slate dark:text-slate-400">
                337 pages in five volumes, including AI product management and company interview guides.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="/api/course/bonus?file=handbook-pdf" className={btn}>
                  Download PDF
                </a>
                <a href="/api/course/bonus?file=handbook-pdf-small" className={btn}>
                  Smaller PDF
                </a>
                <a href="/api/course/bonus?file=handbook-docx" className={btn}>
                  Word file
                </a>
              </div>
            </section>

            {BONUS_DOCS.map((d) => (
              <section key={d.slug} className={card}>
                <h2 className="font-semibold text-navy dark:text-white">{d.title}</h2>
                <p className="mt-1 text-sm text-slate dark:text-slate-400">{d.blurb}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href={`/course/bonuses/${d.slug}`} className={btn}>
                    Open it
                  </Link>
                  {d.slug === "prd-and-eval-kit" && (
                    <a href="/api/course/bonus?file=eval-sheet" className={btn}>
                      Download the eval sheet
                    </a>
                  )}
                </div>
              </section>
            ))}

            <section className={card}>
              <h2 className="font-semibold text-navy dark:text-white">Your capstone portfolio review</h2>
              {review ? (
                <p className="mt-1 text-sm text-slate dark:text-slate-400">
                  You&apos;re one of the first {CAPSTONE_REVIEW_LIMIT} buyers, so you get my written review of your
                  capstone: your AI PRD and your one-page portfolio case. Send it with the feedback form on{" "}
                  <Link href="/course/week/6" className="text-accent hover:underline">
                    week 6
                  </Link>{" "}
                  by {CAPSTONE_DEADLINE_LABEL}. If it isn&apos;t ready for a portfolio yet, fix it and send it again,
                  and I&apos;ll review it up to 2 more times.
                </p>
              ) : (
                <p className="mt-1 text-sm text-slate dark:text-slate-400">
                  The portfolio review was for the first {CAPSTONE_REVIEW_LIMIT} buyers, and those places are taken.
                  You still get written feedback on every week&apos;s build through each week&apos;s feedback form.
                </p>
              )}
            </section>

            <section className={card}>
              <h2 className="font-semibold text-navy dark:text-white">Certificate of completion</h2>
              <p className="mt-1 text-sm text-slate dark:text-slate-400">
                It opens with week 6, on the{" "}
                <Link href="/course/certificate" className="text-accent hover:underline">
                  certificate page
                </Link>
                .
              </p>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
