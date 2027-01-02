import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { COURSE } from "@/lib/course/content";
import { courseAccess } from "@/lib/course/access";
import { bonusDoc, loadBonusFile } from "@/lib/course/bonus";
import { Markdown } from "@/components/Markdown";

export const dynamic = "force-dynamic";

// The site has no typography plugin, so the kit documents carry their own text styles.
const DOC_STYLE = [
  "break-words leading-relaxed text-slate dark:text-slate-400",
  "[&_h1]:mt-10 [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:text-navy dark:[&_h1]:text-white",
  "[&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-navy dark:[&_h2]:text-white",
  "[&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-navy dark:[&_h3]:text-white",
  "[&_p]:mt-4 [&_li>p]:mt-1 [&_strong]:font-semibold [&_strong]:text-navy dark:[&_strong]:text-white",
  "[&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
  "[&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
  "[&_a]:text-accent [&_a]:underline",
  "[&_blockquote]:mt-4 [&_blockquote]:border-l-2 [&_blockquote]:border-slate-300 [&_blockquote]:pl-4",
  "[&_pre]:mt-4 [&_pre]:whitespace-pre-wrap [&_pre]:break-words [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-slate-200 [&_pre]:bg-slate-50 [&_pre]:p-4 [&_pre]:text-sm dark:[&_pre]:border-slate-800 dark:[&_pre]:bg-slate-900",
  "[&_table]:mt-4 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-sm",
  "[&_th]:border [&_th]:border-slate-200 [&_th]:p-2 [&_th]:text-left dark:[&_th]:border-slate-800",
  "[&_td]:border [&_td]:border-slate-200 [&_td]:p-2 [&_td]:align-top dark:[&_td]:border-slate-800",
  "[&_hr]:my-8 [&_hr]:border-slate-200 dark:[&_hr]:border-slate-800",
].join(" ");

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
              <Markdown content={content} className={DOC_STYLE} />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
