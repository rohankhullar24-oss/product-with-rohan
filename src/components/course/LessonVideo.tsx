"use client";

import { useState } from "react";
import type { Lang, Lesson } from "@/lib/course/content";

export default function LessonVideo({ lesson }: { lesson: Lesson }) {
  const [lang, setLang] = useState<Lang>("en");

  if (!lesson.video) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
        This lesson is being animated.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 inline-flex rounded-full border border-slate-200 p-1 text-sm dark:border-slate-700">
        {(["en", "hi"] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`rounded-full px-4 py-1 transition ${
              lang === l ? "bg-accent text-white" : "text-slate hover:text-navy dark:text-slate-400"
            }`}
          >
            {l === "en" ? "English" : "हिंदी"}
          </button>
        ))}
      </div>
      <video
        key={lang}
        controls
        preload="metadata"
        playsInline
        className="aspect-video w-full rounded-xl bg-navy"
        src={lesson.video[lang]}
      >
        Your browser can&apos;t play this video.
      </video>
    </div>
  );
}
