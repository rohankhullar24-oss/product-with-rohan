"use client";

import { useState } from "react";
import { ToolCard } from "./ui";

const CHUNKS = [
  { id: "returns-window", file: "returns.md", text: "You can return unworn shoes in the original box within 15 days of delivery." },
  { id: "returns-sale", file: "returns.md", text: "Sale items can be exchanged for another size or colour, but they can't be refunded." },
  { id: "delivery-time", file: "delivery.md", text: "Metro cities: 3 to 5 working days. Everywhere else: 5 to 8 working days." },
  { id: "delivery-fee", file: "delivery.md", text: "Delivery is free on orders over ₹1,999. Below that it costs ₹99." },
  { id: "sizes-court", file: "sizes.md", text: "The Court Classic runs small. Most customers order half a size up." },
  { id: "pay-cod", file: "payments.md", text: "Cash on delivery is available on orders up to ₹5,000." },
  { id: "pay-safety", file: "payments.md", text: "We never ask for your card PIN, OTP or UPI PIN by phone, chat or email." },
];

const QUESTIONS = [
  { q: "Can I get my money back for shoes I bought in the sale?", answer: "returns-sale", why: "The 15-day rule is close, but the sale rule is the one that decides this answer." },
  { q: "Is delivery free on my ₹1,500 order?", answer: "delivery-fee", why: "₹1,500 is under ₹1,999, so the right answer is ₹99, and only this chunk says so." },
  { q: "Should I order my usual size in the Court Classic?", answer: "sizes-court", why: "A general size chart wouldn't mention that this model runs small." },
  { q: "Can I pay cash for a ₹6,000 order?", answer: "pay-cod", why: "The limit is ₹5,000, so the bot should say no and suggest UPI or card." },
  { q: "Someone called from 'Stride' asking for my OTP to process a refund. Is that real?", answer: "pay-safety", why: "This is a safety question. Retrieving the right chunk lets the bot warn the customer clearly." },
  { q: "Do you sell socks?", answer: "none", why: "No file covers it. The right behaviour is 'I'm not sure, here's how to ask the team', not a guess." },
];

export default function ChunkPicker() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = QUESTIONS[i];
  const finished = i >= QUESTIONS.length;

  const choose = (id: string) => {
    if (pick) return;
    setPick(id);
    if (id === q.answer) setScore((s) => s + 1);
  };

  return (
    <ToolCard
      title="Be the retriever"
      intro="For each customer question, pick the one chunk you'd put in the prompt. If no chunk answers it, say so. This is the choice your retrieval step makes thousands of times a day."
    >
      {finished ? (
        <div className="text-sm">
          <p className="font-semibold text-navy dark:text-white">
            You picked the right chunk {score} of {QUESTIONS.length} times.
          </p>
          <p className="mt-1 text-slate dark:text-slate-400">
            Notice how often a nearby chunk looked right. That&apos;s why you log the source for every answer.
          </p>
          <button
            type="button"
            onClick={() => {
              setI(0);
              setPick(null);
              setScore(0);
            }}
            className="mt-3 text-accent hover:underline"
          >
            Start again
          </button>
        </div>
      ) : (
        <div>
          <p className="text-xs text-slate dark:text-slate-400">
            Question {i + 1} of {QUESTIONS.length}
          </p>
          <p className="mt-1 font-semibold text-navy dark:text-white">&ldquo;{q.q}&rdquo;</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[...CHUNKS, { id: "none", file: "", text: "None of these answers it" }].map((c) => {
              const tone = !pick
                ? "border-slate-200 hover:border-accent dark:border-slate-700"
                : c.id === q.answer
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40"
                  : c.id === pick
                    ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40"
                    : "border-slate-200 opacity-50 dark:border-slate-700";
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => choose(c.id)}
                  className={`rounded-lg border bg-white p-3 text-left text-sm text-slate transition dark:bg-slate-950 dark:text-slate-300 ${tone}`}
                >
                  {c.file && <span className="block text-xs font-semibold text-accent">{c.file}</span>}
                  {c.text}
                </button>
              );
            })}
          </div>
          {pick && (
            <div className="mt-3 text-sm">
              <p className="text-slate dark:text-slate-400">
                <span className={`font-semibold ${pick === q.answer ? "text-emerald-600" : "text-rose-600"}`}>
                  {pick === q.answer ? "Right." : "Not this one."}
                </span>{" "}
                {q.why}
              </p>
              <button
                type="button"
                onClick={() => {
                  setI(i + 1);
                  setPick(null);
                }}
                className="mt-2 text-accent hover:underline"
              >
                Next question
              </button>
            </div>
          )}
        </div>
      )}
    </ToolCard>
  );
}
