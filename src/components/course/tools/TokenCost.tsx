"use client";

import { useState } from "react";
import { ToolCard, field } from "./ui";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function TokenCost() {
  const [v, setV] = useState({
    system: 400,
    user: 40,
    output: 120,
    perDay: 5000,
    inPrice: 4,
    outPrice: 20,
    rate: 85,
    buffer: 30,
  });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setV({ ...v, [k]: Number(e.target.value) || 0 });

  const inTok = v.system + v.user;
  const perAnswerUsd = (inTok * v.inPrice + v.output * v.outPrice) / 1_000_000;
  const monthUsd = perAnswerUsd * v.perDay * 30 * (1 + v.buffer / 100);
  const outShare = (v.output * v.outPrice) / (inTok * v.inPrice + v.output * v.outPrice || 1);

  const rows: [keyof typeof v, string][] = [
    ["system", "System prompt (tokens)"],
    ["user", "Customer message (tokens)"],
    ["output", "Answer (tokens)"],
    ["perDay", "Answers per day"],
    ["inPrice", "Input price, $ per million tokens"],
    ["outPrice", "Output price, $ per million tokens"],
    ["rate", "₹ per $"],
    ["buffer", "Extra for retries and long chats (%)"],
  ];

  return (
    <ToolCard
      title="Token cost calculator"
      intro="Estimate what your chatbot costs a month. Prices change, so check the model's current price and edit the two price boxes."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map(([k, label]) => (
          <label key={k} className="text-sm text-slate dark:text-slate-400">
            {label}
            <input type="number" min={0} value={v[k]} onChange={set(k)} className={`${field} mt-1`} />
          </label>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Stat label="Per answer" value={`${(perAnswerUsd * v.rate * 100).toFixed(2)} paise`} />
        <Stat label="Per month" value={inr(monthUsd * v.rate)} />
        <Stat label="Share from output tokens" value={`${Math.round(outShare * 100)}%`} />
      </div>
      <p className="mt-4 text-sm text-slate dark:text-slate-400">
        Try doubling the answer length, then halving the system prompt. Which moves the bill more? Output tokens
        usually cost several times more than input tokens.
      </p>
    </ToolCard>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-4 dark:bg-slate-950">
      <p className="text-xs text-slate dark:text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-semibold text-navy dark:text-white">{value}</p>
    </div>
  );
}
