"use client";

import { useState } from "react";
import type { CaseStudy } from "@/lib/course/content";
import { mixedOrder } from "@/lib/course/order";

export default function CaseScenario({ study }: { study: CaseStudy }) {
  const [choices, setChoices] = useState<number[]>([]);
  const step = choices.length;
  const done = step >= study.steps.length;
  const score = choices.reduce((sum, c, i) => sum + study.steps[i].options[c].score, 0);
  const max = study.steps.reduce((sum, s) => sum + Math.max(...s.options.map((o) => o.score)), 0);

  return (
    <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Case: {study.company}</p>
      <p className="mt-2 text-sm text-slate dark:text-slate-400">{study.role}</p>
      <p className="mt-2 text-sm font-medium text-navy dark:text-white">{study.setup}</p>

      <ol className="mt-5 space-y-5">
        {study.steps.slice(0, Math.min(step + 1, study.steps.length)).map((s, si) => {
          const chosen = choices[si];
          return (
            <li key={s.prompt}>
              <p className="text-sm font-semibold text-navy dark:text-white">
                Decision {si + 1} of {study.steps.length}: {s.prompt}
              </p>
              {chosen === undefined ? (
                <div className="mt-2 space-y-2">
                  {mixedOrder(s.prompt, s.options.length).map((oi) => (
                    <button
                      key={s.options[oi].text}
                      type="button"
                      onClick={() => setChoices((c) => [...c, oi])}
                      className="block w-full rounded-lg border border-slate-200 px-4 py-2 text-left text-sm text-slate transition hover:border-accent dark:border-slate-700 dark:text-slate-300"
                    >
                      {s.options[oi].text}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-2 rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-900">
                  <p className="text-navy dark:text-white">You chose: {s.options[chosen].text}</p>
                  <p
                    className={`mt-1 ${
                      s.options[chosen].score >= 2
                        ? "text-emerald-700 dark:text-emerald-400"
                        : s.options[chosen].score === 1
                          ? "text-amber-700 dark:text-amber-400"
                          : "text-rose-700 dark:text-rose-400"
                    }`}
                  >
                    {s.options[chosen].feedback}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {done && (
        <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="text-sm font-semibold text-navy dark:text-white">
            Your score: {score} of {max}
          </p>
          <p className="mt-2 text-sm text-slate dark:text-slate-400">{study.debrief}</p>
          <button type="button" onClick={() => setChoices([])} className="mt-3 text-sm text-accent hover:underline">
            Play it again
          </button>
        </div>
      )}
    </div>
  );
}
