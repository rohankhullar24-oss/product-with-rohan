import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Rohan Khullar | Product Manager | AI & Growth Strategy",
  description:
    "Product Manager with 4+ years in monetization, B2B platforms, payments and AI automation. 600K+ users, ₹7Cr GMV, 73% conversion. PM articles, teardowns and an AI course.",
  openGraph: {
    images: ["/og"],
    type: "website",
    url: "https://productwithrohan.online",
    title: "Rohan Khullar | Product Manager",
    description:
      "Product Manager with 4+ years driving product strategy for B2B platforms.",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://productwithrohan.online/#rohan",
                name: "Rohan Khullar",
                jobTitle: "Product Manager",
                url: "https://productwithrohan.online",
                knowsAbout: ["Product management", "AI product management", "Payments", "B2B platforms", "AI automation"],
                sameAs: [
                  "https://www.linkedin.com/in/rohankhullar/",
                  "https://www.instagram.com/product.with.rohan/",
                  "https://www.threads.com/@rohan_khullar20",
                  "https://www.youtube.com/@product.with.rohan.k",
                ],
              },
              {
                "@type": "WebSite",
                "@id": "https://productwithrohan.online/#website",
                name: "Product with Rohan",
                url: "https://productwithrohan.online",
                publisher: { "@id": "https://productwithrohan.online/#rohan" },
                inLanguage: "en-IN",
              },
            ],
          }),
        }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
