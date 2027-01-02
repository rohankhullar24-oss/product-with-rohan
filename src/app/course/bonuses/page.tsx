import Link from "next/link";
import { Metadata } from "next";
import { COURSE } from "@/lib/course/content";
import { courseAccess } from "@/lib/course/access";
import { BONUS_DOCS, BONUS_KIT_FILES, BONUS_KITS } from "@/lib/course/bonus";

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
                278 pages in five volumes, including AI product management and company interview guides.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="/api/course/bonus?file=handbook-pdf" className={btn}>
                  Download PDF
                </a>
                <a href="/api/course/bonus?file=handbook-docx" className={btn}>
                  Word file
                </a>
                <a href="/api/course/bonus?file=handbook-templates" className={btn}>
                  Fill-in templates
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
                  {Object.entries(BONUS_KIT_FILES)
                    .filter(([, f]) => f.doc === d.slug)
                    .map(([key, f]) => (
                      <a key={key} href={`/api/course/bonus?file=${key}`} className={btn}>
                        {f.label}
                      </a>
                    ))}
                </div>
              </section>
            ))}

            {BONUS_KITS.map((k) => (
              <section key={k.slug} className={card}>
                <h2 className="font-semibold text-navy dark:text-white">{k.name}</h2>
                <p className="mt-1 text-sm text-slate dark:text-slate-400">{k.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {k.files.map(({ id, file }) => (
                    <a key={id} href={`/api/course/bonus?file=${id}`} className={btn}>
                      {file.label}
                    </a>
                  ))}
                </div>
              </section>
            ))}

            <section className={card}>
              <h2 className="font-semibold text-navy dark:text-white">Feedback on your capstone</h2>
              <p className="mt-1 text-sm text-slate dark:text-slate-400">
                Paste your AI PRD and one-page portfolio case on{" "}
                <Link href="/course/week/6" className="text-accent hover:underline">
                  week 6
                </Link>{" "}
                to get a score for each part and what to fix, straight away, from an automatic checker that uses the course rubric. If it isn&apos;t portfolio-ready yet,
                fix it and send it again. You get 3 reviews for every week.
              </p>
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
