import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { TOPICS, parseShareCode } from "@/lib/ai-pm-test";

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const code = (await params).code;
  const score = parseShareCode(code);
  if (!score) return {};
  const title = `${score.total} out of 10 on the AI PM test. What would you get?`;
  const description = "Ten decisions product managers make on AI features. About three minutes, no sign-up.";
  const images = [{ url: `/og/ai-pm-test/${code}`, width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    robots: { index: false },
    alternates: { canonical: "/ai-pm-test" },
    openGraph: { type: "website", title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [`/og/ai-pm-test/${code}`] },
  };
}

// Where a shared result lands: the friend's score, then the test.
export default async function SharedResultPage({ params }: Props) {
  const score = parseShareCode((await params).code);
  if (!score) redirect("/ai-pm-test");

  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">Someone shared their result</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">
          They got {score.total} out of 10. What would you get?
        </h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          Ten decisions product managers make on AI features. You see what I&apos;d choose after each one, and why.
          About three minutes, no sign-up.
        </p>
        <Link
          href="/ai-pm-test"
          className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Take the test
        </Link>
        <ul className="mt-10 space-y-3">
          {TOPICS.map((t, i) => (
            <li key={t.key} className="flex items-center justify-between gap-4 text-navy dark:text-white">
              {t.name}
              <span className="text-slate dark:text-slate-400">{score.points[i]} of 2</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
