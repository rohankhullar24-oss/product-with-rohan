"use client";

import { useState } from "react";

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white";
const button =
  "rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60";

function useSend() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  async function send(payload: Record<string, unknown>) {
    setState("sending");
    try {
      const res = await fetch("/api/course/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("done");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }
  return { state, message, send };
}

type Review = {
  summary: string;
  criteria: { name: string; score: number; comment: string }[];
  overall: number;
  portfolioReady: boolean;
  strengths: string[];
  fixes: string[];
};

/** Buyers paste this week's build and get automatic written feedback. */
export function BuildFeedback({ week }: { week: number }) {
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [review, setReview] = useState<Review | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/course/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "build", week, link, message: note }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; review?: Review | null };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setReview(data.review ?? null);
      setState("done");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "done") {
    if (!review) {
      return (
        <p className="rounded-lg bg-accent-light px-4 py-3 text-sm text-navy">
          Got it, your build is saved. The automatic feedback couldn&apos;t run just now, so try again in a few
          minutes.
        </p>
      );
    }
    return (
      <div className="space-y-4 rounded-lg border border-accent/40 bg-accent-light/30 p-4 text-sm text-navy dark:bg-slate-900 dark:text-slate-200">
        <p className="font-semibold">
          Overall: {review.overall}/10
          {week === 6 && (review.portfolioReady ? ", ready for your portfolio" : ", not portfolio-ready yet")}
        </p>
        <p>{review.summary}</p>
        <ul className="space-y-1">
          {review.criteria.map((c) => (
            <li key={c.name}>
              <span className="font-medium">
                {c.name}: {c.score}/5.
              </span>{" "}
              {c.comment}
            </li>
          ))}
        </ul>
        {review.strengths.length > 0 && (
          <div>
            <p className="font-semibold">What works</p>
            <ul className="list-disc pl-5">
              {review.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {review.fixes.length > 0 && (
          <div>
            <p className="font-semibold">What to fix next</p>
            <ol className="list-decimal pl-5">
              {review.fixes.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
          </div>
        )}
        <p className="text-xs text-slate dark:text-slate-400">
          This is automatic feedback from a checker that scores your work against the course rubric. It looks for what each part should cover, not how good your ideas are. A copy is in your email.
        </p>
        <button type="button" onClick={() => setState("idle")} className="text-sm font-semibold text-accent hover:underline">
          Send a new version
        </button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={8}
        maxLength={15000}
        required={!link}
        placeholder={
          week === 6
            ? "Paste your AI PRD and your one-page portfolio case here."
            : "Paste your build here: your prompt, test results, notes or PRD section. Add what you'd like feedback on."
        }
        aria-label="Your build"
        className={input}
      />
      <input
        type="url"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="Optional: https:// link to your repo or demo"
        aria-label="Link to your build"
        className={input}
      />
      <button type="submit" disabled={state === "sending"} className={button}>
        {state === "sending" ? "Checking…" : "Get feedback"}
      </button>
      <p className="text-xs text-slate dark:text-slate-500">
        Feedback is instant and automatic: a checker scores your work against the course rubric. You can get 3 reviews per week.
      </p>
      {state === "error" && <p className="text-sm text-red-600">{message}</p>}
    </form>
  );
}

/** Anyone who did a week can say how it went; with consent it may be shown on the site. */
export function TestimonialForm({ week }: { week: number }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(false);
  const { state, message, send } = useSend();

  if (state === "done") {
    return (
      <p className="rounded-lg bg-accent-light px-4 py-3 text-sm text-navy">
        Thank you. This really helps me make the next week better.
      </p>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send({ kind: "testimonial", week, email, name, role, message: text, consent });
      }}
      className="space-y-3"
    >
      <textarea
        required
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        maxLength={3000}
        placeholder="What did you learn or build this week? What would you change?"
        aria-label="Your feedback"
        className={input}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-label="Email"
          className={input}
        />
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          placeholder="Name (optional)"
          aria-label="Name"
          className={input}
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          maxLength={120}
          placeholder="Role, e.g. APM at a fintech (optional)"
          aria-label="Role"
          className={input}
        />
      </div>
      <label className="flex items-start gap-2 text-sm text-slate dark:text-slate-400">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
        It&apos;s OK to show my words, name and role on this site.
      </label>
      <button type="submit" disabled={state === "sending"} className={button}>
        {state === "sending" ? "Sending…" : "Send feedback"}
      </button>
      {state === "error" && <p className="text-sm text-red-600">{message}</p>}
    </form>
  );
}
