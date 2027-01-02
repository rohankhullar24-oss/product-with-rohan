"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";

const SECTIONS = ["projects", "experience", "skills", "contact"];

/** The section being read, so the other version opens at the same place. */
function place() {
  if (window.scrollY < window.innerHeight * 0.3) return "";
  let now = "";
  for (const id of SECTIONS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) now = `#${id}`;
  }
  return now;
}

/**
 * Turns the marble version of the home page on and off, like a dark mode
 * switch. The choice is kept in a cookie so the server sends the right page
 * straight away (next.config.ts) and the other one is never shown first.
 */
export default function MarbleSwitch({ on, className = "" }: { on: boolean; className?: string }) {
  const [checked, setChecked] = useState(on);

  const flip = () => {
    if (checked !== on) return; // already on its way
    const next = !on;
    setChecked(next);
    const secure = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `home=${next ? "marbles" : ""}; path=/; max-age=${next ? 31536000 : 0}; samesite=lax${secure}`;
    track("home_look", { look: next ? "marbles" : "normal" });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      const to = `/${place()}`;
      // Same address, different page: step aside first so the browser loads it again.
      if (window.location.pathname === "/") History.prototype.replaceState.call(window.history, null, "", "/?look");
      window.location.replace(to);
    }, still ? 60 : 340);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label="Marbles: the playful version of this page"
      title={on ? "Back to the normal page" : "See this page with marbles"}
      onClick={flip}
      className={`-my-2.5 inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      <span className="max-[345px]:hidden">Marbles</span>
      <span
        aria-hidden="true"
        className="relative block h-[26px] w-[46px] rounded-full transition-colors duration-300 motion-reduce:transition-none"
        style={{ background: checked ? "#0f766e" : "#64748b", boxShadow: "inset 0 2px 4px rgba(0,0,0,.35)" }}
      >
        <span
          className="absolute left-[3px] top-[3px] block h-5 w-5 rounded-full transition-transform duration-300 motion-reduce:transition-none"
          style={{
            transform: checked ? "translateX(20px) rotate(360deg)" : "none",
            background:
              "radial-gradient(circle at 32% 28%, #fff 0 9%, rgba(255,255,255,0) 26%), radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 58%, rgba(12,46,52,.45) 72%), conic-gradient(from 20deg, #ff7a1a, #ffd23f 16%, #eaf6ff 22% 34%, #2f7bff 42%, #7fb2ff 54%, #eaf6ff 60% 72%, #ff7a1a 82%)",
          }}
        />
      </span>
    </button>
  );
}
