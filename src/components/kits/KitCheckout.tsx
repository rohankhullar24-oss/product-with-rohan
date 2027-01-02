"use client";

import Link from "next/link";
import Script from "next/script";
import { useState } from "react";
import { track } from "@vercel/analytics";
import BuyAbroad from "@/components/BuyAbroad";
import type { RazorpayFailureResponse, RazorpayPaymentResponse } from "@/types/razorpay";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Offer = { usualInr: number; lastDay: string };

type Props = {
  slug: string;
  name: string;
  priceInr: number;
  // A listing that takes payment in other currencies, for buyers whose card Razorpay may refuse.
  abroadUrl?: string;
  // The visitor seems to be outside India, so the other listing comes first.
  abroad?: boolean;
  // A lower price that ends on a date, with the usual price it goes back to.
  offer?: Offer | null;
  // A second choice in the same box: the full set instead of this one product.
  choiceLabel?: string;
  fullSet?: { slug: string; name: string; priceInr: number; offer: Offer | null; label: string; detail: string; abroadUrl: string };
};

export default function KitCheckout(props: Props) {
  const { fullSet, choiceLabel } = props;
  const [takeSet, setTakeSet] = useState(false);
  // What the buyer has picked. The page's own product is picked until they choose the set.
  const { slug, name, priceInr, offer } = takeSet && fullSet ? fullSet : props;
  const abroadUrl = props.abroadUrl && (takeSet && fullSet ? fullSet.abroadUrl : props.abroadUrl);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLinks, setShowLinks] = useState(false);

  async function buy(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter the email where you want your download link.");
      return;
    }
    setBusy(true);
    track("kit_checkout_started", { product: slug, amount: priceInr });
    try {
      const res = await fetch("/api/kits/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, email: email.trim() }),
      });
      const order = await res.json();
      if (res.ok && Number(order.amount) !== priceInr * 100) {
        // The page was open while an offer ended. Never charge a price the buyer didn't see.
        setError(`The price is now ₹${Number(order.amount) / 100}. Refresh the page to see it.`);
        setBusy(false);
        return;
      }
      if (!res.ok || !order.order_id) {
        setError(order.error ?? "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }
      if (typeof window.Razorpay !== "function") {
        setError("Payment could not load. Please refresh and try again.");
        setBusy(false);
        return;
      }
      const failMsg = (id: string) =>
        `We couldn't confirm that payment yet. Your download link will also come by email. If it doesn't arrive, email rohankhullar24@gmail.com with payment ID ${id}.`;
      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
        amount: order.amount,
        currency: order.currency,
        name: "Product With Rohan",
        description: name,
        order_id: order.order_id,
        prefill: { email: email.trim() },
        theme: { color: "#0d9488" },
        handler: async (response: RazorpayPaymentResponse) => {
          try {
            const v = await fetch("/api/kits/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const data = await v.json().catch(() => ({}));
            if (!v.ok || !data.ok || !data.url) {
              setError(data.error ?? failMsg(response.razorpay_payment_id));
              setBusy(false);
              return;
            }
            track("kit_payment_succeeded", { product: slug, amount: priceInr });
            window.location.href = data.url;
          } catch {
            setError(failMsg(response.razorpay_payment_id));
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", (r: RazorpayFailureResponse) => {
        track("kit_payment_failed", { product: slug, amount: priceInr });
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
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      {fullSet && (
        <fieldset className="mb-6 grid gap-3" disabled={busy}>
          <legend className="mb-2 text-sm font-semibold text-navy dark:text-white">Choose what you want</legend>
          {[
            { set: false, label: choiceLabel ?? props.name, price: props.priceInr, detail: "" },
            { set: true, label: fullSet.label, price: fullSet.priceInr, detail: fullSet.detail },
          ].map((c) => (
            <label
              key={String(c.set)}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 ${
                takeSet === c.set ? "border-accent bg-accent-light/40 dark:bg-slate-800" : "border-slate-200 dark:border-slate-700"
              }`}
            >
              <input
                type="radio"
                name={`choice-${props.slug}`}
                checked={takeSet === c.set}
                onChange={() => {
                  setTakeSet(c.set);
                  setError(null);
                  if (c.set) track("full_set_picked", { from: props.slug });
                }}
                className="mt-1 accent-teal-600"
              />
              <span className="flex-1">
                <span className="block text-sm font-semibold text-navy dark:text-white">{c.label}</span>
                {c.detail && <span className="mt-1 block text-xs text-slate dark:text-slate-400">{c.detail}</span>}
              </span>
              <span className="text-sm font-semibold text-navy dark:text-white">₹{c.price}</span>
            </label>
          ))}
        </fieldset>
      )}
      {props.abroad && abroadUrl && <BuyAbroad url={abroadUrl} product={slug} />}
      <p className="text-3xl font-semibold text-navy dark:text-white">₹{priceInr}</p>
      {offer && (
        <p className="mt-1 text-sm font-medium text-accent">
          Until {offer.lastDay}. The usual price is ₹{offer.usualInr}.
        </p>
      )}
      <p className="mt-1 text-sm text-slate dark:text-slate-400">One-time payment. Instant download. Card and UPI.</p>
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
          {busy ? "Opening payment…" : `Buy for ₹${priceInr}`}
        </button>
      </form>
      <p className="mt-2 text-xs text-slate dark:text-slate-500">
        Your download link also goes to this email, so you can get the files again on any device. I&apos;ll also send one email about a week later, to ask how it was.
      </p>
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
      {abroadUrl && !props.abroad && (
        <p className="mt-3 text-sm text-slate dark:text-slate-400">
          Paying from outside India? If your card doesn&apos;t work here,{" "}
          <a
            href={abroadUrl}
            target="_blank"
            rel="noopener"
            onClick={() => track("kit_abroad_link", { product: slug })}
            className="text-accent hover:underline"
          >
            buy it on Topmate
          </a>{" "}
          in your own currency. The price there is higher.
        </p>
      )}
      <p className="mt-3 text-xs text-slate dark:text-slate-500">
        All sales are final once the files are delivered. See the{" "}
        <Link href="/refund-policy" className="text-accent hover:underline">
          refund policy
        </Link>
        .
      </p>
      <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
        {showLinks ? (
          <LostLink />
        ) : (
          <button type="button" onClick={() => setShowLinks(true)} className="text-sm text-accent hover:underline">
            Already bought? Get your download link again
          </button>
        )}
      </div>
    </div>
  );
}

function LostLink() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  async function send(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/kits/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    }).catch(() => null);
    setState(res?.ok ? "sent" : "error");
  }
  if (state === "sent") {
    return (
      <p className="text-sm text-slate dark:text-slate-400">
        If that email bought a download here, the link is on its way. Check spam too.
      </p>
    );
  }
  return (
    <form onSubmit={send} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="The email you paid with"
        aria-label="The email you paid with"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-navy outline-none focus:border-accent dark:border-slate-700 dark:bg-slate-950 dark:text-white"
      />
      <button
        type="submit"
        disabled={state === "busy"}
        className="rounded-lg border border-accent px-4 py-2 text-sm font-semibold text-accent disabled:opacity-60"
      >
        Email my link
      </button>
      {state === "error" && <p className="text-sm text-red-600">Something went wrong. Try again.</p>}
    </form>
  );
}
