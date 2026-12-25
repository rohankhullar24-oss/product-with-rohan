import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Free AI Resume Builder for Product Managers | Tailor Your Resume to a Job",
  description:
    "Upload your resume, name the role and company you want, and get a tailored PM resume as a PDF in seconds. Free, built for PMs from APM to VP of Product.",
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
        <FaqSection
          className="mx-auto w-full max-w-2xl"
          items={[
            {
              q: "Is this AI resume builder free?",
              a: "Yes. Upload your resume and download the tailored version at no cost.",
            },
            {
              q: "How does it tailor my resume?",
              a: "You upload your current resume as a PDF or Word file (up to 8 MB) and enter the role, company and industry you are targeting. AI rewrites it for that role and you download the new resume as a PDF.",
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
