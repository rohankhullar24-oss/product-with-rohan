export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://productwithrohan.online/#person",
    name: "Rohan Khullar",
    url: "https://productwithrohan.online",
    image: "https://productwithrohan.online/og",
    homeLocation: { "@type": "City", name: "Gurugram", containedInPlace: { "@type": "Country", name: "India" } },
    knowsAbout: [
      "Product management",
      "Growth and funnel optimization",
      "Platform products",
      "AI agents and automation",
      "Fintech onboarding and KYC",
    ],
    sameAs: [
      "https://www.linkedin.com/in/rohankhullar/",
      "https://twitter.com/rohankhullar24",
      "https://github.com/rohankhullar24-oss",
      "https://www.instagram.com/product.with.rohan/",
    ],
    jobTitle: "Product Manager",
    description: "Product Manager with 4+ years driving product strategy for B2B platforms",
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Product with Rohan",
    url: "https://productwithrohan.online",
    inLanguage: "en",
    author: { "@id": "https://productwithrohan.online/#person" },
    publisher: { "@id": "https://productwithrohan.online/#person" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
