"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { createClient } from "@/lib/supabase/client";

/**
 * Lets a reader without an account join the Product Shots list: one new
 * Shot a week plus a short welcome series. Hidden for signed-in readers,
 * who already have the "Email me when a new Shot is posted" toggle.
 */
export function EmailSignup({ source, heading }: { source: "shot-answer" | "blog" | "site"; heading?: string }) {
  const [signedIn, setSignedIn] = useState<boolean | undefined>(undefined);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => setSignedIn(!!data.user))
      .catch(() => setSignedIn(false));
  }, []);

  if (signedIn !== false) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setState("done");
      track("email_signup", { source });
    } else {
      setState("error");
      setMessage(data.error ?? "Couldn't join right now. Please try again.");
    }
  }

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900">
      <p className="font-semibold text-navy dark:text-white">{heading ?? "Get one PM interview question a week"}</p>
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        A new Product Shot with a worked answer each week, plus my answer structure for product sense questions. Free,
        and you can unsubscribe in one click.
      </p>
      {state === "done" ? (
        <p className="mt-3 text-sm font-medium text-accent">You&apos;re in. Check your inbox for the first email.</p>
      ) : (
        <form onSubmit={submit} className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email address"
            className="flex-1 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm dark:border-slate-600 dark:bg-slate-950"
          />
          <button
            type="submit"
            disabled={state === "busy"}
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {state === "busy" ? "Joining..." : "Email me"}
          </button>
        </form>
      )}
      {state === "error" && <p className="mt-2 text-sm text-red-600">{message}</p>}
    </div>
  );
}
