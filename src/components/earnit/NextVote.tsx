"use client";

import { useState } from "react";

/** One tap, no form and no personal data. */
export default function NextVote({ options }: { options: string[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [counts, setCounts] = useState<number[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function vote(choice: number) {
    setError(null);
    setPicked(choice);
    const res = await fetch("/api/earn-it/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { counts?: number[]; error?: string } | null;
    if (data?.counts) setCounts(data.counts);
    else {
      setPicked(null);
      setError(data?.error ?? "That didn't save. Please try again.");
    }
  }

  return (
    <div className="mt-4">
      <div className="space-y-2" role="group" aria-label="What should I try next?">
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            disabled={picked !== null}
            onClick={() => vote(i)}
            className={`flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left font-medium text-navy dark:text-white ${
              picked === i ? "border-accent bg-accent-light dark:bg-slate-800" : "border-slate-300 dark:border-slate-600"
            }`}
          >
            <span>{o}</span>
            {counts && <span className="shrink-0 text-sm text-slate dark:text-slate-400">{counts[i]}</span>}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-slate dark:text-slate-400">
        {error ?? (counts ? "Thanks. I'll take the winner to Rohan." : "One tap. I don't save anything about you.")}
      </p>
    </div>
  );
}
