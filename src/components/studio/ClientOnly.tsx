"use client";

import { useSyncExternalStore } from "react";
import type { ReactNode } from "react";

const subscribe = () => () => {};

/**
 * The studio apps are canvas/DOM tools with nothing useful to server-render,
 * and several measure text with the DOM while rendering, so they mount on the
 * client only.
 */
export default function ClientOnly({ children, title }: { children: ReactNode; title?: string }) {
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  if (!isClient) {
    // `title` gives the server HTML the page's H1; the app renders its own once mounted.
    return (
      <div className="flex h-[70vh] flex-col items-center justify-center gap-2 text-sm text-slate-500">
        {title && <h1 className="text-2xl font-bold text-white">{title}</h1>}
        Loading editor…
      </div>
    );
  }
  return children;
}
