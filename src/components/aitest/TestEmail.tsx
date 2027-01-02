"use client";

import { useState } from "react";

/** Optional: the score is already on the page. Joining means three course emails, as the text above it says. */
export default function TestEmail({ code }: { code: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/course-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, test: code }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("done");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "done") {
    return (
      <p className="rounded-lg bg-accent-light px-4 py-3 text-sm text-navy">
        Done. The first email is on its way. Check spam if you don&apos;t see it.
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        aria-label="Email"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy dark:border-slate-700 dark:bg-slate-950 dark:text-white"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send me the emails"}
      </button>
      {state === "error" && <p className="text-sm text-red-600 sm:basis-full">{message}</p>}
    </form>
  );
}
