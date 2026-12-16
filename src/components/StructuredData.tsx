export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rohan Khullar",
    url: "https://productwithrohan.online",
    sameAs: [
      "https://www.linkedin.com/in/rohan-khullar",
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
    author: { "@type": "Person", name: "Rohan Khullar" },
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
