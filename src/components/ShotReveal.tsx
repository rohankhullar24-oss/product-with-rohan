"use client";

import Link from "next/link";
import { useState } from "react";
import { track } from "@vercel/analytics";
import { Markdown } from "@/components/Markdown";
import type { NextStep } from "@/lib/shots/next-step";
import { EmailSignup } from "@/components/EmailSignup";

export function ShotReveal({ answerMarkdown, next }: { answerMarkdown: string; next?: NextStep }) {
  const [revealed, setRevealed] = useState(false);

  if (!revealed) {
    return (
      <button
        onClick={() => setRevealed(true)}
        className="mt-8 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
      >
        Reveal the answer
      </button>
    );
  }

  return (
    <>
      <div className="mt-8 rounded-xl border border-accent/30 bg-accent-light/40 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">Answer</p>
        <Markdown content={answerMarkdown} />
      </div>
      {next && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Go deeper</p>
          <Link
            href={next.href}
            onClick={() => track("shot_next_step_click", { product: next.product })}
            className="mt-1 block font-semibold text-navy hover:text-accent dark:text-white"
          >
            {next.label} →
          </Link>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">{next.blurb}</p>
        </div>
      )}
      <EmailSignup source="shot-answer" />
    </>
  );
}
