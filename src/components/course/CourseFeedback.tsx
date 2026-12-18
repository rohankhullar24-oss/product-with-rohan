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

/** Buyers send this week's build to Rohan for written feedback. */
export function BuildFeedback({ week }: { week: number }) {
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const { state, message, send } = useSend();

  if (state === "done") {
    return (
      <p className="rounded-lg bg-accent-light px-4 py-3 text-sm text-navy">
        Got it. I read every build and reply by email with what works and what to fix next.
      </p>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send({ kind: "build", week, link, message: note });
      }}
      className="space-y-3"
    >
      <input
        type="url"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="https:// link to your notes.md, doc or repo (shared so I can open it)"
        aria-label="Link to your build"
        className={input}
      />
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={4}
        maxLength={3000}
        placeholder="Or paste your prompt, test results or PRD section here. Add what you'd like feedback on."
        aria-label="Your build or a note about it"
        className={input}
      />
      <button type="submit" disabled={state === "sending"} className={button}>
        {state === "sending" ? "Sending…" : "Send for feedback"}
      </button>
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
