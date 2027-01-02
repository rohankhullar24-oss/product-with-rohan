"use client";

import { useState } from "react";
import { skillGroups, skillSearchHint } from "./content";

/** The skills with their search box, as on the normal page. */
export default function SkillList() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const groups = skillGroups
    .map((g) => ({ ...g, skills: g.skills.filter((s) => s.toLowerCase().includes(q)) }))
    .filter((g) => g.skills.length);
  const found = groups.reduce((n, g) => n + g.skills.length, 0);

  return (
    <>
      <div className="hp-search">
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={skillSearchHint} aria-label="Search skills" />
        {query && <button type="button" onClick={() => setQuery("")}>Clear search</button>}
      </div>
      <p className="hp-found" aria-live="polite">
        {q && (found ? `Found ${found} skill${found === 1 ? "" : "s"} matching "${query}"` : `No skills match "${query}".`)}
      </p>
      <dl>
        {groups.map((g) => (
          <div key={g.title}>
            <dt>{g.title}</dt>
            <dd>
              {g.skills.map((s) => <button key={s} type="button" onClick={() => setQuery(s)}>{s}</button>)}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
