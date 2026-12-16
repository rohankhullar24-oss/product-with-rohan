import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free AI Resume Builder for Product Managers | Tailor Your Resume to a Job",
  description:
    "Upload your resume and a job description, and get a version rewritten for that role in seconds. Built for PMs, from APM to VP of Product.",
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
  return children;
}
