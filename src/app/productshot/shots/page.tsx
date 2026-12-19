import type { Metadata } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import type { ShotQuestion } from "@/types/database";
import ShotsClient from "./shots-client";
import { ShotsEmailToggle } from "@/components/ShotsEmailToggle";

export const metadata: Metadata = {
  title: { absolute: "PM Interview Practice Questions | Product Shots" },
  description: "Weekly product-sense practice questions (guesstimates, metrics, prioritisation, strategy and more) with full written answers.",
  alternates: { canonical: "/productshot/shots" },
};

export const revalidate = 3600;

export default async function ShotsPage() {
  const supabase = createPublicClient();

  const { data } = await supabase
    .from("shots_questions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  const shots = (data ?? []) as ShotQuestion[];

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950">
      <div className="mx-auto w-full max-w-3xl px-6 py-10 md:pt-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Shots
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            A new product management question every week, with a full worked answer
          </p>
          <ShotsEmailToggle />
        </div>

        {/* All Shots */}
        {shots.length === 0 ? (
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-6">
            <p className="text-slate-600 dark:text-slate-400">
              No questions available yet.
            </p>
          </div>
        ) : (
          <ShotsClient shots={shots} />
        )}
      </div>
    </main>
  );
}
