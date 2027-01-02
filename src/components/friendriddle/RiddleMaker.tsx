"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import {
  FRIEND_RIDDLE_PRICE_INR,
  MAX_FROM,
  MAX_MESSAGE,
  MAX_NAME,
  OCCASIONS,
  type Occasion,
  type Pass,
  cleanName,
  cluesFor,
  encodeRiddle,
  hiddenName,
} from "@/lib/friend-riddle";
import type { RazorpayFailureResponse, RazorpayPaymentResponse } from "@/types/razorpay";

const PASS_KEY = "friend-riddle-pass";
const input = "mt-1.5 w-full rounded-xl border-2 border-[#E7DCC5] bg-white px-4 py-3 text-lg text-[#1F2340] outline-none focus:border-[#C2410C]";

function savedPass(): Pass | null {
  try {
    return JSON.parse(localStorage.getItem(PASS_KEY) ?? "null") as Pass | null;
  } catch {
    return null;
  }
}

export default function RiddleMaker() {
  const [raw, setRaw] = useState("");
  const [occasion, setOccasion] = useState<Occasion>("birthday");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [pass, setPass] = useState<Pass | null>(null);
  const [made, setMade] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- the pass is only in this browser
  useEffect(() => setPass(savedPass()), []);

  const name = cleanName(raw);

  function link(withPass: Pass | null): string {
    const code = encodeRiddle({
      n: name!,
      o: occasion,
      f: from.trim() || undefined,
      ...(withPass ? { m: message.trim() || undefined, p: withPass } : {}),
    });
    return `${window.location.origin}/friend-riddle/for#${code}`;
  }

  function make() {
    setError(null);
    setCopied(false);
    if (!name) {
      setError(`Type a first name in English letters, 2 to ${MAX_NAME} long.`);
      return;
    }
    setMade(link(pass));
    // Counts that one was made. The name isn't sent.
    track("friend_riddle_made", { occasion, paid: !!pass });
  }

  async function copy() {
    if (!made) return;
    await navigator.clipboard.writeText(made).then(
      () => setCopied(true),
      () => setError("Your browser didn't allow copying. Press and hold the link below."),
    );
  }

  async function unlock() {
    setError(null);
    setBusy(true);
    const stop = (m: string) => {
      setError(m);
      setBusy(false);
    };
    track("friend_riddle_checkout");
    const res = await fetch("/api/friend-riddle/order", { method: "POST" }).catch(() => null);
    const order = (await res?.json().catch(() => null)) as { order_id?: string; amount: number; currency: string; error?: string } | null;
    if (!order?.order_id) return stop(order?.error ?? "Could not start payment. Please try again.");
    if (typeof window.Razorpay !== "function") return stop("Payment could not load. Please refresh and try again.");
    const rzp = new window.Razorpay({
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
      amount: order.amount,
      currency: order.currency,
      name: "Mind Fables",
      description: "The story version, for any friend",
      order_id: order.order_id,
      theme: { color: "#C2410C" },
      handler: async (r: RazorpayPaymentResponse) => {
        const v = await fetch("/api/friend-riddle/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(r),
        }).catch(() => null);
        const d = (await v?.json().catch(() => null)) as { pass?: Pass } | null;
        if (!d?.pass) {
          return stop(`I couldn't confirm that payment yet. Please don't pay again. Email rohankhullar24@gmail.com with payment ID ${r.razorpay_payment_id}.`);
        }
        localStorage.setItem(PASS_KEY, JSON.stringify(d.pass));
        track("friend_riddle_paid", { amount: FRIEND_RIDDLE_PRICE_INR });
        setPass(d.pass);
        setMade(null);
        setBusy(false);
      },
      modal: { ondismiss: () => setBusy(false) },
    });
    rzp.on("payment.failed", (r: RazorpayFailureResponse) => stop(r.error?.description || "Payment failed. Please try again."));
    rzp.open();
  }

  const reset = () => setMade(null);

  return (
    <div className="mt-8">
      <label className="block font-semibold">
        Your friend&apos;s first name
        <input
          className={input}
          value={raw}
          maxLength={40}
          autoComplete="off"
          placeholder="Meera"
          onChange={(e) => {
            setRaw(e.target.value);
            reset();
          }}
        />
      </label>

      <fieldset className="mt-5">
        <legend className="font-semibold">What&apos;s it for?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(Object.keys(OCCASIONS) as Occasion[]).map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={occasion === o}
              onClick={() => {
                setOccasion(o);
                reset();
              }}
              className={`min-h-11 rounded-full border-2 px-4 font-medium ${
                occasion === o ? "border-[#1F2340] bg-[#1F2340] text-white" : "border-[#E7DCC5] bg-white"
              }`}
            >
              {OCCASIONS[o].label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block font-semibold">
        Your name <span className="font-normal text-[#6B6F8D]">{pass ? "(the last riddle spells it)" : "(optional)"}</span>
        <input
          className={input}
          value={from}
          maxLength={MAX_FROM}
          autoComplete="off"
          onChange={(e) => {
            setFrom(e.target.value);
            reset();
          }}
        />
      </label>

      {pass && (
        <label className="mt-5 block font-semibold">
          Your message at the end <span className="font-normal text-[#6B6F8D]">(optional)</span>
          <textarea
            className={input}
            rows={3}
            value={message}
            maxLength={MAX_MESSAGE}
            onChange={(e) => {
              setMessage(e.target.value);
              reset();
            }}
          />
        </label>
      )}

      {!made && (
        <button type="button" onClick={make} className="mt-6 min-h-12 w-full rounded-xl bg-[#C2410C] px-6 text-lg font-bold text-white">
          {pass ? "Make the story" : "Make the riddle"}
        </button>
      )}
      {error && (
        <p role="alert" className="mt-3 font-medium text-[#B42318]">
          {error}
        </p>
      )}

      {made && name && (
        <section aria-label="Your riddle" className="mt-6 rounded-2xl border-2 border-[#1F2340] bg-white p-5">
          <p className="font-semibold">{pass ? "Your story is ready. It ends with this riddle:" : "Here's your riddle:"}</p>
          <ol className="mt-3 space-y-1">
            {cluesFor(hiddenName({ n: name, o: occasion, f: from }, !!pass)).map((c, i) => (
              <li key={i}>
                In <b>{c.yes}</b>, but not in <b>{c.no}</b>
              </li>
            ))}
          </ol>
          {/* Buttons, not links: a link's address holds the name, and visitor counters read addresses. */}
          <button
            type="button"
            onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${pass ? "I need a detective. Can you work this out?" : "I hid a name in this riddle. Can you find it?"} ${made}`)}`, "_blank", "noopener,noreferrer")}
            className="mt-5 min-h-12 w-full rounded-xl bg-[#128C4B] px-6 text-lg font-bold text-white"
          >
            Send on WhatsApp
          </button>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" onClick={copy} className="min-h-12 rounded-xl border-2 border-[#1F2340] font-semibold">
              {copied ? "Copied" : "Copy the link"}
            </button>
            <button type="button" onClick={() => window.location.assign(made)} className="min-h-12 rounded-xl border-2 border-[#1F2340] font-semibold">
              Try it first
            </button>
          </div>
        </section>
      )}

      {pass ? (
        <p className="mt-8 rounded-2xl bg-[#FFE9C7] p-4 font-medium">The story version is open on this phone, for as many friends as you like.</p>
      ) : (
        <section className="mt-10 rounded-2xl bg-[#FFE9C7] p-5">
          <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
          <h2 className="text-xl font-bold">Make it a whole story, for ₹{FRIEND_RIDDLE_PRICE_INR}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Your friend is the detective in it, with three puzzles to solve.</li>
            <li>The last riddle spells your name, so they find out who sent it.</li>
            <li>Your own message at the end, and a picture to keep.</li>
            <li>No Mind Fables line on it.</li>
            <li>Pay once, and use it for every friend.</li>
          </ul>
          <button
            type="button"
            onClick={unlock}
            disabled={busy}
            className="mt-4 min-h-12 w-full rounded-xl bg-[#1F2340] px-6 text-lg font-bold text-white disabled:opacity-60"
          >
            {busy ? "Opening payment…" : `Unlock for ₹${FRIEND_RIDDLE_PRICE_INR}`}
          </button>
          <p className="mt-3 text-sm text-[#4A4F70]">
            One payment by UPI or card, through Razorpay, to Rohan Khullar. It opens on this browser. All sales are final.{" "}
            <a href="/refund-policy" className="underline">
              Refund policy
            </a>
          </p>
        </section>
      )}

      <p className="mt-8 text-sm text-[#4A4F70]">
        The names and message stay inside the link you send. I don&apos;t save them, and I can&apos;t see them. Anyone with the link
        can read them.
      </p>
    </div>
  );
}
