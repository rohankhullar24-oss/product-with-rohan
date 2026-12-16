import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Resume Builder: Tailor Your Resume to Any Job | Rohan Khullar",
  description:
    "Upload your resume and a job description; Claude rewrites and tailors it to the role, then exports a clean PDF. Free resume tailoring tool.",
  alternates: { canonical: "/resume-builder" },
  openGraph: {
    images: ["/opengraph-image"],
    type: "website",
    url: "https://productwithrohan.online/resume-builder",
    title: "AI Resume Builder | Rohan Khullar",
    description: "Tailor your resume to any job description with AI, then export a clean PDF.",
  },
};

export default function ResumeBuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
