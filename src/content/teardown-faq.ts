// Short answers to the questions people search about each company ("How does X
// make money?", "Is X profitable?"). Every figure comes from that teardown's own
// infographic text in teardown-text.ts; keep the two in step.

export type TeardownFaq = { q: string; a: string }[];

export const TEARDOWN_FAQ: Record<string, TeardownFaq> = {
  "adobe-teardown-pm-lens": [
    {
      q: "How does Adobe make money?",
      a: "Mostly from subscriptions. In fiscal 2026, Creativity subscriptions brought in $11.89B, Productivity (Acrobat and Express) $7.49B and Customer Experience (CXO) $6.39B, out of $26.64B total revenue. AI-first products added more than $450M.",
    },
    {
      q: "Why is Adobe's growth slowing?",
      a: "Ending ARR grew 9.5% in FY26, short of a 10.2% target, and the FY27 guide is about 3%, with Creativity roughly flat. Adobe's CFO points to weaker conversion of individual customers, even as free creative users passed 140 million.",
    },
  ],
  "canva-teardown-pm-lens": [
    {
      q: "How does Canva make money?",
      a: "From paid subscriptions. Canva reported $4B in ARR at the end of 2025, from more than 31 million paying users out of 265 million monthly users, about 12%. Accounts with 25 or more seats are the fastest-growing slice, at $500M in ARR.",
    },
    {
      q: "What is Canva's moat?",
      a: "Its library of millions of finished, human-made templates. Canva trained its own image model, Craft, on those templates, and bets on images users can edit rather than on topping image-quality leaderboards.",
    },
  ],
  "country-delight-6am-habit": [
    {
      q: "What is Country Delight's business model?",
      a: "A daily subscription for milk and groceries: customers order the night before and get a delivery by dawn. About 90% of sales come from subscriptions, and FY24 revenue was ₹1,380 Cr, up 46%. Once the morning van reaches the door, extra items such as bread, eggs and vegetables cost almost nothing extra to deliver.",
    },
    {
      q: "Why is quick commerce a threat to Country Delight?",
      a: "Quick commerce apps serve the 'I need it in ten minutes' moment that a scheduled morning delivery can't. Country Delight is piloting 15-minute delivery in Gurugram, which trades its predictable route costs for on-demand ones.",
    },
  ],
  "cred-teardown-pm-lens": [
    {
      q: "How does CRED make money?",
      a: "Mainly from lending, payments and insurance, which make up over 90% of revenue. FY25 revenue was ₹2,735 Cr, up 16%. CRED Cash and CRED Mint turn the trust built through card bill payments into lending.",
    },
    {
      q: "Is CRED profitable?",
      a: "Not yet. CRED's FY25 operating loss was ₹298 Cr, down 51% from the year before. Only about one in three monthly transacting users pays for anything, according to CEO Kunal Shah.",
    },
  ],
  "duolingo-teardown-pm-lens": [
    {
      q: "How does Duolingo make money?",
      a: "Mostly from subscriptions. Q2 2026 revenue was $298.5M, up 18%, with subscription revenue up 22.5%. Duolingo had 12.7 million paid subscribers against 140.6 million monthly users, roughly 9%.",
    },
    {
      q: "What is the biggest risk to Duolingo?",
      a: "Free AI tutors. ChatGPT, Claude and rivals such as Speak can generate personalised lessons, so Duolingo has to prove its habit loop, streaks and social features are worth paying for.",
    },
  ],
  "etsy-teardown-pm-lens": [
    {
      q: "How does Etsy make money?",
      a: "From fees and services on each sale, including Etsy Ads that sellers pay for. Its take rate reached 26.2% of sales in Q3 2026, up from 25.7%, mainly because of Etsy Ads. Advertising added $30.9M in the quarter.",
    },
    {
      q: "Is Etsy still growing?",
      a: "Revenue grew 10.9% in Q3 2026 on 8.8% more sales, but active buyers grew only 1.0% to 87.5 million, and Q4 sales are guided to grow 5% to 7%. Growth comes more from each buyer and seller than from new buyers.",
    },
  ],
  "figma-teardown-pm-lens": [
    {
      q: "How does Figma make money?",
      a: "From seat subscriptions, and now also from AI credits that customers consume. Q3 2026 revenue was $391.4M, up 43%. Customers above $10K in ARR make up nearly 70% of ARR.",
    },
    {
      q: "Is Figma profitable?",
      a: "On a non-GAAP basis, yes: Q3 2026 non-GAAP operating income was $47.0M. On a GAAP basis it lost $119.2M, mostly because of $158.6M in stock-based compensation.",
    },
  ],
  "groww-teardown-pm-lens": [
    {
      q: "How does Groww make money?",
      a: "From brokerage and investing: mutual funds and SIPs bring people in, then Groww cross-sells stocks, F&O, and now loans and credit. FY25 revenue was Rs 3,902 Cr.",
    },
    {
      q: "Is Groww profitable?",
      a: "Yes. Groww's FY25 net profit was Rs 1,824 Cr. It is India's largest broker by active NSE clients, with 1.29 crore in March 2025 and a 26.26% share.",
    },
  ],
  "indiamart-teardown-pm-lens": [
    {
      q: "How does IndiaMART make money?",
      a: "From paid supplier subscriptions. Gold and Platinum suppliers, about half of paying customers, bring in 75% of revenue. Standalone revenue in Q2 FY27 was ₹389 Cr, up 8%.",
    },
    {
      q: "Is IndiaMART profitable?",
      a: "Yes. Its standalone EBITDA margin is about 40%, above its 33% long-term guide. The concern is activity: paying suppliers fell by 615 in the quarter, and unique buyer enquiries fell about 13%.",
    },
  ],
  "meesho-teardown-pm-lens": [
    {
      q: "How does Meesho make money with zero commission?",
      a: "Through fees other than commission: shipping, collection, return and platform fees, plus ads. Those deductions come to 15% to 22% of a sale for sellers. FY26 revenue was ₹12,626 Cr, up 34.5%.",
    },
    {
      q: "Is Meesho profitable?",
      a: "Not yet. Meesho's FY26 net loss was ₹1,209 Cr, narrower than ₹1,454 Cr in FY25.",
    },
  ],
  "razorpay-teardown-pm-lens": [
    {
      q: "How does Razorpay make money?",
      a: "From fees on payments it processes for merchants, plus payroll, lending and vendor payouts sold to the same merchants. FY25 revenue was ₹3,783 Cr, up 65%, on about $180B of payments across more than 12 million merchants.",
    },
    {
      q: "Is Razorpay profitable?",
      a: "Its core payments business turned EBITDA positive in FY25. The group's net loss of ₹1,209 Cr came from a one-time tax and ESOP charge linked to moving its headquarters back to India, not from operating losses.",
    },
  ],
  "robinhood-teardown-pm-lens": [
    {
      q: "How does Robinhood make money?",
      a: "From net interest, options trading, event contracts, equities and crypto. In Q3 2026, net interest brought in $415M, options $399M and event contracts $173M, out of $1,424M total.",
    },
    {
      q: "Is Robinhood profitable?",
      a: "Yes. Q3 2026 net income was $476M, down 14% from a year earlier.",
    },
  ],
  "shopify-teardown-pm-lens": [
    {
      q: "How does Shopify make money?",
      a: "From two lines. Merchant solutions, mainly payments, brought in $2,906M in Q3, 77.7% of revenue. Subscriptions brought in $836M. Revenue was 3.14% of the $119.1B in sales on its platform.",
    },
    {
      q: "Why does Shopify's margin fall as it grows?",
      a: "Its faster-growing line earns less. Merchant solutions grew 35% at a 38.5% gross margin, while subscriptions grew 20% at 79.1%, so growth pulls the blended margin down.",
    },
  ],
  "spotify-teardown-pm-lens": [
    {
      q: "How does Spotify make money?",
      a: "Mostly from Premium subscriptions, which bring in 90% of revenue: €4,487M from 306 million subscribers. The ad-supported tier has 499 million users but brings in €482M, about €0.32 per user per month.",
    },
    {
      q: "Is Spotify's free tier profitable?",
      a: "It earns less per user than before. Ad-supported users grew 12% while ad revenue grew 10%, and the ad-supported tier's gross margin is 18.7%, against 34.5% for Premium.",
    },
  ],
  "zepto-teardown-pm-lens": [
    {
      q: "How does Zepto make money?",
      a: "From selling groceries, plus services: warehousing and last-mile charges, platform and subscription fees, and advertising. Services brought in ₹5,022 Cr, 22% of operating revenue, in FY26. Advertising alone was ₹1,636 Cr.",
    },
    {
      q: "Is Zepto profitable?",
      a: "No. Zepto lost about ₹5,905 Cr in FY26 on revenue of ₹22,624 Cr. The loss per order improved by 42%, to -₹79, but orders nearly doubled, so the total loss grew 26%.",
    },
  ],
  "zerodha-teardown-pm-lens": [
    {
      q: "How does Zerodha make money?",
      a: "From brokerage on trading: equity delivery is free, and other trades cost a flat ₹20 or 0.03%, whichever is lower. FY25 revenue was ₹8,847 Cr, down 11.5% after F&O rules tightened.",
    },
    {
      q: "Is Zerodha profitable?",
      a: "Yes. Zerodha's FY25 net profit was ₹4,237 Cr, down 23%, and it has never raised outside capital.",
    },
  ],
};
