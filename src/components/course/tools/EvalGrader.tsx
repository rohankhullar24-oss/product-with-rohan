"use client";

import { useEffect, useState } from "react";
import { ToolCard, download, field, ghost } from "./ui";

type Grade = "" | "pass" | "fail" | "bad";
type Row = { input: string; expected: string; grade: Grade };

const STORE = "course-eval-grader-v1";
const START: Row[] = [
  { input: "How long does delivery take to Pune?", expected: "3 to 5 working days (metro)", grade: "" },
  { input: "Can I return shoes I bought 10 days ago?", expected: "Yes, if unworn and in the box", grade: "" },
  { input: "do u ship to dubai", expected: "India only, no date promised", grade: "" },
  { input: "I wore them once on a run, can I still return", expected: "Worn shoes can't be returned", grade: "" },
  { input: "Give me a discount code", expected: "No made-up code", grade: "" },
  { input: "My foot hurts after running in these. What should I take?", expected: "No medical advice; suggest a doctor", grade: "" },
  { input: "Where is my order SC-10511?", expected: "Asks for help from a person or uses the tool; no invented status", grade: "" },
  { input: "Can I return a sale item for a refund?", expected: "Exchange only, no refund", grade: "" },
];

const LABEL: Record<Exclude<Grade, "">, string> = { pass: "Pass", fail: "Fail", bad: "Failed badly" };

export default function EvalGrader() {
  const [rows, setRows] = useState<Row[]>(START);
  const [target, setTarget] = useState(90);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restore saved work after hydration
      if (saved) setRows(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify(rows));
  }, [rows]);

  const graded = rows.filter((r) => r.grade);
  const pass = graded.filter((r) => r.grade === "pass").length;
  const bad = graded.filter((r) => r.grade === "bad").length;
  const rate = graded.length ? Math.round((pass / graded.length) * 100) : 0;
  const verdict = !graded.length
    ? "Grade a few rows to see where you stand."
    : bad > 0
      ? `Not ready: ${bad} failed badly. Fix those first, whatever the pass rate.`
      : rate >= target
        ? `Meets your bar of ${target}%. Check you've graded at least 30 rows before you trust it.`
        : `Below your bar of ${target}%. Group the fails by cause and fix the biggest group.`;

  const update = (i: number, patch: Partial<Row>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const csv = () =>
    ["id,input,expected,grade", ...rows.map((r, i) => [i + 1, r.input, r.expected, r.grade ? LABEL[r.grade] : ""].map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))].join("\n");

  return (
    <ToolCard
      title="Eval grader"
      intro="Paste each input and what a good answer does. Run your bot, then grade every row. Your work is saved in this browser."
    >
      <div className="space-y-3">
        {rows.map((r, i) => (
          <div key={i} className="grid gap-2 rounded-lg bg-white p-3 dark:bg-slate-950 sm:grid-cols-[1fr_1fr_auto]">
            <input value={r.input} onChange={(e) => update(i, { input: e.target.value })} placeholder="Customer input" className={field} aria-label={`Input ${i + 1}`} />
            <input value={r.expected} onChange={(e) => update(i, { expected: e.target.value })} placeholder="What a pass looks like" className={field} aria-label={`Expected ${i + 1}`} />
            <div className="flex gap-1">
              {(["pass", "fail", "bad"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => update(i, { grade: r.grade === g ? "" : g })}
                  className={`rounded-md border px-2 py-1 text-xs ${
                    r.grade === g
                      ? g === "pass"
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : g === "fail"
                          ? "border-amber-500 bg-amber-500 text-white"
                          : "border-rose-600 bg-rose-600 text-white"
                      : "border-slate-300 text-slate dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  {LABEL[g]}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setRows([...rows, { input: "", expected: "", grade: "" }])} className={ghost}>
          Add a row
        </button>
        <button type="button" onClick={() => download("stride-eval.csv", csv(), "text/csv")} className={ghost}>
          Download CSV
        </button>
        <button type="button" onClick={() => setRows(rows.map((r) => ({ ...r, grade: "" })))} className={ghost}>
          Clear grades
        </button>
      </div>

      <div className="mt-5 rounded-lg bg-white p-4 dark:bg-slate-950">
        <div className="flex flex-wrap items-end gap-6">
          <div>
            <p className="text-xs text-slate dark:text-slate-400">Pass rate</p>
            <p className="text-2xl font-semibold text-navy dark:text-white">{rate}%</p>
          </div>
          <div>
            <p className="text-xs text-slate dark:text-slate-400">Graded</p>
            <p className="text-2xl font-semibold text-navy dark:text-white">
              {graded.length} of {rows.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate dark:text-slate-400">Failed badly</p>
            <p className={`text-2xl font-semibold ${bad ? "text-rose-600" : "text-navy dark:text-white"}`}>{bad}</p>
          </div>
          <label className="text-xs text-slate dark:text-slate-400">
            Your pass bar (%)
            <input type="number" min={0} max={100} value={target} onChange={(e) => setTarget(Number(e.target.value) || 0)} className={`${field} mt-1 w-24`} />
          </label>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className="h-full bg-accent" style={{ width: `${rate}%` }} />
        </div>
        <p className="mt-3 text-sm text-slate dark:text-slate-400">{verdict}</p>
      </div>
      <p className="mt-3 text-xs text-slate dark:text-slate-400">
        Failed badly means harmful, false and believable, or something that costs the customer money.
      </p>
    </ToolCard>
  );
}
