import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import { ShotReveal } from "@/components/ShotReveal";
import { nextStepFor } from "@/lib/shots/next-step";
import { SHOT_TYPE_LABELS, type ShotQuestion } from "@/types/database";

export const metadata: Metadata = {
  title: { absolute: "Product Shots: Finshots for Product Managers" },
  description: "A weekly PM practice question with a full worked answer, curated product and AI news, and weekly articles to sharpen your product thinking.",
  alternates: { canonical: "/productshot" },
};

export const dynamic = "force-dynamic";

export default async function ProductShotHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/productshot/dashboard");
  }

  const { data } = await createPublicClient()
    .from("shots_questions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1);
  const shot = (data?.[0] ?? null) as ShotQuestion | null;

  return (
    <div className="flex flex-1 flex-col items-center bg-background px-6 py-20 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-accent">Product Shots</p>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight text-navy dark:text-foreground sm:text-5xl">
        Finshots for product managers.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-slate">
        One weekly article, the corporate &amp; AI news PMs actually need, and a new product-sense question every
        week with a full worked answer.
      </p>

      <Link
        href="/ai-pm-test"
        className="mt-6 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white hover:opacity-90"
      >
        From the robot reels? Take the free AI test →
      </Link>
      <Link
        href="/earn-it"
        className="mt-3 rounded-full border border-accent px-5 py-2 text-sm font-semibold text-accent hover:bg-accent/5"
      >
        From the AI and the jar? See what it has earned →
      </Link>
      <Link
        href="/hr-call"
        className="mt-3 rounded-full border border-accent px-5 py-2 text-sm font-semibold text-accent hover:bg-accent/5"
      >
        From the HR call reel? Get the free script sheet →
      </Link>
      <Link
        href="/course/week/1/lesson/1.1"
        className="mt-3 rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-navy hover:border-accent dark:border-slate-600 dark:text-white"
      >
        From the chatbot reel? Watch the free lesson →
      </Link>

      {shot && (
        <section className="mt-12 w-full max-w-2xl rounded-xl border border-slate-200 bg-slate-50 p-6 text-left dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase text-accent">
            This week&apos;s Shot · {SHOT_TYPE_LABELS[shot.type]}
          </p>
          <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{shot.question}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Think it through first, then reveal the answer.</p>
          <ShotReveal answerMarkdown={shot.answer_markdown} next={nextStepFor(shot)} />
        </section>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/productshot/shots"
          className="rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          See all Shots
        </Link>
        <Link
          href="/productshot/login"
          className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-navy transition hover:border-accent dark:border-slate-600 dark:text-white"
        >
          Sign in to bookmark and get new Shots by email
        </Link>
      </div>
    </div>
  );
}
