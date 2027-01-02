import type { Metadata } from "next";
import ReviewForm from "@/components/reviews/ReviewForm";
import { FREE_COPY_PREFIX, REVIEW_PRODUCTS, checkReviewToken, productName } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Write a review | Product With Rohan",
  description: "Tell me how it was, good or bad.",
  robots: { index: false },
};

type Props = { searchParams: Promise<{ p?: string; o?: string; t?: string }> };

export default async function ReviewPage({ searchParams }: Props) {
  const { p = "", o = "", t = "" } = await searchParams;
  const known = Boolean(productName(p));
  const verified = known && Boolean(o) && Boolean(t) && checkReviewToken(p, o, t);

  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-accent">About a minute</p>
        <h1 className="mt-2 text-3xl font-semibold text-navy dark:text-white">
          {verified ? `How was ${productName(p)}?` : "How was it?"}
        </h1>
        <p className="mt-3 text-slate dark:text-slate-400">
          Good or bad, tell me what it was really like. What you write decides what I fix next.
        </p>
        <ReviewForm
          products={REVIEW_PRODUCTS}
          product={known ? p : ""}
          order={verified ? o : ""}
          token={verified ? t : ""}
          freeCopy={verified && o.startsWith(FREE_COPY_PREFIX)}
        />
        <p className="mt-8 text-sm text-slate dark:text-slate-400">
          I show every review from a buyer, or from someone who got a free copy, when they say it&apos;s OK. That
          includes the low ratings. I don&apos;t change the words. I only hold back a review with abuse or someone&apos;s
          private details in it.
        </p>
      </div>
    </main>
  );
}
