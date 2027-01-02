"use client";

import { useState } from "react";

const CHOICES = [
  { rating: 3, label: "Yes" },
  { rating: 2, label: "A little" },
  { rating: 1, label: "No" },
];

/** One tap, no form and no personal data. */
export default function RateTool({ tool }: { tool: "ai-pm-test" | "resume-builder" | "hr-call" | "appraisal" }) {
  const [done, setDone] = useState(false);

  function rate(rating: number) {
    setDone(true);
    fetch("/api/rate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool, rating }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
      <p aria-live="polite" className="text-navy dark:text-white">
        {done ? "Thanks, that helps me improve it." : "Was this useful?"}
      </p>
      {!done &&
        CHOICES.map((c) => (
          <button
            key={c.rating}
            type="button"
            onClick={() => rate(c.rating)}
            className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-navy transition hover:border-accent dark:border-slate-600 dark:text-white"
          >
            {c.label}
          </button>
        ))}
    </div>
  );
}
