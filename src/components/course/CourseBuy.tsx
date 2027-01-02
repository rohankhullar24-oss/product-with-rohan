"use client";

import Link from "next/link";
import Script from "next/script";
import { useState } from "react";
import { track } from "@vercel/analytics";
import type { OfferNote } from "@/lib/kits-catalog";
import type { RazorpayFailureResponse, RazorpayPaymentResponse } from "@/types/razorpay";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Props = {
  price: number;
  offer?: OfferNote | null;
  courseName: string;
  next?: string;
  // The same course on a listing that takes payment in other currencies.
  abroadUrl?: string;
};

export default function CourseBuy({ price, offer, courseName, next = "/course/week/2", abroadUrl }: Props) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLink, setShowLink] = useState(false);

  async function buy(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter the email where you want your access link.");
      return;
    }
    setBusy(true);
    track("course_checkout_started", { amount: price });
    try {
      const res = await fetch("/api/course/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const order = await res.json();
      if (!res.ok || !order.order_id) {
        setError(order.error ?? "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      if (Number(order.amount) !== price * 100) {
        // The page was open while an offer ended. Never charge a price the buyer didn't see.
        setError("The price has changed. Refresh the page to see it.");
        setBusy(false);
        return;
      }
      if (typeof window.Razorpay !== "function") {
        setError("Payment could not load. Please refresh and try again.");
        setBusy(false);
        return;
      }
      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
        amount: order.amount,
        currency: order.currency,
        name: "Product With Rohan",
        description: courseName,
        order_id: order.order_id,
        prefill: { email: email.trim() },
        theme: { color: "#0d9488" },
        handler: async (response: RazorpayPaymentResponse) => {
          try {
            const v = await fetch("/api/course/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const data = await v.json().catch(() => ({}));
            if (!v.ok || !data.ok) {
              setError(
                data.error ??
                  `We couldn't confirm that payment yet. If you were charged, email hello@productwithrohan.online with payment ID ${response.razorpay_payment_id}.`,
              );
              setBusy(false);
              return;
            }
            track("course_payment_succeeded", { amount: price });
            window.location.href = `${next}?welcome=1`;
          } catch {
            setError(
              `We couldn't confirm that payment yet. If you were charged, email hello@productwithrohan.online with payment ID ${response.razorpay_payment_id}.`,
            );
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", (r: RazorpayFailureResponse) => {
        track("course_payment_failed", { amount: price });
        setError(r.error?.description || "Payment failed. Please try again.");
        setBusy(false);
      });
      rzp.open();
    } catch {
      setError("Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <p className="text-3xl font-semibold text-navy dark:text-white">
        {inr(price)}
      </p>
      {offer && (
        <p className="mt-1 text-sm font-medium text-accent">
          Until {offer.lastDay}. Then {inr(offer.usualInr)}.
        </p>
      )}
      <p className="mt-1 text-sm text-slate dark:text-slate-400">
        One-time payment. All six weeks, with tutorials in English and videos in English and हिंदी, plus the Handbook and all four kits.
        Card and UPI.
      </p>
      <form onSubmit={buy} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Your email"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-navy outline-none focus:border-accent dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {busy ? "Opening payment…" : `Buy for ${inr(price)}`}
        </button>
      </form>
      <p className="mt-2 text-xs text-slate dark:text-slate-500">
        Your access link goes to this email, so you can open the course on any device. I&apos;ll also send one email about a week later, to ask how it was.
      </p>
      {abroadUrl && (
        <p className="mt-3 text-sm text-slate dark:text-slate-400">
          Paying from outside India? If your card doesn&apos;t work here, you can get the 30 video lessons{" "}
          <a
            href={abroadUrl}
            target="_blank"
            rel="noopener"
            onClick={() => track("course_abroad_link")}
            className="text-accent hover:underline"
          >
            on Topmate
          </a>{" "}
          in your own currency. The price there is higher, and the builds, feedback and bonuses are only here.
        </p>
      )}
      <p className="mt-2 text-xs text-slate dark:text-slate-500">
        All sales are final: no refunds once you&apos;ve paid, so try{" "}
        <Link href="/course/week/1" className="text-accent hover:underline">
          week 1 free
        </Link>{" "}
        first. See the{" "}
        <Link href="/refund-policy" className="text-accent hover:underline">
          refund policy
        </Link>
        .
      </p>
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}

      <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
        {showLink ? (
          <AccessLink />
        ) : (
          <button type="button" onClick={() => setShowLink(true)} className="text-sm text-accent hover:underline">
            Already bought? Get a sign-in link
          </button>
        )}
      </div>
    </div>
  );
}

function AccessLink() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/course/access-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState("sent");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "sent") {
    return (
      <p className="text-sm text-slate dark:text-slate-400">
        If that email bought the course, a sign-in link is on its way. Check your inbox and spam folder.
      </p>
    );
  }
  return (
    <form onSubmit={send} className="flex flex-col gap-2 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email you bought with"
        aria-label="Email you bought with"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-navy outline-none focus:border-accent dark:border-slate-700 dark:bg-slate-950 dark:text-white"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-navy transition hover:border-accent disabled:opacity-60 dark:border-slate-700 dark:text-white"
      >
        {state === "sending" ? "Sending…" : "Email me a link"}
      </button>
      {state === "error" && <p className="text-sm text-red-600 dark:text-red-400">{message}</p>}
    </form>
  );
}
