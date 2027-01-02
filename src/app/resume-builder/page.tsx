"use client";

import { useState } from "react";
import Link from "next/link";
import type { TailoredResume } from "@/lib/resume/tailor";
import type { LineToCheck } from "@/lib/resume/guard";
import RateTool from "@/components/reviews/RateTool";

const ROLE_OPTIONS = [
  "Associate Product Manager",
  "Product Manager",
  "Senior Product Manager",
  "Group Product Manager",
  "Director of Product",
  "VP of Product",
];

type Status = { kind: "working" | "success" | "error"; text: string };

type ApiResult = {
  resume: TailoredResume;
  removedSkills: string[];
  linesToCheck: LineToCheck[];
  pdf: string;
};

type Result = ApiResult & { fileName: string };

function downloadPdf({ pdf, fileName }: Result) {
  const bytes = Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Phones can start the download late, so don't revoke the address at once.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export default function ResumeBuilderPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [targetCompany, setTargetCompany] = useState("");
  const [targetRole, setTargetRole] = useState(ROLE_OPTIONS[1]);
  const [targetIndustry, setTargetIndustry] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const loading = status?.kind === "working";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setStatus({ kind: "error", text: "Please upload your resume (PDF or DOCX)." });
      return;
    }
    if (!consent) {
      setStatus({
        kind: "error",
        text: "Please confirm you understand how your resume will be processed.",
      });
      return;
    }

    setResult(null);
    setStatus({ kind: "working", text: "Tailoring your resume. This can take up to a minute." });
    const formData = new FormData();
    formData.append("name", name);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("targetRole", targetRole);
    if (targetCompany) formData.append("targetCompany", targetCompany);
    if (targetIndustry) formData.append("targetIndustry", targetIndustry);
    if (jobDescription.trim()) formData.append("jobDescription", jobDescription.trim());
    formData.append("resume", file);
    formData.append("consent", "true");

    try {
      const res = await fetch("/api/resume-builder", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({ error: "Something went wrong." }));
        throw new Error(data.error || "Something went wrong.");
      }

      const data: ApiResult = await res.json();
      const next = { ...data, fileName: `${name.trim().replace(/\s+/g, "_") || "Tailored"}_Resume.pdf` };
      setResult(next);
      downloadPdf(next);
      setStatus({
        kind: "success",
        text: "Your tailored resume is ready. Read it below before you send it to anyone.",
      });
    } catch (err) {
      setStatus({
        kind: "error",
        text: err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <main className="min-h-screen bg-white dark:bg-slate-950 px-6 py-16">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Resume Builder
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Upload your current resume and get a version tailored to the role you&apos;re
          targeting.
        </p>
        <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
          Your resume text is sent to Google&apos;s Gemini API to generate your tailored version.
          It&apos;s processed in memory and never stored — see the{" "}
          <Link href="/privacy" className="text-accent hover:underline">
            Privacy Policy
          </Link>
          .
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
            />
            <input
              required
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
            />
          </div>

          <input
            required
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Current resume (PDF or DOCX)
            </label>
            <input
              required
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-slate-600 dark:text-slate-400 file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Targeting role
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
              >
                {ROLE_OPTIONS.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <input
              placeholder="Target industry (optional, e.g. e-commerce)"
              value={targetIndustry}
              onChange={(e) => setTargetIndustry(e.target.value)}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
            />
          </div>

          <input
            placeholder="Company applying to (optional)"
            value={targetCompany}
            onChange={(e) => setTargetCompany(e.target.value)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
          />

          <div>
            <label htmlFor="jd" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Job description (optional)
            </label>
            <textarea
              id="jd"
              rows={6}
              maxLength={10000}
              placeholder="Paste the job posting here and your resume will be tailored to it: the skills, keywords and experience it asks for."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2 text-sm text-slate-900 dark:text-white outline-none focus:border-accent"
            />
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              Only experience already in your resume is used. Nothing is made up.
            </p>
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              I understand my resume and contact details will be sent to Google&apos;s Gemini API
              to generate my tailored resume, and won&apos;t be stored afterward.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Tailoring your resume..." : "Generate tailored resume"}
          </button>

          <div role="status" aria-live="polite">
            {status && (
              <p
                className={`rounded-lg border px-4 py-3 text-sm ${
                  status.kind === "error"
                    ? "border-red-300 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
                    : status.kind === "success"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
                      : "border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {status.text}
              </p>
            )}
          </div>
        </form>

        {result && <ResumeResult result={result} />}
        {result && <RateTool tool="resume-builder" />}
      </div>
    </main>
  );
}

function ResumeResult({ result }: { result: Result }) {
  const { resume, removedSkills, linesToCheck } = result;
  return (
    <section className="mt-8 rounded-lg border border-slate-300 p-5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Your tailored resume</h2>
        <button
          type="button"
          onClick={() => downloadPdf(result)}
          className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Download PDF
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        AI wrote this version. Check every line against your own resume before you use it.
      </p>

      {(removedSkills.length > 0 || linesToCheck.length > 0) && (
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100">
          {removedSkills.length > 0 && (
            <p>
              <b>Left out, because your resume doesn&apos;t show them:</b> {removedSkills.join(", ")}
            </p>
          )}
          {linesToCheck.length > 0 && (
            <>
              <p className={removedSkills.length > 0 ? "mt-3" : ""}>
                <b>Check these lines.</b> They use words or numbers that aren&apos;t in your resume.
              </p>
              <ul className="mt-1 list-disc pl-5">
                {linesToCheck.map(({ line, terms }, i) => (
                  <li key={i}>
                    {line} <b>({terms.join(", ")})</b>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      <p className="mt-4 font-semibold text-slate-900 dark:text-white">{resume.name}</p>
      <p>{[resume.phone, resume.email, resume.location].filter(Boolean).join(" | ")}</p>
      {!!resume.links?.length && <p className="break-words">{resume.links.join(" | ")}</p>}

      {resume.summary && (
        <>
          <ResultHeading>Summary</ResultHeading>
          <p>{resume.summary}</p>
        </>
      )}

      {!!resume.skills?.length && (
        <>
          <ResultHeading>Skills</ResultHeading>
          <p>{resume.skills.join(", ")}</p>
        </>
      )}

      <ResultHeading>Experience</ResultHeading>
      {resume.experience.map((exp, i) => (
        <ResultEntry key={i} title={`${exp.role}, ${exp.company}`} dates={exp.dates} bullets={exp.bullets} />
      ))}

      {!!resume.projects?.length && (
        <>
          <ResultHeading>Projects</ResultHeading>
          {resume.projects.map((project, i) => (
            <ResultEntry key={i} title={project.name} dates={project.dates} bullets={project.bullets} />
          ))}
        </>
      )}

      {!!resume.education?.length && (
        <>
          <ResultHeading>Education</ResultHeading>
          {resume.education.map((edu, i) => (
            <p key={i}>{[edu.degree, edu.school, edu.grade, edu.dates].filter(Boolean).join(", ")}</p>
          ))}
        </>
      )}

      {!!resume.certifications?.length && (
        <>
          <ResultHeading>Certifications</ResultHeading>
          <p>{resume.certifications.join(", ")}</p>
        </>
      )}

      {!!resume.awards?.length && (
        <>
          <ResultHeading>Awards</ResultHeading>
          <p>{resume.awards.join(", ")}</p>
        </>
      )}
    </section>
  );
}

function ResultHeading({ children }: { children: string }) {
  return <h3 className="mb-1 mt-4 font-semibold text-slate-900 dark:text-white">{children}</h3>;
}

function ResultEntry({ title, dates, bullets }: { title: string; dates?: string; bullets: string[] }) {
  return (
    <div className="mb-3">
      <p className="font-medium text-slate-900 dark:text-white">
        {title}
        {dates ? ` (${dates})` : ""}
      </p>
      <ul className="list-disc pl-5">
        {bullets.map((bullet, i) => (
          <li key={i}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}
