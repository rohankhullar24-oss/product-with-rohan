"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { QUESTIONS, TOPICS } from "@/lib/ai-pm-test";

const LETTERS = ["A", "B", "C", "D"];

export default function TestRunner() {
  const router = useRouter();
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  const i = Math.min(answers.length, QUESTIONS.length - 1);
  const q = QUESTIONS[i];
  const last = i === QUESTIONS.length - 1;

  function next() {
    if (picked === null) return;
    const all = [...answers, picked];
    if (last) {
      setLeaving(true);
      router.push(`/ai-pm-test/result?a=${all.join("")}`);
      return;
    }
    setAnswers(all);
    setPicked(null);
    top.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={top} className="mt-8 scroll-mt-20 rounded-2xl border border-slate-200 p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-7">
      <div className="flex items-center justify-between text-sm text-slate dark:text-slate-400">
        <span>
          Question {i + 1} of {QUESTIONS.length}
        </span>
        <span>{TOPICS[q.topic].name}</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700" aria-hidden="true">
        <div
          className="h-1.5 rounded-full bg-accent transition-all"
          style={{ width: `${((i + (picked !== null ? 1 : 0)) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h2 className="mt-5 text-lg font-semibold leading-snug text-navy dark:text-white">{q.q}</h2>
      <div className="mt-4 grid gap-3">
        {q.options.map((o, n) => {
          const done = picked !== null;
          const isAnswer = n === q.answer;
          const isPick = n === picked;
          const look = !done
            ? "border-slate-300 hover:border-accent dark:border-slate-600"
            : isAnswer
              ? "border-teal-600 bg-accent-light/60 dark:bg-slate-800"
              : isPick
                ? "border-red-400 bg-red-50 dark:bg-slate-800"
                : "border-slate-200 opacity-70 dark:border-slate-700";
          return (
            <button
              key={o}
              type="button"
              disabled={done}
              onClick={() => setPicked(n)}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-navy transition dark:text-white ${look}`}
            >
              <span className="font-semibold text-accent">{LETTERS[n]}</span>
              <span className="flex-1">{o}</span>
              {done && isAnswer && <span className="text-sm font-semibold text-teal-700 dark:text-teal-300">My pick</span>}
              {done && isPick && !isAnswer && <span className="text-sm font-semibold text-red-700 dark:text-red-300">Yours</span>}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {picked !== null && (
          <div className="mt-5 rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
            <p className="font-semibold text-navy dark:text-white">
              {picked === q.answer ? "Yes, that's the one I'd choose." : "I'd choose differently here."}
            </p>
            <p className="mt-1 text-slate dark:text-slate-300">{q.why}</p>
          </div>
        )}
      </div>

      {picked !== null && (
        <button
          type="button"
          onClick={next}
          disabled={leaving}
          className="mt-5 w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
        >
          {leaving ? "Adding it up…" : last ? "See my result" : "Next question"}
        </button>
      )}
    </div>
  );
}
