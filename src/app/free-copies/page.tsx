import type { Metadata } from "next";
import FreeCopyForm from "@/components/reviews/FreeCopyForm";
import { FREE_COPY_PRODUCTS, PLACES, placesLeft } from "@/lib/free-copies";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  alternates: { canonical: "/free-copies" },
  title: "Free copies for honest reviews | Product With Rohan",
  description: "Five free copies of each PM product. Use it for a week, then tell me what's good and what isn't.",
};

export default async function FreeCopiesPage() {
  const left = await placesLeft();
  const products = FREE_COPY_PRODUCTS.map((p) => ({ ...p, left: left[p.slug] }));
  const any = products.some((p) => p.left > 0);

  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">{PLACES} free copies of each</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">Get a free copy. Tell me what you really think.</h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          My products are new and have no reviews yet. Pick one, use it for a week, and write what was useful and what
          wasn&apos;t. A bad review is as welcome as a good one.
        </p>
        {any ? (
          <FreeCopyForm products={products} />
        ) : (
          <p className="mt-8 rounded-lg bg-slate-100 px-4 py-4 text-navy dark:bg-slate-900 dark:text-white">
            All the free copies are taken. Week 1 of the course is still free for everyone.
          </p>
        )}
        <h2 className="mt-12 text-lg font-semibold text-navy dark:text-white">How it works</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate dark:text-slate-400">
          <li>One copy for each person. You need an email address, and no card.</li>
          <li>You get it straight away, and it&apos;s yours to keep, whatever you write.</li>
          <li>After about a week, you get one email asking for your review. If you don&apos;t want to write one, that&apos;s fine.</li>
          <li>A review only shows on the site if you say so. It will say that you got a free copy.</li>
          <li>Your email is used for your copy and that one question, and nothing else.</li>
        </ul>
      </div>
    </main>
  );
}
