"use client";

import { useEffect, useState } from "react";
import { ToolCard, button, download, field, ghost } from "./ui";

const SECTIONS = [
  { t: "Summary", h: "The opportunity and the outcome, in three sentences." },
  { t: "Customer problem", h: "Who has it, how often, and your evidence: numbers, quotes, tickets." },
  { t: "Goals and non-goals", h: "Each goal with a number. Non-goals say what this won't do." },
  { t: "User flows: human and AI", h: "Step by step. Mark where the AI acts, where the customer acts, and where a person takes over." },
  { t: "Functional requirements", h: "What it must do, its tools, the data it reads and anything it can change." },
  { t: "Model and prompt", h: "Which model and why (link your test-set comparison), plus a prompt summary." },
  { t: "Quality bar and evals", h: "Pass definition, test set size, pass target, failed-badly target, who grades." },
  { t: "Safety and trust", h: "Risks, what it must never do, approval steps, the off switch and the incident plan." },
  { t: "Cost and limits", h: "Cost per successful task, the monthly estimate, and what happens at a limit." },
  { t: "Rollout and measurement", h: "Stages, move-on rule, rollback triggers, the weekly metric and the first message users see." },
];

const STORE = "course-prd-builder-v1";

export default function PrdBuilder() {
  const [name, setName] = useState("Stride & Co. support assistant");
  const [v, setV] = useState<string[]>(() => SECTIONS.map(() => ""));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "null");
      if (saved?.v?.length === SECTIONS.length) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- restore saved work after hydration
        setV(saved.v);
        setName(saved.name);
      }
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify({ name, v }));
  }, [name, v]);

  const filled = v.filter((x) => x.trim().length >= 40).length;
  const md =
    `# AI PRD: ${name}\n\n` +
    SECTIONS.map((s, i) => `## ${i + 1}. ${s.t}\n\n${v[i].trim() || "_To do_"}`).join("\n\n") +
    "\n";

  return (
    <ToolCard
      title="AI PRD builder"
      intro="Fill in the ten sections. Your draft is saved in this browser. A section counts as done once it has a few real sentences."
    >
      <label className="block text-sm font-semibold text-navy dark:text-white">
        Feature name
        <input value={name} onChange={(e) => setName(e.target.value)} className={`${field} mt-1`} />
      </label>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div className="h-full bg-accent" style={{ width: `${(filled / SECTIONS.length) * 100}%` }} />
      </div>
      <p className="mt-1 text-xs text-slate dark:text-slate-400">
        {filled} of {SECTIONS.length} sections done
      </p>
      <div className="mt-4 space-y-4">
        {SECTIONS.map((s, i) => (
          <label key={s.t} className="block text-sm">
            <span className="font-semibold text-navy dark:text-white">
              {i + 1}. {s.t}
            </span>{" "}
            <span className="text-slate dark:text-slate-400">{s.h}</span>
            <textarea
              rows={3}
              value={v[i]}
              onChange={(e) => setV(v.map((x, j) => (j === i ? e.target.value : x)))}
              className={`${field} mt-1`}
            />
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(md);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className={button}
        >
          {copied ? "Copied" : "Copy as Markdown"}
        </button>
        <button type="button" onClick={() => download("ai-prd.md", md)} className={ghost}>
          Download .md
        </button>
      </div>
    </ToolCard>
  );
}
