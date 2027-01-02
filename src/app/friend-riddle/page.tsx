import type { Metadata } from "next";
import RiddleMaker from "@/components/friendriddle/RiddleMaker";

const title = "Hide your friend's name in a riddle";
const description = "Type a name, pick an occasion, and send it on WhatsApp. Free, and nothing you type is saved.";

export const metadata: Metadata = {
  alternates: { canonical: "/friend-riddle" },
  title: `${title} | Mind Fables`,
  description,
  openGraph: { title, description, siteName: "Mind Fables", images: [{ url: "/og/friend-riddle", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/friend-riddle"] },
};

export default function FriendRiddlePage() {
  return (
    <main className="flex-1 bg-[#FFF8EC] px-6 py-10 text-[#1F2340] sm:py-16">
      <div className="mx-auto max-w-md">
        <p className="text-sm font-bold text-[#C2410C]">Mind Fables</p>
        <h1 className="mt-1 text-3xl font-bold leading-tight">{title}</h1>
        <p className="mt-3 text-[#4A4F70]">They solve it letter by letter, and find out that the answer is them.</p>
        <RiddleMaker />
      </div>
    </main>
  );
}
