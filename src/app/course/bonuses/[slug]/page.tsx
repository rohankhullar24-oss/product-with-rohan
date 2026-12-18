import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { COURSE } from "@/lib/course/content";
import { courseAccess } from "@/lib/course/access";
import { bonusDoc, loadBonusFile } from "@/lib/course/bonus";
import { Markdown } from "@/components/Markdown";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = bonusDoc((await params).slug);
  return { title: `${doc?.title ?? "Bonus"} | ${COURSE.short}`, robots: { index: false } };
}

export default async function BonusDocPage({ params }: Props) {
  const doc = bonusDoc((await params).slug);
  if (!doc) notFound();
  const buyer = await courseAccess();
  const content = buyer ? await loadBonusFile(doc.path) : null;

  return (
    <main className="flex-1 bg-white px-6 py-16 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Link href="/course/bonuses" className="text-sm text-accent hover:underline print:hidden">
          ← Your bonuses
        </Link>
        <h1 className="mt-6 text-3xl font-semibold text-navy dark:text-white">{doc.title}</h1>
        <p className="mt-1 text-sm text-slate dark:text-slate-500">By Rohan Khullar · Product with Rohan</p>
        {!buyer ? (
          <p className="mt-6 text-slate dark:text-slate-400">
            This bonus comes with the full course. If you bought it, open the course from the sign-in link in your
            email, or use &quot;Already bought?&quot; on the{" "}
            <Link href="/course#buy" className="text-accent hover:underline">
              course page
            </Link>
            .
          </p>
        ) : !content ? (
          <p className="mt-6 text-slate dark:text-slate-400">
            This file couldn&apos;t load just now. Please try again, or reply to your welcome email.
          </p>
        ) : (
          <>
            <p className="mt-3 text-sm text-slate dark:text-slate-400 print:hidden">
              Tip: use your browser&apos;s Print option and choose &quot;Save as PDF&quot; to keep a copy.
            </p>
            <div className="mt-8">
              <Markdown content={content} />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
