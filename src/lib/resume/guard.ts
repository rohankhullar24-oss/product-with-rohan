import type { TailoredResume } from "./tailor";

/** A line that may claim something the original resume doesn't say. */
export type LineToCheck = { line: string; terms: string[] };

const STOP_WORDS = new Set(
  "about above across after again against also among been before being below between both could does doing down during each every from further have having here into itself just more most much must only other over same should some such than that their them then there these they this those through under until very were what when where which while will with within would your role work working team teams years year experience product products manager managers company business drive driving deliver delivering improve improving process processing scale scaling ship shipping shipped build building built launch launching own owning owned include including management".split(
    " "
  )
);

/** Lowercase words, with line-break hyphens and punctuation removed. */
function words(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9+#]+/g) ?? [];
}

/** Rough stem, so "optimizing" and "optimise" or "partner" and "partners" match. */
function stem(word: string): string {
  return word
    .replace(/is(e|es|ed|ing|ation)$/, "iz$1")
    .replace(/(ations?|ings?|ies|es|ed|ly|s|e|y)$/, "");
}

function stems(text: string): Set<string> {
  return new Set(words(text).map(stem));
}

function numbers(text: string): string[] {
  return (text.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, ""));
}

export type Guard = {
  /** Words or numbers in the text that the original resume doesn't support. */
  unsupported: (text: string) => string[];
  isSkillSupported: (skill: string) => boolean;
};

/**
 * The prompt tells the model not to add anything, but it still copies skills
 * and phrases out of the job description. This looks for numbers the original
 * resume doesn't have, and for words that came from the job description and
 * not from the resume.
 */
export function createGuard(source: string, jobDescription = ""): Guard {
  const sourceStems = stems(source);
  const sourceNumbers = new Set(numbers(source));
  const jobStems = stems(jobDescription);

  return {
    unsupported(text) {
      const borrowed = words(text).filter(
        (w) =>
          w.length > 3 && !STOP_WORDS.has(w) && !sourceStems.has(stem(w)) && jobStems.has(stem(w))
      );
      const newNumbers = numbers(text).filter((n) => !sourceNumbers.has(n));
      return [...new Set([...newNumbers, ...borrowed])];
    },
    isSkillSupported: (skill) =>
      words(skill).every((w) => w === "and" || w === "or" || sourceStems.has(stem(w))),
  };
}

/** Every line of free text the model wrote. */
export function textLines(resume: TailoredResume): string[] {
  return [
    resume.summary,
    ...resume.experience.flatMap((e) => e.bullets),
    ...(resume.projects ?? []).flatMap((p) => p.bullets),
  ];
}

/** Swaps lines for their corrected versions; lines not in the map stay as they are. */
export function replaceLines(resume: TailoredResume, fixes: Map<string, string>): TailoredResume {
  const fix = (line: string) => fixes.get(line) ?? line;
  return {
    ...resume,
    summary: fix(resume.summary),
    experience: resume.experience.map((e) => ({ ...e, bullets: e.bullets.map(fix) })),
    projects: resume.projects?.map((p) => ({ ...p, bullets: p.bullets.map(fix) })),
  };
}

/**
 * Last step, after the model has had a chance to correct its own lines: drops
 * unsupported skills and summary sentences, and lists any bullet that still
 * needs a person to check it.
 */
export function finalizeResume(
  resume: TailoredResume,
  guard: Guard
): { resume: TailoredResume; removedSkills: string[]; linesToCheck: LineToCheck[] } {
  const allSkills = resume.skills ?? [];
  const summary = resume.summary
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .filter((sentence) => guard.unsupported(sentence).length === 0)
    .join(" ");
  const checked = { ...resume, summary, skills: allSkills.filter(guard.isSkillSupported) };
  return {
    resume: checked,
    removedSkills: allSkills.filter((s) => !guard.isSkillSupported(s)),
    linesToCheck: textLines(checked).flatMap((line) => {
      const terms = guard.unsupported(line);
      return terms.length > 0 ? [{ line, terms }] : [];
    }),
  };
}
