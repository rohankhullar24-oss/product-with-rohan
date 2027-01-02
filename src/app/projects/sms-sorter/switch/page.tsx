import type { Metadata } from "next";
import SmsSwitchGuide from "@/components/SmsSwitchGuide";

const title = "SMS Organizer Is Closing: How to Switch to SMS Sorter";
const description =
  "SMS Organizer shuts down on 17 January 2027. How to move to SMS Sorter on your phone, what carries over, what doesn't, and how to go back.";

export const metadata: Metadata = {
  alternates: { canonical: "/projects/sms-sorter/switch" },
  title: `${title} | Product with Rohan`,
  description,
  keywords: ["SMS Organizer alternative", "SMS Organizer shutting down", "SMS Sorter", "Android SMS app India"],
  openGraph: {
    images: ["/og"],
    type: "article",
    url: "https://productwithrohan.online/projects/sms-sorter/switch",
    title,
    description,
  },
};

export default function SmsSwitchPage() {
  return (
    <main className="flex-1">
      <SmsSwitchGuide />
    </main>
  );
}
