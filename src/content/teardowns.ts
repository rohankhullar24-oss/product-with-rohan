export type Teardown = {
  slug: string;
  company: string;
  eyebrow: string;
  headline: string;
  dek: string;
  image: string;
  publishedDate: string | null;
};

// Company teardowns, told as one infographic per company from a PM lens:
// the reframe, the moat, the structural threat, and the metrics I'd want
// before funding more of the roadmap. New entries just get appended here
// and a PNG dropped in /public/teardowns.
export const teardowns: Teardown[] = [
  {
    slug: "country-delight-6am-habit",
    company: "Country Delight",
    eyebrow: "Product Teardown · India D2C · August 2026",
    headline: "Country Delight never sold milk. It sold a 6 AM habit.",
    dek: "A ₹1,380 Cr subscription business built on solving a trust problem, not a delivery problem — and quick commerce is now buying into it.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/country-delight/2026-08-08-teardown.png",
    publishedDate: "2026-08-08",
  },
  {
    slug: "zerodha-teardown-pm-lens",
    company: "Zerodha",
    eyebrow: "Product Teardown · India Fintech · August 2026",
    headline: "Zerodha never sold trading. It sold the absence of a salesperson.",
    dek: "India's largest stockbroker by profit, built with zero venture capital, now defending its moat as pricing stops being a differentiator.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/zerodha-teardown-pm-lens.png",
    publishedDate: "2026-08-15",
  },
  {
    slug: "cred-teardown-pm-lens",
    company: "CRED",
    eyebrow: "Product Teardown · India Fintech · August 2026",
    headline: "CRED built trust with India's top 1%. Two-thirds of them still don't pay for anything.",
    dek: "FY25 revenue hit ₹2,735 Cr and operating losses fell 51%, but the RBI just removed the bill-payment hook that built CRED's user base in the first place.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/cred-teardown-pm-lens.png",
    publishedDate: "2026-08-26",
  },
  {
    slug: "meesho-teardown-pm-lens",
    company: "Meesho",
    eyebrow: "Product Teardown · India Social Commerce · September 2026",
    headline: "Meesho never sold zero commission. It sold zero commission's marketing.",
    dek: "961,000 sellers joined in a single year, chasing a 0% commission line that hides 15-22% in fees once shipping, returns, and ads are counted. The reframe worked. The unit economics are what's being tested now.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/meesho-teardown-pm-lens.png",
    publishedDate: "2026-09-08",
  },
  {
    slug: "duolingo-teardown-pm-lens",
    company: "Duolingo",
    eyebrow: "Product Teardown · Consumer EdTech · September 2026",
    headline: "Duolingo won the AI-first bet on usage. It's still losing the AI-first bet on trust.",
    dek: "DAU is up 23% and revenue crossed $1B for the first time, right as the same AI strategy that unlocked that growth handed ChatGPT, Claude, and a $1B-valued rival named Speak the exact thing Duolingo used to own alone.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/duolingo-teardown-pm-lens.png",
    publishedDate: "2026-09-19",
  },
  {
    slug: "groww-teardown-pm-lens",
    company: "Groww",
    eyebrow: "Product Teardown · Fintech · September 2026",
    headline: "Groww has twice Zerodha's users. Zerodha still makes more money.",
    dek: "Groww overtook Zerodha to become India's largest broker by active clients, but the gap between the two companies' monetization reveals very different bets on who a retail investor actually is.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/groww-teardown-pm-lens.png",
    publishedDate: "2026-09-20",
  },
  {
    slug: "razorpay-teardown-pm-lens",
    company: "Razorpay",
    eyebrow: "Product Teardown - India Fintech Infrastructure - October 2026",
    headline: "Razorpay never sold a payment gateway. It sold a checkout page developers didn't have to argue with finance about.",
    dek: "55% of India's online payment gateway market and Rs 3,783 Cr in FY25 revenue, up 65% YoY, built on being the integration a developer picks before legal or finance gets a vote.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/razorpay-teardown-pm-lens.png",
    publishedDate: "2026-10-24",
  },
  {
    slug: "canva-teardown-pm-lens",
    company: "Canva",
    eyebrow: "Product Teardown - Design Software - October 2026",
    headline: "Canva never sold design software. It sold a template library, and now it is training a model on it.",
    dek: "265M+ monthly users, 31M+ paying and $4B in ARR, built on templates that let non-designers ship. Its first image model, Craft, was trained on those same templates.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/canva-teardown-pm-lens.png",
    publishedDate: "2026-10-25",
  },
  {
    slug: "spotify-teardown-pm-lens",
    company: "Spotify",
    eyebrow: "Product Teardown - Consumer Audio - November 2026",
    headline: "63% of Spotify's users are free. Its premium growth now leans on charging the rest more.",
    dek: "788M monthly users, 306M paying, EUR 4.97B in quarterly revenue at a 33.0% gross margin. Subscribers grew 9% and premium ARPU grew 9.3%, so price is carrying about half of premium growth.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/spotify-teardown-pm-lens.png",
    publishedDate: "2026-11-01",
  },
  {
    slug: "shopify-teardown-pm-lens",
    company: "Shopify",
    eyebrow: "Product Teardown - Commerce Software - November 2026",
    headline: "Shopify is sold as software. 78% of its revenue comes from merchant solutions.",
    dek: "$3.74B in Q3 revenue on $119.1B of GMV is a 3.14% take. Merchant solutions grew 35% against 20% for subscriptions, and it earns a 38.5% gross margin against 79.1%.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/shopify-teardown-pm-lens.png",
    publishedDate: "2026-11-08",
  },
  {
    slug: "zepto-teardown-pm-lens",
    company: "Zepto",
    eyebrow: "Product Teardown - India Quick Commerce - November 2026",
    headline: "Zepto doubled revenue on 11% more dark stores. It still loses ₹79 an order.",
    dek: "FY26 revenue rose 104% to ₹22,624 Cr, yet the net loss grew 26% to ₹5,905 Cr. Orders per store per day rose 50%, and the adjusted EBITDA loss per order fell from ₹136 to ₹79.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/zepto-teardown-pm-lens.png",
    publishedDate: "2026-11-15",
  },
  {
    slug: "figma-teardown-pm-lens",
    company: "Figma",
    eyebrow: "Product Teardown - B2B Design Software - November 2026",
    headline: "Figma's AI usage keeps climbing. Its net dollar retention fell 8 points in two quarters.",
    dek: "Revenue grew 43% to $391.4M, yet net dollar retention slid from 139% to 131% and guidance implies 33% growth next quarter. Figma repriced AI credits in August and covered the agent's inference costs, which weighed on gross margin.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/figma-teardown-pm-lens.png",
    publishedDate: "2026-11-22",
  },
  {
    slug: "etsy-teardown-pm-lens",
    company: "Etsy",
    eyebrow: "Product Teardown - Online Marketplace - November 2026",
    headline: "Etsy's revenue grew 10.9% on 8.8% more sales. Ads closed the gap, and buyers grew 1%.",
    dek: "Q3 sales (GMS) were $2.65B and the take rate rose 50 bps to 26.2%. Advertising added $30.9M, active buyers grew 1.0% to 87.5M, and Q4 GMS guidance of 5% to 7% sits below Q3's 8.8%.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/etsy-teardown-pm-lens.png",
    publishedDate: "2026-11-29",
  },
  {
    slug: "robinhood-teardown-pm-lens",
    company: "Robinhood",
    eyebrow: "Product Teardown - Retail Brokerage - December 2026",
    headline: "Robinhood's revenue grew $150M in a year. Event contracts supplied $146M of it, and states are closing the sports tap.",
    dek: "Q3 event contract revenue reached $173M, more than equities or crypto, with about 70% of contract volume in sports. Robinhood has stopped offering new sports contracts in Nevada, Michigan and Ohio.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/robinhood-teardown-pm-lens.png",
    publishedDate: "2026-12-06",
  },
  {
    slug: "indiamart-teardown-pm-lens",
    company: "IndiaMART",
    eyebrow: "Product Teardown - B2B Marketplace - December 2026",
    headline: "IndiaMART earns more from fewer sellers. Its cheapest tier keeps leaving, so it is holding back on new ones.",
    dek: "Standalone revenue rose 8% to Rs 389 crore in the September 2026 quarter while paying suppliers fell to 217,000 from 222,000. Management says it will push new sign-ups once Silver churn improves.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/indiamart-teardown-pm-lens.png",
    publishedDate: "2026-12-13",
  },
  {
    slug: "adobe-teardown-pm-lens",
    company: "Adobe",
    eyebrow: "Product Teardown - Creative Software - December 2026",
    headline: "Adobe grew 12% this year. It now guides its biggest business, Creativity, to flat.",
    dek: "Revenue reached $26.64B in fiscal 2026, but ending ARR grew 9.5% against a 10.2% target, and next year's guide is about 3%. Management points to weaker conversion of individual customers, while free creative users passed 140 million.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/adobe-teardown-pm-lens.png",
    publishedDate: "2026-12-20",
  },
  {
    slug: "nike-teardown-pm-lens",
    company: "Nike",
    eyebrow: "Product Teardown - Consumer Brands - December 2026",
    headline: "Nike's revenue fell 11% and its gross margin still rose. It is turning down sales on purpose.",
    dek: "Revenue was $11.0B in the November quarter, down 11%, while gross margin rose 0.2 points to 40.8%. Management is cancelling orders and cutting China online points of sale from more than 2,000 to five, and has given no figure yet for the full-price sales it is betting on.",
    image:
      "https://uksoubgwjbgjwtaafdxo.supabase.co/storage/v1/object/public/newsletter-images/teardowns/nike-teardown-pm-lens.png",
    publishedDate: "2026-12-27",
  },
];

export function getTeardowns(): Teardown[] {
  return [...teardowns].sort((a, b) => {
    if (!a.publishedDate) return 1;
    if (!b.publishedDate) return -1;
    return b.publishedDate.localeCompare(a.publishedDate);
  });
}

export function getTeardown(slug: string): Teardown | null {
  return teardowns.find((t) => t.slug === slug) ?? null;
}
