import { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

// The marble version of the home page. Visitors who turn on the Marbles
// switch get this page at "/" (see the cookie rewrite in next.config.ts).
// Search engines only ever see the normal home page.

export const metadata: Metadata = {
  title: "Rohan Khullar | Product Manager | AI & Growth Strategy",
  robots: { index: false, follow: true },
};

export default function MarblesHome() {
  return <HomePage />;
}
