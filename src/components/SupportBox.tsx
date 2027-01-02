"use client";

import Script from "next/script";
import { useState } from "react";
import { track } from "@vercel/analytics";
import { SUPPORT_AMOUNTS_INR, isSupportAmount } from "@/lib/support";
import type { RazorpayFailureResponse, RazorpayPaymentResponse } from "@/types/razorpay";

const CONTACT = "rohankhullar24@gmail.com";

export default function SupportBox() {
  const [amount, setAmount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paid, setPaid] = useState<{ id: string; inr: number } | null>(null);

  async function pay() {
    setError(null);
    if (!isSupportAmount(amount)) {
      setError("Choose an amount first.");
      return;
    }
    const inr = amount;
    setBusy(true);
    track("support_started", { app: "sms-sorter", amount: inr });
    try {
      const res = await fetch("/api/support/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountInr: inr }),
      });
      const order = await res.json();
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
      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
        amount: order.amount,
        currency: order.currency,
        name: "Product With Rohan",
        description: "Support SMS Sorter (optional)",
        order_id: order.order_id,
        theme: { color: "#0d9488" },
        handler: async (r: RazorpayPaymentResponse) => {
          const v = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          }).catch(() => null);
          setBusy(false);
          if (v?.ok) {
            track("support_paid", { app: "sms-sorter", amount: inr });
            setPaid({ id: r.razorpay_payment_id, inr });
          } else {
            setError(
              `I couldn't confirm that payment yet. Please don't pay again. Email ${CONTACT} with payment ID ${r.razorpay_payment_id}.`,
            );
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.on("payment.failed", (r: RazorpayFailureResponse) => {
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
    <aside className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900">
      <h2 className="font-semibold text-navy dark:text-white">Support SMS Sorter</h2>
      {paid ? (
        <p role="status" className="mt-2 text-sm text-slate dark:text-slate-400">
          Thank you. Your ₹{paid.inr} came through. Payment ID: {paid.id}
        </p>
      ) : (
        <>
          <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
          <p className="mt-2 text-sm text-slate dark:text-slate-400">
            SMS Sorter is free and stays free. If it&apos;s useful to you, you can chip in. It&apos;s optional, and
            it doesn&apos;t unlock anything.
          </p>
          <div role="group" aria-label="Amount" className="mt-4 flex flex-wrap gap-2">
            {SUPPORT_AMOUNTS_INR.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={amount === a}
                disabled={busy}
                onClick={() => {
                  setAmount(a);
                  setError(null);
                }}
                className={`min-h-11 rounded-lg border px-5 text-sm font-semibold ${
                  amount === a
                    ? "border-accent bg-accent-light text-navy"
                    : "border-slate-300 text-navy dark:border-slate-600 dark:text-white"
                }`}
              >
                ₹{a}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={pay}
            disabled={busy}
            className="mt-4 min-h-11 rounded-lg border border-accent px-5 text-sm font-semibold text-accent disabled:opacity-60"
          >
            {busy ? "Opening payment…" : amount ? `Support with ₹${amount}` : "Support this app"}
          </button>
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
          <p className="mt-4 text-xs text-slate dark:text-slate-500">
            One payment, by UPI or card, through Razorpay. It goes to me, Rohan Khullar, and isn&apos;t a charity
            donation. Charged twice? Email {CONTACT} within 7 days with the payment ID.
          </p>
        </>
      )}
    </aside>
  );
}
