"use client";

import { useState } from "react";

export default function CourseWaitlist() {
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState<"English" | "Hindi">("English");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/course-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, language }),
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
        You&apos;re on the list. You&apos;ll hear first when the full course opens, at the founding price.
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
        className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as "English" | "Hindi")}
        aria-label="Preferred language"
        className="rounded-lg border border-slate-300 bg-white px-3 py-3 text-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white"
      >
        <option value="English">English</option>
        <option value="Hindi">हिंदी</option>
      </select>
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
      {state === "error" && <p className="text-sm text-red-600 sm:basis-full">{message}</p>}
    </form>
  );
}
