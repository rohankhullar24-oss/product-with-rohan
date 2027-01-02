import type { Metadata } from "next";
import RiddleForYou from "@/components/friendriddle/RiddleForYou";

const title = "Somebody hid a name in this riddle";
const description = "Solve it letter by letter. You might know the answer better than anyone.";

export const metadata: Metadata = {
  title: `${title} | Mind Fables`,
  description,
  robots: { index: false },
  openGraph: { title, description, siteName: "Mind Fables", images: [{ url: "/og/friend-riddle", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/friend-riddle"] },
};

// Runs before the visitor counters load: takes the name out of the address, so they never see it.
const HIDE_NAME = `try{var h=location.hash.slice(1);if(h){sessionStorage.setItem("friend-riddle",h);history.replaceState(null,"",location.pathname)}}catch(e){}`;

export default function FriendRiddleForPage() {
  return (
    <main className="flex-1 bg-[#FFF8EC] px-6 py-10 text-[#1F2340] sm:py-16">
      <script dangerouslySetInnerHTML={{ __html: HIDE_NAME }} />
      <div className="mx-auto max-w-md">
        <RiddleForYou />
      </div>
    </main>
  );
}
