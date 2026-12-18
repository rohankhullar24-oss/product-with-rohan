"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/course/content";
import { mixedOrder } from "@/lib/course/order";

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
  const answered = picked.filter((p) => p !== null).length;
  const right = picked.filter((p, i) => p === questions[i].answer).length;

  return (
    <div className="space-y-6">
      {questions.map((q, qi) => {
        const choice = picked[qi];
        return (
          <fieldset key={q.q} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <legend className="px-1 text-sm font-semibold text-navy dark:text-white">
              {qi + 1}. {q.q}
            </legend>
            <div className="mt-3 space-y-2">
              {mixedOrder(q.q, q.options.length).map((oi) => {
                const opt = q.options[oi];
                const isRight = oi === q.answer;
                const isPicked = choice === oi;
                const tone =
                  choice === null
                    ? "border-slate-200 hover:border-accent dark:border-slate-700"
                    : isRight
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                      : isPicked
                        ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
                        : "border-slate-200 opacity-60 dark:border-slate-700";
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={choice !== null}
                    onClick={() => setPicked((p) => p.map((v, i) => (i === qi ? oi : v)))}
                    className={`block w-full rounded-lg border px-4 py-2 text-left text-sm text-slate transition dark:text-slate-300 ${tone}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {choice !== null && (
              <p className="mt-3 text-sm text-slate dark:text-slate-400">
                <span className={`font-semibold ${choice === q.answer ? "text-emerald-600" : "text-rose-600"}`}>
                  {choice === q.answer ? "Right." : "Not quite."}
                </span>{" "}
                {q.why}
              </p>
            )}
          </fieldset>
        );
      })}
      {answered === questions.length && (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <p className="font-semibold text-navy dark:text-white">
            You got {right} of {questions.length}.
          </p>
          <button
            type="button"
            onClick={() => setPicked(questions.map(() => null))}
            className="text-accent hover:underline"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
