import type { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "AI Resume Builder Based on Job Description: Free for PMs" },
  description:
    "Upload your resume, paste the job description, and get a PM resume tailored to that job as a PDF in seconds. Free, no sign-up, built for APM to VP of Product.",
  keywords: ["AI resume builder", "product manager resume", "tailor resume to job description", "resume rewrite", "PM resume"],
  alternates: { canonical: "/resume-builder" },
  openGraph: {
    type: "website",
    url: "https://productwithrohan.online/resume-builder",
    title: "Free AI Resume Builder for Product Managers",
    description: "Tailor your resume to any job description in seconds.",
  },
};

export default function ResumeBuilderLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div className="bg-white px-6 pb-16 dark:bg-slate-950">
        <aside className="mx-auto mb-12 w-full max-w-2xl rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900">
          <p className="font-semibold text-navy dark:text-white">Would you rather write it yourself?</p>
          <p className="mt-1 text-sm text-slate dark:text-slate-400">
            The PM Resume and Portfolio Kit has 3 one-page Word templates, 40 before-and-after bullets and 4 finished
            sample resumes.
          </p>
          <Link href="/products/pm-resume-kit" className="mt-3 inline-flex text-sm font-semibold text-accent hover:underline">
            See the kit →
          </Link>
        </aside>
        <FaqSection
          className="mx-auto w-full max-w-2xl"
          items={[
            {
              q: "Is this AI resume builder free?",
              a: "Yes. Upload your resume and download the tailored version at no cost.",
            },
            {
              q: "How does it tailor my resume?",
              a: "You upload your current resume as a PDF or Word file (up to 8 MB), choose the role, and optionally add the company, industry and the job description. AI rewrites it for that job and you download the new resume as a PDF.",
            },
            {
              q: "Can it tailor my resume to a job description?",
              a: "Yes. Paste the job posting into the job description box. The rewrite emphasises the skills, keywords and experience the job asks for, using only what is already in your resume. It does not invent experience.",
            },
            {
              q: "Do I need to sign up or log in?",
              a: "No. There is no account. Fill in the form and download your resume.",
            },
            {
              q: "Is it only for product managers?",
              a: "It is built for product roles, from APM to VP of Product, so the rewrite uses product management language and structure.",
            },
            {
              q: "Is my resume stored?",
              a: "No. The resume text is sent to Google's Gemini API to write the tailored version, processed in memory and never stored.",
            },
          ]}
        />
      </div>
    </>
  );
}
