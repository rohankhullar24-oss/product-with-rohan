"use client";

import { useEffect } from "react";

/** Starts the marbles once the page is readable. The page is complete without them. */
export default function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hp");
    if (!root) return;
    let stop: (() => void) | undefined;
    let gone = false;
    const go = () =>
      import("./engine").then((m) => {
        if (!gone) stop = m.start(root, "/home/marbles.webp");
      });
    const t = window.setTimeout(go, 60);

    // The phone menu closes after a tap on one of its links, or outside it.
    const menu = root.querySelector<HTMLDetailsElement>(".hp-menu");
    const close = (e: Event) => {
      if (!menu?.open) return;
      const el = e.target as Element;
      if (!menu.contains(el) || el.closest("a")) menu.open = false;
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      gone = true;
      clearTimeout(t);
      stop?.();
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  return null;
}
