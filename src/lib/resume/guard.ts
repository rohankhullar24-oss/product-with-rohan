import type { TailoredResume } from "./tailor";

/** A line that may claim something the original resume doesn't say. */
export type LineToCheck = { line: string; terms: string[] };

const STOP_WORDS = new Set(
  "about above across after again against also among been before being below between both could does doing down during each every from further have having here into itself just more most much must only other over same should some such than that their them then there these they this those through under until very were what when where which while will with within would your role work working team teams years year experience product products manager managers company business drive driving deliver delivering improve improving process processing scale scaling ship shipping shipped build building built launch launching own owning owned".split(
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

/**
 * The prompt tells the model not to add anything, but it still copies skills
 * out of the job description. This drops skills whose words aren't in the
 * original resume, and lists the lines that use a number the original doesn't
 * have, or a word that came from the job description and not from the resume.
 */
export function guardResume(
  resume: TailoredResume,
  source: string,
  jobDescription = ""
): { resume: TailoredResume; removedSkills: string[]; linesToCheck: LineToCheck[] } {
  const sourceStems = stems(source);
  const sourceNumbers = new Set(numbers(source));
  const jobStems = stems(jobDescription);

  const isSupported = (skill: string) =>
    words(skill).every((w) => w === "and" || w === "or" || sourceStems.has(stem(w)));
  const skills = (resume.skills ?? []).filter(isSupported);
  const removedSkills = (resume.skills ?? []).filter((s) => !isSupported(s));

  const lines = [
    resume.summary,
    ...resume.experience.flatMap((e) => e.bullets),
    ...(resume.projects ?? []).flatMap((p) => p.bullets),
  ];
  const linesToCheck = lines.flatMap((line) => {
    const borrowed = words(line).filter(
      (w) => w.length > 3 && !STOP_WORDS.has(w) && !sourceStems.has(stem(w)) && jobStems.has(stem(w))
    );
    const newNumbers = numbers(line).filter((n) => !sourceNumbers.has(n));
    const terms = [...new Set([...newNumbers, ...borrowed])];
    return terms.length > 0 ? [{ line, terms }] : [];
  });

  return { resume: { ...resume, skills }, removedSkills, linesToCheck };
}
