import type { Metadata } from "next";
import SmsSorterCaseStudy from "@/components/SmsSorterCaseStudy";

const title = "SMS Sorter: Replacing an App People Relied On";
const description =
  "How I designed and built an Android SMS app to take over from SMS Organizer before it closes on 17 January 2027, and what my own inbox showed me.";

export const metadata: Metadata = {
  alternates: { canonical: "/projects/sms-sorter" },
  title: `${title} | Product with Rohan`,
  description,
  keywords: ["SMS Sorter", "SMS Organizer replacement", "Android SMS app India", "product case study"],
  openGraph: {
    images: ["/og"],
    type: "website",
    url: "https://productwithrohan.online/projects/sms-sorter",
    title,
    description,
  },
};

export default function SmsSorterPage() {
  return (
    <main className="flex-1">
      <SmsSorterCaseStudy />
    </main>
  );
}
