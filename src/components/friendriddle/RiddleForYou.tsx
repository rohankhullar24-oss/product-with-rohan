"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { OCCASIONS, type Riddle, type Step, cluesFor, decodeRiddle, hiddenName, storyFor } from "@/lib/friend-riddle";

const KEY = "friend-riddle";
const btn = "flex min-h-12 w-full items-center justify-center rounded-xl px-6 text-lg font-bold";

/** The picture to keep. Drawn on the phone, so nothing is sent anywhere. */
function drawCard(r: Riddle): string {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1350;
  const g = c.getContext("2d")!;
  const font = (px: number, w = 700) => `${w} ${px}px ${getComputedStyle(document.body).fontFamily}`;
  g.fillStyle = "#FFF8EC";
  g.fillRect(0, 0, 1080, 1350);
  g.strokeStyle = "#1F2340";
  g.lineWidth = 10;
  g.strokeRect(50, 50, 980, 1250);
  g.textAlign = "center";
  g.fillStyle = "#4A4F70";
  g.font = font(44, 500);
  g.fillText("The detective was", 540, 250);
  const n = r.n.toUpperCase();
  const gap = 14;
  const size = Math.min(170, Math.floor((900 - gap * (n.length - 1)) / n.length));
  const x0 = (1080 - (size * n.length + gap * (n.length - 1))) / 2;
  [...n].forEach((ch, i) => {
    const x = x0 + i * (size + gap);
    g.fillStyle = "#1F2340";
    g.beginPath();
    g.roundRect(x, 340, size, size * 1.2, 18);
    g.fill();
    g.fillStyle = "#FFD166";
    g.font = font(size * 0.68);
    g.fillText(ch, x + size / 2, 340 + size * 0.84);
  });
  g.fillStyle = "#C2410C";
  g.font = font(78);
  g.fillText(OCCASIONS[r.o].title, 540, 720);
  g.fillStyle = "#1F2340";
  g.font = font(46, 500);
  let y = 830;
  let line = "";
  const put = () => {
    if (line) g.fillText(line.trim(), 540, y);
    y += 66;
    line = "";
  };
  for (const w of (r.m ?? OCCASIONS[r.o].line).split(/\s+/)) {
    if (line && g.measureText(line + w).width > 840) put();
    line += `${w} `;
  }
  put();
  if (r.f) {
    g.fillStyle = "#4A4F70";
    g.fillText(`From ${r.f}`, 540, 1210);
  }
  return c.toDataURL("image/png");
}

function StoryStep({ step, onNext }: { step: Step; onNext: () => void }) {
  const [tried, setTried] = useState<number[]>([]);
  const right = tried.includes(step.answer);
  return (
    <div>
      <p className="text-lg leading-relaxed">{step.story}</p>
      <p className="mt-4 text-lg font-bold">{step.question}</p>
      <div className="mt-3 space-y-2">
        {step.options.map((o, i) => (
          <button
            key={o}
            type="button"
            disabled={right || tried.includes(i)}
            onClick={() => setTried([...tried, i])}
            className={`min-h-12 w-full rounded-xl border-2 px-4 text-left text-lg font-medium ${
              right && i === step.answer
                ? "border-[#128C4B] bg-[#DDF5E6]"
                : tried.includes(i)
                  ? "border-[#E7DCC5] bg-[#F3EBDB] text-[#6B6F8D] line-through"
                  : "border-[#E7DCC5] bg-white"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {!right && tried.length > 0 && <p className="mt-3">Not that one. Try again.</p>}
        {right && <p className="mt-3">{step.why}</p>}
      </div>
      {right && (
        <button type="button" onClick={onNext} className={`${btn} mt-4 bg-[#1F2340] text-white`}>
          Go on
        </button>
      )}
    </div>
  );
}

export default function RiddleForYou() {
  const [riddle, setRiddle] = useState<Riddle | null | undefined>(undefined);
  const [paid, setPaid] = useState(false);
  const [step, setStep] = useState(0);
  const [letters, setLetters] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const [card, setCard] = useState<string | null>(null);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let live = true;
    (async () => {
      let code = window.location.hash.slice(1);
      try {
        code = code || sessionStorage.getItem(KEY) || "";
      } catch {}
      const r = code ? decodeRiddle(code) : null;
      let ok = false;
      if (r?.p) {
        const res = await fetch("/api/friend-riddle/pass", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(r.p),
        }).catch(() => null);
        ok = !!((await res?.json().catch(() => null)) as { ok?: boolean } | null)?.ok;
      }
      if (!live) return;
      setPaid(ok);
      setLetters(r ? Array(hiddenName(r, ok).length).fill("") : []);
      setRiddle(r);
      if (r) track("friend_riddle_opened", { paid: ok });
    })();
    return () => {
      live = false;
    };
  }, []);

  if (riddle === undefined) return <p className="text-lg">One moment…</p>;
  if (riddle === null) {
    return (
      <>
        <h1 className="text-3xl font-bold">This link is missing its riddle.</h1>
        <p className="mt-3 text-lg">It may have been cut short. Ask your friend to send it again, or make one yourself.</p>
        <a href="/friend-riddle" className={`${btn} mt-6 bg-[#C2410C] text-white`}>
          Make a riddle
        </a>
      </>
    );
  }

  const hidden = hiddenName(riddle, paid);
  const sender = hidden !== riddle.n;
  const clues = cluesFor(hidden);
  const answer = hidden.toUpperCase();
  const solved = shown || letters.join("") === answer;
  const story = paid ? storyFor(riddle) : null;
  const inStory = !!story && step <= story.steps.length;
  const occasion = OCCASIONS[riddle.o];

  function type(i: number, v: string) {
    const ch = v.replace(/[^A-Za-z]/g, "").slice(-1).toUpperCase();
    const next = letters.map((l, j) => (j === i ? ch : l));
    setLetters(next);
    if (ch) boxes.current[i + 1]?.focus();
    if (next.join("") === answer) track("friend_riddle_solved", { paid });
  }

  if (solved) {
    return (
      <div className="text-center">
        <p className="text-lg text-[#4A4F70]">{sender ? "It was" : "The answer is"}</p>
        <p className="mt-3 flex flex-wrap justify-center gap-1.5" aria-label={hidden}>
          {[...answer].map((c, i) => (
            <span key={i} aria-hidden="true" className="flex h-14 w-11 items-center justify-center rounded-lg bg-[#1F2340] text-3xl font-bold text-[#FFD166]">
              {c}
            </span>
          ))}
        </p>
        <h1 className="mt-6 text-3xl font-bold text-[#C2410C]">
          {riddle.o === "because" ? `It's you, ${riddle.n}.` : `${occasion.title}, ${riddle.n}.`}
        </h1>
        <p className="mt-2 text-lg">{sender ? `${hidden} made all of this for you.` : occasion.line}</p>
        {paid && riddle.m && <p className="mx-auto mt-5 whitespace-pre-line rounded-2xl bg-white p-5 text-lg">{riddle.m}</p>}
        {riddle.f && !sender && <p className="mt-4 text-lg text-[#4A4F70]">From {riddle.f}</p>}

        {paid ? (
          <div className="mt-8">
            {card ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- drawn on this phone */}
                <img src={card} alt={`A card for ${riddle.n}`} className="mx-auto w-full rounded-xl" />
                <a href={card} download="riddle-card.png" className={`${btn} mt-4 bg-[#1F2340] text-white`}>
                  Save the picture
                </a>
              </>
            ) : (
              <button type="button" onClick={() => setCard(drawCard(riddle))} className={`${btn} bg-[#1F2340] text-white`}>
                Get a picture to keep
              </button>
            )}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl bg-[#FFE9C7] p-5">
            <p className="text-lg font-bold">Whose name would you hide?</p>
            <a href="/friend-riddle" className={`${btn} mt-3 bg-[#C2410C] text-white`}>
              Make one for a friend
            </a>
            <p className="mt-4">
              From Mind Fables, which posts two riddles a day on{" "}
              <a href="https://www.instagram.com/mindfables.in/" className="font-semibold underline">
                Instagram
              </a>
              . There&apos;s also a{" "}
              <a href="https://topmate.io/rohan_khullar/2498186" className="font-semibold underline">
                book of 100
              </a>
              .
            </p>
          </div>
        )}
      </div>
    );
  }

  if (inStory && story) {
    return (
      <>
        <p className="text-sm font-bold text-[#C2410C]">{riddle.f && !sender ? `A story from ${riddle.f}` : "Somebody made you a story"}</p>
        <h1 className="mt-1 text-3xl font-bold leading-tight">{story.title}</h1>
        <div className="mt-6">
          {step === 0 ? (
            <>
              <p className="text-lg leading-relaxed">{story.intro}</p>
              <button type="button" onClick={() => setStep(1)} className={`${btn} mt-6 bg-[#1F2340] text-white`}>
                Start
              </button>
            </>
          ) : (
            <StoryStep key={step} step={story.steps[step - 1]} onNext={() => setStep(step + 1)} />
          )}
        </div>
        {step > 0 && <p className="mt-6 text-sm text-[#4A4F70]">Puzzle {step} of 3</p>}
      </>
    );
  }

  return (
    <>
      <p className="text-sm font-bold text-[#C2410C]">{story ? "The last riddle" : riddle.f ? `From ${riddle.f}` : "Somebody made this for you"}</p>
      {story && <p className="mt-2 text-lg leading-relaxed">{story.end}</p>}
      <h1 className="mt-2 text-3xl font-bold leading-tight">Find the {answer.length} letters. What do they spell?</h1>
      <ol className="mt-6 space-y-3">
        {clues.map((c, i) => (
          <li key={i} className="flex items-center justify-between gap-4 rounded-xl bg-white px-4 py-2.5">
            <span className="text-lg">
              I&apos;m in <b>{c.yes}</b>, but not in <b>{c.no}</b>
            </span>
            <input
              ref={(el) => {
                boxes.current[i] = el;
              }}
              value={letters[i]}
              onChange={(e) => type(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !letters[i]) boxes.current[i - 1]?.focus();
              }}
              aria-label={`Letter ${i + 1}`}
              autoComplete="off"
              autoCapitalize="characters"
              className={`h-12 w-12 shrink-0 rounded-lg border-2 text-center text-2xl font-bold outline-none focus:border-[#C2410C] ${
                letters[i] === c.letter ? "border-[#128C4B] bg-[#DDF5E6]" : "border-[#E7DCC5] bg-[#FFF8EC]"
              }`}
            />
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-4 text-[#4A4F70]">
        {letters.every(Boolean) ? "One of those isn't right. The green ones are." : "One letter in each line."}
      </p>
      <button type="button" onClick={() => setShown(true)} className="mt-4 min-h-11 font-semibold text-[#4A4F70] underline">
        Show me the answer
      </button>
    </>
  );
}
