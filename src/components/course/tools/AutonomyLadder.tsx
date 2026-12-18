"use client";

import { useState } from "react";
import { ToolCard } from "./ui";

const RUNGS = ["Suggest only", "Ask each time", "Act within limits", "Act and report"];

const ACTIONS = [
  { a: "Look up where an order is", best: 3, why: "It only reads data and changes nothing, so it can run and tell the customer." },
  { a: "Start a return on a delivered order", best: 1, why: "It changes the order and starts a refund. The customer confirms the summary first." },
  { a: "Refund ₹3,499 to the customer's UPI", best: 1, why: "Money moving is hard to undo. Always ask, with the amount and where it goes." },
  { a: "Recommend a size from the size chart", best: 0, why: "The customer decides. The bot suggests and explains why." },
  { a: "Reorder the same socks under ₹500 to a saved address", best: 2, why: "Low cost, clear intent, tight limits. Good for 'act within limits' once the user opts in." },
  { a: "Change the delivery address on an order", best: 1, why: "A wrong address sends the parcel to a stranger. Ask each time, showing the new address." },
  { a: "Send the customer an SMS when their order ships", best: 3, why: "It's expected, harmless and about their own order. Act, and keep a log." },
];

export default function AutonomyLadder() {
  const [picks, setPicks] = useState<(number | null)[]>(() => ACTIONS.map(() => null));
  const done = picks.every((p) => p !== null);
  const right = picks.filter((p, i) => p === ACTIONS[i].best).length;

  return (
    <ToolCard
      title="Autonomy ladder sorter"
      intro="Place each Stride & Co. agent action on a rung. Ask yourself: can it be undone, what does a wrong one cost, and does the agent know what the customer wants?"
    >
      <div className="space-y-4">
        {ACTIONS.map((act, i) => (
          <div key={act.a} className="rounded-lg bg-white p-4 dark:bg-slate-950">
            <p className="text-sm font-semibold text-navy dark:text-white">{act.a}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {RUNGS.map((r, ri) => {
                const picked = picks[i] === ri;
                const shown = picks[i] !== null;
                const tone = !shown
                  ? "border-slate-300 hover:border-accent dark:border-slate-700"
                  : ri === act.best
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                    : picked
                      ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
                      : "border-slate-200 opacity-50 dark:border-slate-800";
                return (
                  <button
                    key={r}
                    type="button"
                    disabled={shown}
                    onClick={() => setPicks((p) => p.map((v, j) => (j === i ? ri : v)))}
                    className={`rounded-full border px-3 py-1 text-xs text-slate dark:text-slate-300 ${tone}`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
            {picks[i] !== null && <p className="mt-2 text-sm text-slate dark:text-slate-400">{act.why}</p>}
          </div>
        ))}
      </div>
      {done && (
        <p className="mt-4 text-sm font-semibold text-navy dark:text-white">
          {right} of {ACTIONS.length} match the rung I&apos;d start with.{" "}
          <button
            type="button"
            onClick={() => setPicks(ACTIONS.map(() => null))}
            className="font-normal text-accent hover:underline"
          >
            Try again
          </button>
        </p>
      )}
    </ToolCard>
  );
}
