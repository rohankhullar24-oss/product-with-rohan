import type { Metadata } from "next";
import RekycCaseStudy from "@/components/RekycCaseStudy";
import RekycFunnel from "@/components/RekycFunnel";

export const metadata: Metadata = {
  alternates: { canonical: "/projects/rekyc-funnel" },
  title: "Fixing a Re-KYC Flow: 5% to 50% Completion | Product with Rohan",
  description:
    "How I took a broken re-KYC flow from 5% to 50% unassisted completion and cut shop-photo rejections from 50% to 2%, with a clickable prototype of the next version.",
  keywords: ["re-KYC", "merchant onboarding", "KYC funnel", "product case study", "product prototype", "fintech"],
  openGraph: {
    images: ["/og"],
    type: "website",
    url: "https://productwithrohan.online/projects/rekyc-funnel",
    title: "Fixing a re-KYC flow that only 5% of retailers could finish",
    description:
      "From 5% to 50% unassisted completion, and shop-photo rejections from 50% to 2%. With a clickable prototype of the next version.",
  },
};

export default function RekycFunnelPage() {
  return (
    <main className="flex-1">
      <RekycCaseStudy />
      <div id="prototype">
        <RekycFunnel />
      </div>
    </main>
  );
}
