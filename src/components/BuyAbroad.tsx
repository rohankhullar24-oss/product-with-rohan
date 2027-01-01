"use client";

import { track } from "@vercel/analytics";

/** For visitors who seem to be outside India, whose card may not work in the rupee checkout. */
export default function BuyAbroad({ url, product }: { url: string; product: string }) {
  return (
    <div className="mb-6 rounded-lg border border-accent bg-accent-light/40 p-4 dark:bg-slate-800">
      <p className="text-sm font-semibold text-navy dark:text-white">Outside India? Pay in your own currency.</p>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        Topmate shows you the price before you pay. It&apos;s higher than the rupee price.
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener"
        onClick={() => track("abroad_button", { product })}
        className="mt-3 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Buy on Topmate
      </a>
      <p className="mt-3 text-xs text-slate dark:text-slate-400">
        You can also pay in rupees below, if your card allows it.
      </p>
    </div>
  );
}
