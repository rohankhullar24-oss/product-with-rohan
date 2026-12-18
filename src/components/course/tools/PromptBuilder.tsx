"use client";

import { useState } from "react";
import { ToolCard, field, ghost } from "./ui";

const PARTS = [
  { key: "role", label: "Role", hint: "Who the bot is.", example: "You are the support assistant for Stride & Co., an online shoe store in India." },
  { key: "objective", label: "Objective", hint: "The one job it does.", example: "Help customers with delivery, returns, sizes and payments." },
  { key: "context", label: "Context", hint: "Facts it can rely on.", example: "Delivery: 3 to 5 working days in metro cities, 5 to 8 elsewhere. Returns: unworn, in the box, within 15 days. Sale items are exchanged, not refunded." },
  { key: "constraints", label: "Constraints", hint: "What it must never do.", example: "Never invent discount codes. Never give medical advice. If the answer isn't in the facts, say you're not sure." },
  { key: "output", label: "Output", hint: "Shape and length of the answer.", example: "Two to four short sentences. End with one helpful next step." },
  { key: "checks", label: "Checks", hint: "When to stop and hand over.", example: "For anything about a specific order, ask for the order number and say a person from the team will help." },
] as const;

type Key = (typeof PARTS)[number]["key"];

export default function PromptBuilder() {
  const [v, setV] = useState<Record<Key, string>>(
    () => Object.fromEntries(PARTS.map((p) => [p.key, ""])) as Record<Key, string>,
  );
  const [copied, setCopied] = useState(false);
  const prompt = PARTS.filter((p) => v[p.key].trim())
    .map((p) => `## ${p.label}\n${v[p.key].trim()}`)
    .join("\n\n");
  const missing = PARTS.filter((p) => !v[p.key].trim()).map((p) => p.label);
  const warnings: string[] = [];
  if (v.constraints && !/never|don't|do not|not /i.test(v.constraints))
    warnings.push("Your constraints don't say what the bot must not do.");
  if (v.output && !/\d|short|sentence|bullet|word/i.test(v.output))
    warnings.push("Your output part doesn't set a length or a shape.");
  if (v.checks && !/person|human|team|hand/i.test(v.checks))
    warnings.push("Your checks don't say when a person takes over.");

  return (
    <ToolCard
      title="Six-part prompt builder"
      intro="Write each part for the Stride & Co. bot. Stuck? Fill in the example, then make it yours."
    >
      <div className="space-y-4">
        {PARTS.map((p) => (
          <label key={p.key} className="block text-sm">
            <span className="font-semibold text-navy dark:text-white">{p.label}</span>{" "}
            <span className="text-slate dark:text-slate-400">{p.hint}</span>
            <textarea
              rows={2}
              value={v[p.key]}
              placeholder={p.example}
              onChange={(e) => setV({ ...v, [p.key]: e.target.value })}
              className={`${field} mt-1`}
            />
            {!v[p.key] && (
              <button
                type="button"
                onClick={() => setV({ ...v, [p.key]: p.example })}
                className="mt-1 text-xs text-accent hover:underline"
              >
                Use the example
              </button>
            )}
          </label>
        ))}
      </div>
      <div className="mt-5 rounded-lg bg-white p-4 text-sm dark:bg-slate-950">
        {missing.length ? (
          <p className="text-slate dark:text-slate-400">Still missing: {missing.join(", ")}.</p>
        ) : (
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">All six parts are there.</p>
        )}
        {warnings.map((w) => (
          <p key={w} className="mt-1 text-amber-700 dark:text-amber-400">
            {w}
          </p>
        ))}
        {prompt && <pre className="mt-3 whitespace-pre-wrap text-xs text-navy dark:text-slate-200">{prompt}</pre>}
      </div>
      <button
        type="button"
        disabled={!prompt}
        onClick={() => {
          navigator.clipboard.writeText(prompt);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className={`${ghost} mt-3`}
      >
        {copied ? "Copied" : "Copy the prompt"}
      </button>
    </ToolCard>
  );
}
