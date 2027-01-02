"use client";

import { useState } from "react";

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white";
const WORDS = ["Not useful", "A little useful", "OK", "Useful", "Very useful"];

type Props = {
  products: { slug: string; name: string }[];
  product: string;
  order: string;
  token: string;
  freeCopy: boolean;
};

export default function ReviewForm(props: Props) {
  const [product, setProduct] = useState(props.product);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [problem, setProblem] = useState("");
  const verified = Boolean(props.order);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!rating) {
      setState("error");
      setProblem("Tap a number from 1 to 5.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, rating, message, name, role, email, show, order: props.order, token: props.token }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("done");
    } catch (err) {
      setState("error");
      setProblem(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "done") {
    return (
      <p className="mt-8 rounded-lg bg-accent-light px-4 py-4 text-navy">
        Thank you. I read every one.
        {show ? " It shows on the site after I've checked that it came from a buyer or a free copy." : " It stays between us."}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-6">
      {!verified && (
        <label className="block">
          <span className="mb-2 block font-semibold text-navy dark:text-white">What did you use?</span>
          <select required value={product} onChange={(e) => setProduct(e.target.value)} className={input}>
            <option value="">Choose one</option>
            {props.products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <fieldset>
        <legend className="mb-2 font-semibold text-navy dark:text-white">How useful was it?</legend>
        <div className="grid grid-cols-5 gap-2">
          {WORDS.map((w, i) => (
            <label
              key={w}
              className={`flex cursor-pointer flex-col items-center rounded-lg border py-3 text-lg font-semibold transition focus-within:ring-2 focus-within:ring-accent ${
                rating === i + 1
                  ? "border-accent bg-accent text-white"
                  : "border-slate-300 text-navy hover:border-accent dark:border-slate-700 dark:text-white"
              }`}
            >
              <input
                type="radio"
                name="rating"
                value={i + 1}
                checked={rating === i + 1}
                onChange={() => setRating(i + 1)}
                className="sr-only"
                aria-label={`${i + 1} of 5, ${w.toLowerCase()}`}
              />
              {i + 1}
            </label>
          ))}
        </div>
        <p className="mt-2 flex justify-between text-sm text-slate dark:text-slate-400">
          <span>Not useful</span>
          <span>Very useful</span>
        </p>
      </fieldset>

      <label className="block">
        <span className="mb-2 block font-semibold text-navy dark:text-white">What was it like?</span>
        <textarea
          required
          rows={5}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What did you use it for? What was missing, wrong or hard to follow?"
          className={input}
        />
      </label>

      {!verified && (
        <label className="block">
          <span className="mb-2 block font-semibold text-navy dark:text-white">The email you used to get it</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
          <span className="mt-1 block text-sm text-slate dark:text-slate-400">
            Only to check the purchase. It&apos;s never shown.
          </span>
        </label>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy dark:text-white">Your name (optional)</span>
          <input maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={input} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy dark:text-white">What you do (optional)</span>
          <input maxLength={100} value={role} onChange={(e) => setRole(e.target.value)} placeholder="Product analyst" className={input} />
        </label>
      </div>

      <label className="flex items-start gap-3 text-navy dark:text-white">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="mt-1 h-5 w-5 accent-teal-600" />
        <span>
          Show my rating, words, name and what I do on the site.
          <span className="mt-1 block text-sm text-slate dark:text-slate-400">
            {props.freeCopy ? "It will say that you got a free copy. " : ""}Leave this empty and only I read it. To take it
            down later, email me.
          </span>
        </span>
      </label>

      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : "Send my review"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {problem}
        </p>
      )}
    </form>
  );
}
