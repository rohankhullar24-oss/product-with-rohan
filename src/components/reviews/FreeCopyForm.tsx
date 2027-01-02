"use client";

import { useState } from "react";

type Product = { slug: string; name: string; note: string; left: number };

export default function FreeCopyForm({ products }: { products: Product[] }) {
  const [product, setProduct] = useState(products.find((p) => p.left > 0)?.slug ?? "");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [problem, setProblem] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/free-copies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product, email }),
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
        Check your email and open the link in it. Your copy isn&apos;t held until you press the button there. Check spam
        if you don&apos;t see it.
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <fieldset className="space-y-3">
        <legend className="mb-2 font-semibold text-navy dark:text-white">Choose one</legend>
        {products.map((p) => (
          <label
            key={p.slug}
            className={`flex items-start gap-3 rounded-lg border p-4 ${
              !p.left
                ? "border-slate-200 opacity-60 dark:border-slate-800"
                : product === p.slug
                  ? "cursor-pointer border-accent bg-accent-light/40 dark:bg-slate-800"
                  : "cursor-pointer border-slate-300 hover:border-accent dark:border-slate-700"
            }`}
          >
            <input
              type="radio"
              name="product"
              value={p.slug}
              disabled={!p.left}
              checked={product === p.slug}
              onChange={() => setProduct(p.slug)}
              className="mt-1 accent-teal-600"
            />
            <span className="flex-1">
              <span className="block font-semibold text-navy dark:text-white">{p.name}</span>
              <span className="block text-sm text-slate dark:text-slate-400">{p.note}</span>
            </span>
            <span className="text-sm font-semibold text-accent">{p.left ? `${p.left} left` : "All taken"}</span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-label="Email"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <button
          type="submit"
          disabled={state === "sending" || !product}
          className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Email me the link"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {problem}
        </p>
      )}
    </form>
  );
}
