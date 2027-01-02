import type { Metadata } from "next";
import Link from "next/link";
import ClaimButton from "@/components/reviews/ClaimButton";
import { freeCopyProduct, readClaim } from "@/lib/free-copies";

export const metadata: Metadata = { title: "Your free copy | Product With Rohan", robots: { index: false } };

type Props = { searchParams: Promise<{ t?: string }> };

export default async function ConfirmPage({ searchParams }: Props) {
  const token = (await searchParams).t ?? "";
  const claim = readClaim(token);

  return (
    <main className="flex-1 bg-white px-6 py-12 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-xl">
        {claim ? (
          <>
            <h1 className="text-3xl font-semibold text-navy dark:text-white">{freeCopyProduct(claim.product)!.name}</h1>
            <p className="mt-3 text-slate dark:text-slate-400">
              Press the button and it&apos;s yours to keep. In about a week I&apos;ll ask once what you thought. Write
              what&apos;s true, good or bad.
            </p>
            <ClaimButton token={token} isCourse={claim.product === "ai-pm-course"} />
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold text-navy dark:text-white">This link has run out</h1>
            <p className="mt-3 text-slate dark:text-slate-400">
              Links work for 48 hours.{" "}
              <Link href="/free-copies" className="text-accent hover:underline">
                Ask for a new one
              </Link>
              .
            </p>
          </>
        )}
      </div>
    </main>
  );
}
