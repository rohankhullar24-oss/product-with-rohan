// Text of each teardown infographic, transcribed from the image so the
// analysis is readable by search engines and screen readers. Keep it in
// step with the PNG when a teardown is updated.
export type TeardownText = {
  sections: { heading: string; points: string[] }[];
  metrics: { label: string; value: string }[];
  sources: string[];
};

export const TEARDOWN_TEXT: Record<string, TeardownText> = {
  "adobe-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Adobe grew 12% this year. It now guides its biggest business, Creativity, to flat.",
        "points": [
          "PRODUCT TEARDOWN - CREATIVE SOFTWARE - DECEMBER 2026",
          "Revenue reached $26.64B in fiscal 2026, but ending ARR grew 9.5% against a 10.2% target, and next year's guide is about 3%. Management points to weaker conversion of individual customers, while free creative users passed 140 million."
        ]
      },
      {
        "heading": "Revenue up, guide down.",
        "points": [
          "Growth rate: FY26 actual against the FY27 guide",
          "Legend: FY26 actual; FY27 guide",
          "Creativity subscription revenue ($11.89B): up 9% (FY26 actual); roughly flat (FY27 guide)",
          "Productivity subscription revenue ($7.49B): up 15% (FY26 actual); high single digits (FY27 guide)",
          "CXO subscription revenue ($6.39B): up 18% (FY26 actual); low double digits (FY27 guide)",
          "Ending ARR ($28.10B): up 9.5% (FY26 actual); about 3% (FY27 guide)",
          "Bar length shows the growth rate. Guides given in words are drawn at 8% (high single digits) and 11% (low double digits) for scale, our reading. The FY27 revenue guide of $27.9B to $28.1B includes about $520M from a 53rd week."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Free first, then convert: Creative freemium users passed 140 million. The CEO calls freemium an important model and describes four steps: reach, a quick first task, repeat use, then paid value.",
          "Sell AI as its own line: AI-first revenue topped $450M, up over 200%, about 1.7% of revenue (our math). Adobe expects it to exceed $850M in FY27.",
          "Grow Productivity: Productivity revenue rose 15% to $7.49B. Acrobat and Express users together passed 1 billion a month, up 40%.",
          "Shorter, usage-based plans: The CEO says customers increasingly want consumption, outcome-based and shorter plans, even week to week. Enterprises want agentic software to prove value before expanding."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Individual customers: Acquisition was hit by changes in top-of-funnel traffic and weaker conversion, the CFO said, and he expects it to carry into FY27.",
          "Free to paid: Social and mobile traffic \"typically do take longer for us to convert\", per the CFO. The conversion rate is not disclosed.",
          "Enterprise expansions: Scrutiny of software spend cut the size of expansions. Enterprise cRPO still grew 13% and retention is stable in enterprise and SMB.",
          "AI and price: The CEO: \"In some areas, AI is a headwind for us.\" He also calls it a catalyst. No broad price rise is assumed for FY27.",
          "Not disclosed: Freemium-to-paid conversion and Firefly usage. The CFO says ARR is becoming \"less indicative\", so Adobe will report subscription revenue by segment."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "The part that holds is the business base: over half of the Creative Cloud book comes from businesses and enterprises, and retention there is stable. The weak point is the front door for individuals, where free users grew over 70% while paid acquisition slipped. With no broad price rise assumed, conversion is the lever left. The next thing to ship is a first-week path in the free apps that ends in a paid creative task, tested by traffic source.",
          "Freemium-to-paid conversion by traffic source and sign-up cohort.",
          "AI-first revenue as a share of Creativity, and whether credit plans replace seat revenue or add to it.",
          "Individual and business ARR growth, reported separately."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Fiscal 2026 revenue, up 12% (11% in constant currency). Q4 revenue was $6.87B, up 11%.",
        "value": "$26.64B"
      },
      {
        "label": "Ending ARR growth: 9.5% to $28.10B in FY26, short of the 10.2% target. The FY27 guide is about 3%.",
        "value": "9.5% to ~3%"
      },
      {
        "label": "Creative freemium monthly active users, up over 70% in a year.",
        "value": "140M+"
      }
    ],
    "sources": [
      "Sources: Adobe Q4 and FY2026 earnings release (8-K Exhibit 99.1, Dec 9, 2026); Adobe Q4 FY2026 earnings call transcript (Dec 9, 2026); Business Wire release of the same date. \"Our math\" and \"our reading\" mark figures computed or drawn by us from reported inputs. Recommendations are our own."
    ]
  },
  "canva-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Canva never sold design software. It sold a template library, and now it is training a model on it.",
        "points": [
          "PRODUCT TEARDOWN - DESIGN SOFTWARE - OCTOBER 2026",
          "265M+ monthly users, 31M+ paying and $4B in ARR, built on templates that let non-designers ship. Its first image model, Craft, was trained on those same templates."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "The template is the product: A user starts from a finished layout, not a blank canvas. Canva Research trained Craft from scratch on millions of human-made templates, so the content library is now also the training set.",
          "Editable beats prettier: Craft makes editable 2K images with accurate text, and debuted fourth on DesignArena behind three OpenAI models. The bet: a slightly lower-ranked image you can open and change beats a better one you have to redo.",
          "Move up to teams: Accounts with 25+ seats reached $500M in ARR, up 100% year over year (company-reported). That is about 12.5% of total ARR (our math), and the fastest-growing slice.",
          "Be where people already ask AI: 26M+ conversations with the Canva app inside ChatGPT by October 2025. Canva is among the top 10 domains ChatGPT refers traffic to, and LLM referral traffic is growing at double-digit rates."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Image quality: Craft ranks fourth on DesignArena. Three OpenAI models sit above it, and Canva's own cheaper Craft-fast variants are still planned, not shipped.",
          "General assistants: Sacra flags Anthropic's move into B2B workflows, with Claude for PowerPoint launching in February 2026. A general model that makes slides directly competes for the same job.",
          "Distribution rent: A growing share of new traffic arrives through chatbots. That is growth Canva does not control, on surfaces owned by the labs it competes with.",
          "Paid conversion: About 12% of monthly users pay. Canva introduced lower-priced tiers in Pakistan, Uruguay, Morocco and Jamaica to push that number up."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "Canva's moat was never image quality, because any team can rent a model.",
          "The moat is millions of finished, human-made layouts, which is the data a design model needs and a general-purpose lab has less of.",
          "Craft will not win the leaderboard, and it does not need to.",
          "The bet is output a user can open, change and brand.",
          "The risk is the front door: more of Canva's new traffic comes through chatbots, and those chatbots are learning to produce slides and documents themselves.",
          "The next roadmap bet is making Craft's editable output good enough that other assistants call Canva instead of replacing it."
        ]
      }
    ],
    "metrics": [
      {
        "label": "ARR at the end of 2025, company-reported. Sacra estimates $2.8B a year earlier.",
        "value": "$4B"
      },
      {
        "label": "Monthly active users at the end of 2025, up 20% year over year.",
        "value": "265M+"
      },
      {
        "label": "Share of monthly users who pay: 31M+ paid out of 265M+ (our math).",
        "value": "~12%"
      }
    ],
    "sources": [
      "Sources: TechCrunch, 18 Feb 2026 (figures reported by Canva co-founder Cliff Obrecht) · Sacra, Canva research (estimates) · Thurrott, 22 Oct 2026 (Craft) · derived ratios are our own calculation"
    ]
  },
  "country-delight-6am-habit": {
    "sections": [
      {
        "heading": "Country Delight never sold milk. It sold a 6 AM habit — and quick commerce is now buying into it.",
        "points": [
          "PRODUCT TEARDOWN · INDIA D2C · AUGUST 2026",
          "A ₹1,380 Cr subscription business built on solving a trust problem, not a delivery problem. Here is the model through a product manager's lens: the three bets that made it work, the moat underneath them, and the one structural threat that changes the roadmap."
        ]
      },
      {
        "heading": "THE THREE PRODUCT BETS — Trust bought the first order. Habit bought the next four hundred.",
        "points": [
          "BET 01 · ACQUISITION — Sell purity, not convenience: India's loose-milk market runs on suspicion. Country Delight mailed customers a milk-testing kit and invited them to test their existing milk against it. The product demo was the ad.",
          "PM read: the wedge was a trust gap, not a logistics gap",
          "BET 02 · RETENTION — Own the morning, own the month: Order the night before, delivered by dawn. Milk is the highest-frequency SKU in an Indian kitchen, so one subscription decision generates thirty transactions without thirty decisions.",
          "PM read: default-on beats re-order; ~90% of revenue is recurring",
          "BET 03 · ECONOMICS — Ride the van that's already there: Once the 6 AM van reaches the door, every added SKU is near-zero marginal delivery cost. Dairy became the beachhead for bread, eggs, fruit, vegetables and staples.",
          "PM read: basket expansion is the only path to positive contribution"
        ]
      },
      {
        "heading": "THE MOAT — Full-stack ownership is slow to build and slow to copy.",
        "points": [
          "01 Source direct from 5,000+ farmers",
          "02 Test and minimally process in-house",
          "03 Cold chain within a ~150 km radius",
          "04 Farm to door in about 36 hours",
          "05 Own the app, the route, the customer",
          "Aggregators move other people's products. Cooperatives sell through distributors. Country Delight buys, tests, stores and delivers its own inventory, running 17+ internal applications and IoT quality tracking across the chain. That is why a competitor cannot simply list milk and win."
        ]
      },
      {
        "heading": "THE STRUCTURAL THREAT — Two different jobs-to-be-done are collapsing into one app.",
        "points": [
          "Country Delight — PLANNED CONSUMPTION",
          "Job: \"My household runs out of milk every morning.\"",
          "Trigger: Standing subscription, decided once",
          "Promise: Purity and freshness, verified upstream",
          "Economics: Route density; predictable demand; low CAC after year one",
          "Weak spot: Nothing solves the 4 PM \"we're out of curd\" moment",
          "Quick commerce — EMERGENCY CONSUMPTION",
          "Job: \"I need it in the next ten minutes.\"",
          "Trigger: Impulse, decided every single time",
          "Promise: Speed and selection, quality assumed",
          "Economics: Dark-store density funded by ads and scale",
          "Weak spot: No control of the dairy supply chain it resells",
          "The squeeze: quick commerce reached roughly ₹11,000 Cr of GMV in January 2026 alone, on about 7.8 million orders a day. Country Delight's answer has been to pilot 15-minute delivery in Gurugram and raise debt to fund micro-fulfilment. That is a defensible move and an expensive one, because it trades a scheduled-route cost structure for an on-demand one."
        ]
      },
      {
        "heading": "IF I OWNED THIS ROADMAP — Four questions I would want answered before funding the pivot.",
        "points": [
          "Does instant delivery grow the basket, or just cannibalise the subscription? If a subscriber's 15-minute order replaces a scheduled one, revenue is flat and cost per order rises sharply. METRIC: INCREMENTAL ORDERS PER SUBSCRIBER, COHORT-MATCHED",
          "What is the real payback on a subscriber, city by city? Delhi-NCR and Mumbai carry the volume today. A blended LTV/CAC hides which new city is actually working. METRIC: CONTRIBUTION MARGIN PER CITY, MONTHS TO PAYBACK",
          "Where do subscriptions silently die? Pauses, skips and vacation holds are the leading indicators of churn, and they happen long before cancellation does. METRIC: PAUSE-TO-RESUME RATE; DELIVERIES PER ACTIVE WEEK",
          "Does the trust promise survive Tier-2 expansion? The moat is a 150 km sourcing radius and an owned cold chain. Both get harder and costlier outside the metros. METRIC: QUALITY COMPLAINTS PER 10K DELIVERIES BY CITY AGE"
        ]
      }
    ],
    "metrics": [
      {
        "label": "FY24 REVENUE +46% YOY",
        "value": "₹1,380 Cr"
      },
      {
        "label": "OF SALES FROM SUBSCRIPTIONS",
        "value": "~90%"
      },
      {
        "label": "CITIES ACROSS 11 STATES",
        "value": "25+"
      },
      {
        "label": "RAISED ACROSS 21 ROUNDS",
        "value": "$221M"
      }
    ],
    "sources": [
      "Inc42 Datalabs (FY23 revenue ₹800.8 Cr, net loss ₹249 Cr)",
      "Dealroom (FY24 revenue ₹1,380 Cr, ~90% subscription mix, 5,000+ farmers, 17+ internal apps)",
      "Tracxn (funding, May 2026)",
      "Wikipedia (25+ cities, 11 states)",
      "Redseer via Digital In Asia (quick-commerce GMV, Jan 2026)",
      "Figures are latest publicly reported and not company-audited."
    ]
  },
  "cred-teardown-pm-lens": {
    "sections": [
      {
        "heading": "CRED built trust with India's top 1%. Two-thirds of them still don't pay for anything.",
        "points": [
          "PRODUCT TEARDOWN · INDIA FINTECH · AUGUST 2026",
          "FY25 revenue hit ₹2,735 Cr and operating losses fell 51%, but the RBI just removed the bill-payment hook that built CRED's user base in the first place."
        ]
      },
      {
        "heading": "THE PRODUCT BETS",
        "points": [
          "01 Bill payment as the trust wedge: CRED paid users to pay their credit card bills on time, buying a habit loop with a spend-worthy audience before it had a business model.",
          "02 Lending as the real engine: CRED Cash and CRED Mint turned that trust into underwriting: lending, payments and insurance now make up over 90% of revenue.",
          "03 CRED Pay as a merchant channel: Selling access to premium members, not to more members: merchant-side CRED Pay transactions grew 254% in FY25.",
          "04 Widening past the top 1%: India's pool of 750+ credit-score users tops out around 30 million, so CRED is now reaching for a broader, less-vetted credit base to keep growing."
        ]
      },
      {
        "heading": "PM VERDICT",
        "points": [
          "CRED's original hook, routing your credit card bill through its app, stopped being a moat the day RBI mandated BBPS for card bill payments in July 2025. What's left is a member base that trusts CRED more than it pays it: two out of three monthly users still generate no revenue. The highest-leverage roadmap item isn't chasing UPI share against PhonePe, a volume game CRED cannot win at 0.8% share. It's closing that monetization gap on the members already inside the app."
        ]
      }
    ],
    "metrics": [
      {
        "label": "FY25 revenue (+16% YoY)",
        "value": "₹2,735 Cr"
      },
      {
        "label": "FY25 operating loss (−51% YoY)",
        "value": "₹298 Cr"
      },
      {
        "label": "Monthly transacting users (+14.5% YoY)",
        "value": "1.26 Cr"
      },
      {
        "label": "Latest valuation (down from $6.4B)",
        "value": "$3.5B"
      },
      {
        "label": "Transactions per user, per month (+34% YoY)",
        "value": "14.4"
      },
      {
        "label": "Share of MTUs that pay for anything, per CEO Kunal Shah",
        "value": "1/3"
      },
      {
        "label": "Share of UPI transaction volume (vs PhonePe's 46%)",
        "value": "0.8%"
      },
      {
        "label": "Growth in CRED Pay merchant transactions",
        "value": "+254%"
      }
    ],
    "sources": [
      "Sources: Entrackr, YourStory, Business Standard, GrowthX, Forbes India · FY25 figures as reported"
    ]
  },
  "duolingo-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Duolingo won the AI-first bet on usage. It's still losing the AI-first bet on trust.",
        "points": [
          "PRODUCT TEARDOWN · CONSUMER EDTECH · SEPTEMBER 2026",
          "DAU is up 23% and revenue crossed $1B for the first time, right as the same AI strategy that unlocked that growth handed ChatGPT, Claude, and a $1B-valued rival named Speak the exact thing Duolingo used to own alone."
        ]
      },
      {
        "heading": "THE REFRAME",
        "points": [
          "Duolingo was never really selling language lessons.",
          "It was selling a habit loop, gamification, streaks, and social pressure, wrapped around content that happened to be language exercises.",
          "That's why the April 2025 \"AI-first\" memo landed as a betrayal rather than a roadmap update: users weren't defending human-written translations, they were defending the idea that a playful, communal ritual hadn't quietly become an automated content farm.",
          "Von Ahn later admitted the memo \"did not give enough context,\" but the deeper issue wasn't messaging.",
          "It's that AI genuinely can produce course content at a volume and cost humans can't match, which is exactly why competitors and free tools can now do the same thing to Duolingo that Duolingo did to Rosetta Stone."
        ]
      },
      {
        "heading": "WHAT A PM THERE SHIPS NEXT",
        "points": [
          "The usage numbers say the habit loop still works better than any AI chatbot's cold interface.",
          "The stock and the backlash say the market no longer believes the moat is durable, because ChatGPT and Claude can produce a personalized lesson plan for free, and Speak already raised $78M betting AI conversation practice beats gamified drills for anyone past absolute beginner.",
          "The next roadmap bet isn't more AI content, Duolingo already won that argument on volume.",
          "It's proving the habit loop and social layer, streaks, leaderboards, real course design taste, are still worth paying for once a free AI tutor is one tab away.",
          "That's a retention and pricing-power question, not a content-generation one, and right now the company's own numbers don't yet answer it."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Q2 2026 daily active users, up 23% YoY",
        "value": "58.7M"
      },
      {
        "label": "Q2 2026 revenue, up 18% YoY; subscription revenue up 22.5%",
        "value": "$298.5M"
      },
      {
        "label": "Paid subscribers, up 17% YoY, against 140.6M monthly actives — roughly a 9% paid conversion",
        "value": "12.7M"
      },
      {
        "label": "New AI-generated course configurations shipped in early 2025 alone — versus 12 years to build the first 100",
        "value": "148"
      },
      {
        "label": "DUOL stock versus its 2025 peak, even after the growth beat, as investors price in margin and trust risk",
        "value": "-51%"
      },
      {
        "label": "Share of language-learning-app usage Duolingo holds worldwide — the moat AI competitors are now aiming at directly",
        "value": "60%"
      }
    ],
    "sources": [
      "Sources: Duolingo Q2 2026 shareholder letter and earnings coverage (Yahoo Finance, Tradune, BigGo Finance); TIKR and GuruFocus stock coverage; Business of Apps market-share data; Washington Post and HR Dive on the 2025 AI-first backlash"
    ]
  },
  "etsy-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Etsy’s revenue grew 10.9% on 8.8% more sales. Ads closed the gap, and buyers grew 1%.",
        "points": [
          "PRODUCT TEARDOWN - ONLINE MARKETPLACE - NOVEMBER 2026",
          "Q3 sales (GMS) were $2.65B and the take rate rose 50 bps to 26.2%. Advertising added $30.9M, active buyers grew 1.0% to 87.5M, and Q4 GMS guidance of 5% to 7% sits below Q3's 8.8%."
        ]
      },
      {
        "heading": "Money per sale is rising faster than buyers.",
        "points": [
          "Year-over-year growth, Q3 2026",
          "Active buyers: 1.0%",
          "GMS per buyer (trailing 12 mo.): 3.9%",
          "Active sellers: 6.5%",
          "GMS: 8.8%",
          "Revenue: 10.9%",
          "Services revenue: 15.0%",
          "Marketing expense (our math): 19.4%",
          "Q4 GMS guide, midpoint: 6% (5% to 7%)",
          "Marketing expense was $207.0M against $173.4M. GMS per buyer is a trailing-twelve-month figure ($126). Other bars are Q3 against Q3 2025. Continuing operations, Etsy marketplace only."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Put ads on top of the take rate: Etsy Ads drove the take rate up, and most of that revenue comes from sellers under $100,000 in annual GMS. Etsy says \"We only deploy a portion of sellers' ad budgets today.\"",
          "Rank for what happens after the click: Search now weighs value and expected post-purchase experience, not only click or conversion odds. Personalization added about 2 points to annualized GMS growth.",
          "Meet shoppers where AI sends them: Etsy calls gen AI shopping platforms an increasingly important discovery channel with high-intent arrivals. It is testing a Gifting Assistant for buyers and an AI assistant for sellers.",
          "Shrink to the marketplace: Depop was sold on July 30, 2026, with an $839.7M gain booked in discontinued operations. Etsy bought back about $394.6M of stock in Q3."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Growth mix: Buyers grew 1.0% while GMS grew 8.8%. Growth leans on spend per buyer (up 3.9% to $126) and a higher take rate, not on a bigger buyer base.",
          "Ad dependence: Advertising added $30.9M, more than the $29.3M total rise in services revenue, so other services were net lower (our math).",
          "Spend outpacing revenue: Marketing expense grew 19.4% against revenue growth of 10.9% (our math from the income statement).",
          "Guidance slows: Q4 GMS is guided to $3.46B to $3.52B, up 5% to 7%. The Q4 take rate is guided to about 25.6%, below Q3's 26.2%."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "Etsy is earning more from the sellers it already has faster than it is adding buyers. The ad engine works: services revenue is up 15% and the take rate is up 50 bps. The risk is that revenue growth rests on 1% buyer growth and on sellers continuing to fund ads while Q4 guidance has GMS slowing to 5% to 7%. The open question is whether better ranking and AI discovery add buyers fast enough to keep ad budgets paying back.",
          "Ad return by seller size, under versus over $100K GMS: do small sellers' ad dollars pay back in attributed sales?",
          "Source of the 540,000 sequential buyer gain: search, the app, or AI shopping referrals.",
          "Habitual buyer count and purchase frequency, which the letter says rose modestly from Q2 without giving a count."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Take rate at Sep 30, 2026, up from 25.7% a year earlier. Etsy says the rise came mainly from Etsy Ads.",
        "value": "26.2%"
      },
      {
        "label": "Advertising revenue added in Q3, mostly higher Etsy Ads click volume. All services revenue rose $29.3M (our math).",
        "value": "+$30.9M"
      },
      {
        "label": "Growth in active buyers to 87.5M, about 540,000 more than Q2. Etsy calls it the first year-over-year gain in two years.",
        "value": "1.0%"
      }
    ],
    "sources": [
      "Sources: Etsy Q3 2026 shareholder letter (Form 8-K) and Q3 2026 Form 10-Q, quarter ended September 30, 2026. Q4 and full-year guidance from the shareholder letter. \"Our math\" marks figures computed from company-reported inputs. Figures are continuing operations (Etsy marketplace only)."
    ]
  },
  "figma-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Figma’s AI usage keeps climbing. Its net dollar retention fell 8 points in two quarters.",
        "points": [
          "PRODUCT TEARDOWN - B2B DESIGN SOFTWARE - NOVEMBER 2026",
          "Revenue grew 43% to $391.4M, yet net dollar retention slid from 139% to 131% and guidance implies 33% growth next quarter. Figma repriced AI credits in August and covered the agent's inference costs, which weighed on gross margin."
        ]
      },
      {
        "heading": "Usage is up. The money is lagging.",
        "points": [
          "Net dollar retention: Q1 2026 139%, Q2 2026 136%, Q3 2026 131%",
          "Revenue growth, year over year: Q1 2026 46%, Q2 2026 48%, Q3 2026 43%, Q4 guide 33% at midpoint",
          "Net new customers above $10K ARR (our math): Q2 2026 +746, Q3 2026 +602",
          "Totals went from 15,218 (Q1) to 15,964 (Q2) to 16,566 (Q3). Customers above $100K ARR went from 1,635 to 1,717 in Q3. Meanwhile, as of Oct 31, 65% of customers above $10K ARR used the Figma agent weekly and over 80% consumed AI credits weekly."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Add a second meter next to the seat: The Figma agent went generally available on Oct 6, and weekly AI credit consumption rose 2.5x (excluding beta). In August, Figma repriced credits so each add-on includes more of them.",
          "Meet designers where the code is: The Figma MCP server has about 1M weekly active users and is the fastest-growing product by that measure. Usage grew 3x quarter over quarter and it drives 5% of credit consumption.",
          "Make each AI message cheaper: The share of work run on Figma's own post-trained design model more than doubled between Jul 1 and Oct 31, and average cost per agent message fell.",
          "Win the big accounts first: Customers above $10K ARR are nearly 70% of ARR, up from 64% at the end of Q1 2025. About two-thirds of them added full seats versus their prior renewal."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Pricing before payback: More credits per add-on came in August, and NDR fell 5 points in Q3. Management says the pricing and packaging changes \"may act as near-term financial headwinds\" (our read: the two are linked).",
          "Margin cost of adoption: Non-GAAP gross margin fell from 85% to 82% and free cash flow margin from 14% to 11% between Q2 and Q3, with inference covered ahead of general availability.",
          "Big-account adds slowed: Net new customers above $10K ARR fell from 746 to 602, and above $100K ARR from 110 to 82 (our math from reported totals).",
          "Profit quality: GAAP operating loss was $119.2M against non-GAAP operating income of $47.0M. Stock-based compensation was $158.6M in the quarter."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "Figma is turning a seat business into a seat plus consumption business, and it is paying for adoption first. The usage numbers back the bet: 65% weekly agent use and over 80% weekly credit use among large customers. The risk is that revenue trails usage. NDR is 8 points below Q1 and guidance has growth slowing to 33%, so the open question is whether higher credit allowances turn into larger renewals before the repricing laps.",
          "NDR split into seat expansion, plan upgrades and AI credits, to see which part is slowing.",
          "Credits consumed per customer and revenue per credit, by cohort, to test whether the bigger allowance converts to larger add-on renewals.",
          "Agent gross margin with and without the inference cost Figma chose to cover."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Net dollar retention at Sep 30, 2026, down from 136% in Q2 and 139% in Q1. Still the fifth straight quarter above 130%.",
        "value": "131%"
      },
      {
        "label": "Q4 revenue growth implied by the guidance midpoint ($402M to $404M), after 48% in Q2 and 43% in Q3.",
        "value": "33%"
      },
      {
        "label": "Non-GAAP gross margin, down from 85% in Q2. Management chose to cover agent inference costs ahead of general availability.",
        "value": "82%"
      }
    ],
    "sources": [
      "Sources: Figma Q1, Q2 and Q3 2026 earnings releases (May 14, Aug 5 and Nov 4, 2026); Q3 2026 Form 10-Q; Q3 2026 prepared remarks. \"Our math\" marks figures computed from company-reported inputs. Quarter ended September 30, 2026."
    ]
  },
  "groww-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Groww Has Twice Zerodha’s Users. Zerodha Still Makes More Money.",
        "points": [
          "COMPANY TEARDOWN",
          "Groww overtook Zerodha to become India's largest broker by active clients, but the gap between the two companies' monetization reveals very different bets on who a retail investor actually is."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "01 Mutual funds and SIPs as the low-friction front door, then cross-sell into stocks, F&O, and now lending and credit.",
          "02 Radical UI simplicity aimed at first-time, non-metro investors — the segment a more technical, terminal-style broker underserves.",
          "03 Expanding into an all-in-one financial app (loans, credit) rather than staying a pure brokerage."
        ]
      },
      {
        "heading": "THE PM READ",
        "points": [
          "Groww optimized for reach over revenue per user.",
          "The open question after its IPO is whether it can lift ARPU from a mass-market base without adding friction to the simplicity that won that base in the first place."
        ]
      }
    ],
    "metrics": [
      {
        "label": "FY25 revenue",
        "value": "Rs 3,902 Cr"
      },
      {
        "label": "FY25 net profit",
        "value": "Rs 1,824 Cr"
      },
      {
        "label": "Active NSE clients, March 2025 — up 36% YoY",
        "value": "1.29 Cr"
      },
      {
        "label": "NSE active-client market share, up from 23.28%",
        "value": "26.26%"
      },
      {
        "label": "Share price pop on market debut",
        "value": "+30%"
      },
      {
        "label": "Valuation at IPO market debut",
        "value": "~$8.9B"
      }
    ],
    "sources": [
      "Sources: Business Standard, Screener.in, ts2.tech — FY25 filings and NSE active-client data"
    ]
  },
  "indiamart-teardown-pm-lens": {
    "sections": [
      {
        "heading": "IndiaMART earns more from fewer sellers. Its cheapest tier keeps leaving, so it is holding back on new ones.",
        "points": [
          "PRODUCT TEARDOWN - B2B MARKETPLACE - DECEMBER 2026",
          "Standalone revenue rose 8% to ₹389 crore in the September 2026 quarter. Paying suppliers fell to 217,000 from 222,000 a year earlier."
        ]
      },
      {
        "heading": "Money up, activity down.",
        "points": [
          "Change from Q2 FY26 to Q2 FY27",
          "Deferred revenue (standalone): up 14% to ₹1,863 Cr",
          "Revenue (standalone): up 8% to ₹389 Cr",
          "Supplier storefronts: up 4% to 8.9M",
          "Paying suppliers: down 2% to 217K",
          "Unique business enquiries: down about 13%, 31M to 27M",
          "Bar length shows the size of the change, colour shows direction. Enquiry change is our math from 31M and 27M. Consolidated revenue, including the Busy accounting business, rose 10% to ₹429 Cr."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Serve the top tiers well: Better lead detail, city-level matching and fewer sellers per buyer. The CEO said most of the benefit went to Gold and Platinum, who use leads the most.",
          "Keep the data behind a login: IndiaMART stopped showing some proprietary information to search engines and AI models, and accepts losing some enquiries for it.",
          "Buy the demand that counts: Ad spend is near ₹10 Cr a quarter, aimed at the top quarter of categories. Roughly 10% of traffic now arrives this way.",
          "Move closer to the sale: Buyer protection up to ₹5 lakh on eligible purchases, early credit pilots, and Busy accounting revenue up 27% to ₹37 Cr."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Entry-tier churn: About 7% a month for monthly Silver and 4% for annual Silver, against about 1% for Gold and Platinum (stated in October 2025).",
          "Buyer demand: The CEO put enquiries 10% to 15% below their best levels, citing AI Overviews in Google and the company's own login walls.",
          "No volume engine: The paying base has been broadly flat for two years, and the CEO said Gold and Platinum numbers are stagnant too.",
          "Not disclosed: Current Silver churn and exact supplier counts by tier. The CEO gives no date for improvement."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "The hard thing to copy is years of buyer intent matched to 8.9 million storefronts. The weak point is the first paid year, where too many small sellers do not stay long enough to upgrade. A 40% standalone EBITDA margin, above the 33% long-term guide, partly reflects holding back sales spend. The next thing to ship is a fit score at sign-up: sell Silver where a city and category have enough real enquiries, and tell the seller what to expect in the first 30 days.",
          "Silver churn by sign-up month, city and category.",
          "Enquiries received and answered in the first 30 days, against renewal.",
          "How much enquiry loss comes from login walls and how much from AI answers."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Standalone revenue in Q2 FY27, up 8%. The company credits better realisation from paying suppliers.",
        "value": "₹389 Cr"
      },
      {
        "label": "Net change in paying suppliers in the quarter. A year earlier it added about 2,800, excluding a one-off.",
        "value": "-615"
      },
      {
        "label": "Share of revenue from Gold and Platinum suppliers, who are about 50% of paying customers.",
        "value": "75%"
      }
    ],
    "sources": [
      "Sources: IndiaMART press release on Q2 FY27 results (Oct 27, 2026); Q2 FY27 earnings call transcript (Oct 27, 2026); Q2 FY26 earnings call transcript (Oct 17, 2025) for year-earlier figures and churn rates. All filed with BSE and NSE. \"Our math\" marks figures computed from reported inputs. Recommendations are our own."
    ]
  },
  "meesho-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Meesho never sold zero commission. It sold zero commission's marketing.",
        "points": [
          "PRODUCT TEARDOWN · INDIA SOCIAL COMMERCE · SEPTEMBER 2026",
          "961,000 sellers joined in a single year, chasing a 0% commission line that hides 15–22% in fees once shipping, returns, and ads are counted. The reframe worked. The unit economics are what's being tested now."
        ]
      },
      {
        "heading": "THE REFRAME",
        "points": [
          "Zero commission was never a pricing decision. It was a growth-loop decision: it recruited unbranded, first-time-online sellers at a rate (87% seller growth in a year) no commission-charging marketplace has matched. Amazon and Flipkart compete on selection. Meesho competed on who was even allowed to sell."
        ]
      },
      {
        "heading": "WHAT A PM THERE SHIPS NEXT",
        "points": [
          "The flywheel is real and still spinning. What isn't proven yet is whether the take rate collected through shipping, returns, and ads, instead of commission, is large enough to close a ₹1,200 Cr-plus annual loss before public-market patience runs out. The company that undercut every rival on the headline number now has to win on the number underneath it: revenue per seller, not sellers acquired."
        ]
      }
    ],
    "metrics": [
      {
        "label": "FY26 revenue, up 34.5% YoY from ₹9,390 Cr in FY25",
        "value": "₹12,626 Cr"
      },
      {
        "label": "FY26 GMV. NMV ₹41,560 Cr, up 39% YoY",
        "value": "₹70,710 Cr"
      },
      {
        "label": "Sellers on the platform, up 87% YoY",
        "value": "961,000"
      },
      {
        "label": "Annual transacting users, up 33% YoY",
        "value": "264M"
      },
      {
        "label": "FY26 net loss, narrowed from ₹1,454 Cr in FY25",
        "value": "₹1,209 Cr"
      },
      {
        "label": "Real seller deductions behind the \"0% commission\" line, via shipping, collection, return, and platform fees",
        "value": "15–22%"
      }
    ],
    "sources": [
      "Sources: Meesho FY26 results (Medianama, Indian Startup News, Deccan Herald), cross-checked against Meesho's published seller fee schedule"
    ]
  },
  "razorpay-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Razorpay never sold a payment gateway. It sold a checkout page developers didn’t have to argue with finance about.",
        "points": [
          "PRODUCT TEARDOWN · INDIA FINTECH INFRASTRUCTURE · OCTOBER 2026",
          "55% of India's online payment gateway market and ₹3,783 Cr in FY25 revenue (up 65% YoY) — built on being the integration a developer picks before legal or finance gets a vote."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Developer experience as the sales motion: A working integration in minutes, documentation written for the person actually implementing it, not the person signing the contract. The buyer and the user are the same person on day one.",
          "One API, every rail: Cards, UPI, netbanking, wallets, and EMI behind a single integration, so a startup never has to re-platform as it scales from its first ten transactions to its ten-millionth.",
          "Horizontal expansion into adjacent workflows: Payroll (RazorpayX), lending, and vendor payouts bolted onto the same merchant relationship, turning a single integration into a multi-product account before a competitor gets a second look.",
          "EBITDA-positive core, before the IPO story needed it: The core payments business turned EBITDA positive in FY25 — the group net loss of ₹1,209 Cr is a one-time reverse-flip tax and ESOP charge, not operating burn, a distinction that matters to anyone reading the FY25 numbers at face value."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "UPI success rates: PhonePe's payment gateway claims 20-40% higher UPI success rates — a real performance gap on India's dominant payment rail, not just a pricing fight.",
          "Pricing: Razorpay's 2% platform fee sits above Cashfree's 1.95% and PhonePe/Paytm's 1.99% — the DX premium is explicit, not hidden.",
          "Payout-heavy marketplaces: Cashfree is the default pick for bulk vendor disbursals and fast settlement, a workflow Razorpay's horizontal bets only partly cover.",
          "Switching cost: A payment gateway integration is genuinely sticky once live, but every competitor above ships the same core rails — the lock-in is habit and integration cost, not a feature no one else has."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "Razorpay's moat was never the payment rails themselves — every competitor on this page processes the same UPI, cards, and netbanking.",
          "The moat is how fast a developer forgets they're integrating a payment gateway at all.",
          "That bet paid off handsomely enough to reach 55% share and an EBITDA-positive core.",
          "But it's a moat built on experience, not infrastructure, and PhonePe's UPI success-rate numbers show the first real crack: a rail-level performance gap a developer-experience advantage can't fully paper over.",
          "The next roadmap bet isn't another adjacent product.",
          "It's closing that reliability gap on the rail that now carries most of India's transaction volume."
        ]
      }
    ],
    "metrics": [
      {
        "label": "FY25 revenue, up 65% YoY from ₹2,296 Cr",
        "value": "₹3,783 Cr"
      },
      {
        "label": "Share of India's online payment gateway market",
        "value": "~55%"
      },
      {
        "label": "Annual total payment volume across 12M+ merchants",
        "value": "$180B"
      }
    ],
    "sources": [
      "Sources: Medianama FY25 revenue report · Inc42 financials · coinlaw.io valuation tracker · industry payment-gateway comparisons (Oct 2026)"
    ]
  },
  "robinhood-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Event contracts added $146M. Robinhood’s whole revenue grew $150M. States are now closing the sports tap.",
        "points": [
          "PRODUCT TEARDOWN - RETAIL BROKERAGE - DECEMBER 2026",
          "Q3 net revenue was $1.42B, up 12%. Event contracts reached $173M, more than equities or crypto, and about 70% of contract volume was sports. Robinhood has stopped offering new sports contracts in Nevada, Michigan and Ohio."
        ]
      },
      {
        "heading": "One new line carried the year’s growth.",
        "points": [
          "Q3 2026 revenue by line, with change from Q3 2025",
          "Net interest: $415M, down 9%",
          "Options: $399M, up 31%",
          "Event contracts: $173M, over 6x",
          "Other revenues: $142M, up 61%",
          "Equities: $121M, up 41%",
          "Crypto: $120M, down 55%",
          "Total net revenues: $1,424M against $1,274M. Excluding event contracts, revenue rose just $4M (our math). Smaller transaction items are not shown. Net income fell 14% to $476M."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Own the exchange: Rothera, a joint venture with Susquehanna, passed $100M in annualized revenue in its first full quarter. Management plans to move most flow off competing venues by year end or early next year.",
          "Widen beyond sports: Non-sports contracts doubled their share to about 30%. The CEO said Robinhood is investing more in them, including company KPI, crypto and commodity contracts.",
          "Sell to the existing base: 28.7M funded customers and 5.2M Gold subscribers (up 34%) already hold accounts. In October they traded 5.9B event contracts, up 136% on a year earlier.",
          "Fight it in court: Robinhood has sued to block state enforcement and has conditionally asked the Supreme Court to review the Ninth Circuit's Nevada ruling."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "State by state: New sports contracts stopped in Nevada (Dec 1, 2025), Michigan (Sep 9, 2026, open positions closed by Oct 9) and Ohio (by Nov 2, 2026).",
          "Split courts: The Third Circuit sided with Kalshi in April. The Ninth (August) and Sixth (September) went the other way.",
          "Federal cover: On Dec 4 the CFTC finalised a rule that treats sports as gaming without a blanket ban. The same day, a Utah judge refused its bid to stop state enforcement.",
          "Not disclosed: Robinhood does not report event contract revenue by state or for sports alone, so the revenue at risk cannot be sized from filings."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "Robinhood found a product its users took to fast and put it in an app they already had. The weak point is that availability is decided outside the company, one state and one court at a time. The roadmap answer is to make non-sports contracts a habit before more states close, and to earn more of each trade through Rothera. What is still unproven is whether people will trade company KPIs and commodities the way they trade Sunday games.",
          "Revenue and active traders by state, split sports and non-sports.",
          "Do users who lose sports access stay, deposit less, or switch to other contracts?",
          "Retention of non-sports traders compared with sports traders at 30 and 90 days."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Event contract revenue in Q3 2026, up from $27M a year earlier.",
        "value": "$173M"
      },
      {
        "label": "Contracts traded in Q3, which works out to about 1.05 cents of revenue per contract (our math).",
        "value": "16.4B"
      },
      {
        "label": "Share of Q3 contract volume in sports. Management put non-sports at about 30%, up from 15% in Q2.",
        "value": "~70%"
      }
    ],
    "sources": [
      "Sources: Robinhood Q3 2026 results (Form 8-K and 8-K/A) and Form 10-Q for the quarter ended September 30, 2026; October 2026 operating data (Nov 12); Q3 2026 earnings call (sports mix, flow plans); Michigan Gaming Control Board (Sep 9); Finance Magnates on the CFTC rule and The Salt Lake Tribune on the Utah ruling (Dec 4-5); The Inference on the Sixth Circuit ruling. \"Our math\" marks figures computed from reported inputs."
    ]
  },
  "shopify-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Shopify is sold as software. 78% of its revenue comes from merchant solutions.",
        "points": [
          "PRODUCT TEARDOWN - COMMERCE SOFTWARE - NOVEMBER 2026",
          "$3.74B in Q3 revenue on $119.1B of GMV is a 3.14% take. Merchant solutions grew 35% against 20% for subscriptions, and it earns a 38.5% gross margin against 79.1%."
        ]
      },
      {
        "heading": "Subscription versus merchant solutions",
        "points": [
          "Q3 revenue ($3.74B): 22%, Merchant solutions 78%",
          "Q3 gross profit ($1.78B): Subs 37%, Merchant solutions 63%",
          "Subscription solutions: $836M revenue, up 20%. Merchant solutions: $2,906M, up 35%. Segment gross profit is revenue minus cost of revenue from the 10-Q ($661M and $1,120M, our math). MRR is $230M, up from $193M a year earlier (about 19%)."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Be the checkout, not only the store: Payments penetration reached 68%, up 3 points, and Shop Pay GMV grew 50% (CFO, Q3 call). Payments is the line the merchant solutions revenue rides on.",
          "Make agents a front door: AI traffic rose 2.6x and AI-attributed orders 3.3x year over year, and shoppers from AI channels convert 64% more often (Finkelstein). Shop Pay is now a wallet for agents.",
          "Add surfaces: offline and B2B: Offline GMV grew 30% and B2B GMV 74%. 55% of merchants adding point of sale were new to Shopify (CFO).",
          "Sidekick as a merchant growth tool: Sidekick created about two-thirds of Shopify flows in Q3. Cost per conversation fell 28% while merchant conversations rose 14%."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Growth mix: The faster line is the lower margin one. Merchant solutions grew 35% at a 38.5% gross margin, while subscriptions grew 20% at 79.1%, so growth dilutes the blend.",
          "AI cost on the sticky line: Subscription cost of revenue rose about 37% against revenue up about 20%. Management says it is trying to drive usage on Sidekick, so the cost grows with success.",
          "Who owns the shopper: Finkelstein calls the agent \"this new front door.\" If agents own the question, Shopify supplies the wallet and catalog but may not own the relationship (our read).",
          "Enterprise pace: Finkelstein acknowledged that \"it takes longer to bring enterprise merchant to migrate on.\" Large brands may be the slowest segment to win (our read)."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "Shopify's subscription is the front door and its merchant solutions line is the business. Every bet on the roadmap (checkout, agents, point of sale, B2B) adds volume to the second line, which fits revenue growing 32% against 29% for GMV. The risk is that the line carrying growth earns a 38.5% margin while the line carrying the margin is the one absorbing AI cost.",
          "Payments penetration by merchant size, to see whether enterprise brands adopt it as fast as small ones.",
          "Share of agent-originated orders that check out through Shop Pay.",
          "Subscription gross margin with and without Sidekick spend, and merchant retention by cohort."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Share of Q3 revenue from merchant solutions: $2,906M of $3,742M (company-reported inputs, our math).",
        "value": "77.7%"
      },
      {
        "label": "Revenue as a share of GMV: $3,742M on $119.1B. Revenue grew 32%, GMV 29%.",
        "value": "3.14%"
      },
      {
        "label": "Subscription gross margin, down from 81.7%. The CFO said incremental AI spend on Sidekick compressed it.",
        "value": "79.1%"
      }
    ],
    "sources": [
      "Sources: Shopify Q3 2026 results (Form 8-K Exhibit 99.1, November 3, 2026); Shopify Q3 2026 Form 10-Q segment cost of revenue; Q3 2026 earnings call transcript (Motley Fool). \"Our math\" marks figures computed from company-reported inputs. Quarter ended September 30, 2026."
    ]
  },
  "spotify-teardown-pm-lens": {
    "sections": [
      {
        "heading": "63% of Spotify’s users are free. Its premium growth now leans on charging the rest more.",
        "points": [
          "PRODUCT TEARDOWN - CONSUMER AUDIO - NOVEMBER 2026",
          "788M monthly users, 306M paying, €4.97B in quarterly revenue at a 33.0% gross margin. Subscribers grew 9% and premium ARPU grew 9.3%, so price is carrying about half of premium growth."
        ]
      },
      {
        "heading": "Users versus revenue",
        "points": [
          "Users (788M): Ad-supported 63%, Other 37%",
          "Revenue (€4.97B): 10%, Premium 90%",
          "Ad-supported: €482M revenue from 499M users, about €0.32 per user per month (our math). Premium: €4,487M revenue from 306M subscribers. The 37% of users outside the ad-supported tier is 788M minus 499M (our math)."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Price is a product lever: Premium ARPU rose 9.3% on price increase benefits while subscribers grew 9%. Q4 guidance of €5.2B revenue and 316M subscribers asks for both to keep working.",
          "Give the paid plan more to justify the price: Audiobooks go from 22 markets to more than 180 by the end of 2026, with 350,000+ titles in 120+ languages. A bigger bundle makes the next price rise easier to defend (our read).",
          "A second revenue line on podcasts: Creator Memberships are live in 34 markets, letting podcasters sell paid memberships to fans. Ads and subscriptions are no longer the only ways a show earns on the platform.",
          "Own the taste graph, rent the front door: A Taste Profile beta lets US Premium users edit what the algorithm believes about them, while Spotify plugs into AI agents such as Muse. Recommendations stay Spotify's; the question asked may not."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "Free-tier yield: Ad-supported users grew 12% while ad revenue grew 10%, so revenue per free user slipped about 2% (our math). The free tier is growing faster than it earns.",
          "Margin ceiling: Gross margin is 33.0%. Ad-supported sits at 18.7%, so growing the free tier faster than the paid tier pulls the blend toward the lower number.",
          "Price versus subscribers: Half of premium growth is ARPU, driven by price. Subscriber growth of 9% is the number to watch if prices keep rising.",
          "Spend outrunning cash: Operating expenses rose 26% (19% excluding currency and social charges), on marketing and cloud and AI spend. Free cash flow fell 9% to €735M."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "The free tier is a funnel that earns about €0.32 a month per user, and the growth engine has shifted to charging the paying base more. That works until it shows up in subscriber growth. The roadmap bets (audiobooks, memberships, agent integrations) are all attempts to make the paid plan worth the price before the price lever runs out.",
          "Free-to-paid conversion by signup cohort, not the blended 39% (306M subscribers over 788M users).",
          "Churn in the 60 days after each price increase, by market.",
          "Whether audiobook users churn less than music-only users."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Share of monthly users on the ad-supported tier: 499M of 788M (company-reported inputs, our math).",
        "value": "63%"
      },
      {
        "label": "Premium ARPU per month, up 9.3% year over year. The filing credits price increases, partly offset by market mix.",
        "value": "€4.95"
      },
      {
        "label": "Gross margin. Premium runs at 34.5%, ad-supported at 18.7%. Both are company-reported.",
        "value": "33.0%"
      }
    ],
    "sources": [
      "Sources: Spotify Q3 2026 results (Form 6-K, Exhibit 99.1, filed with the SEC); The Wrap and Hypebot Q3 2026 coverage for Taste Profile, Muse and Partner Program details. \"Our math\" marks figures computed from company-reported inputs. Quarter ended September 30, 2026."
    ]
  },
  "zepto-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Zepto doubled revenue on 11% more dark stores. It still loses ₹79 an order.",
        "points": [
          "PRODUCT TEARDOWN - INDIA QUICK COMMERCE - NOVEMBER 2026",
          "FY26 revenue rose 104% to ₹22,624 Cr, yet the net loss grew 26% to ₹5,905 Cr. Orders per store per day rose 50%, and the adjusted EBITDA loss per order fell from ₹136 to ₹79."
        ]
      },
      {
        "heading": "Growth came from fuller stores, not more stores",
        "points": [
          "Revenue from operations: +104%",
          "Total orders: +93%",
          "Orders per store per day: +50%",
          "Net loss: +26%",
          "Dark stores: +11%",
          "FY26 (year to March 2026) against FY25. Revenue ₹11,110 Cr to ₹22,624 Cr. Net loss about ₹4,700 Cr to ₹5,905 Cr. Adjusted EBITDA margin improved from -35.6% to -20.3%."
        ]
      },
      {
        "heading": "The product bets",
        "points": [
          "Fill the stores it already has: Each store handled 2,140 orders a day, up from 1,425. The adjusted EBITDA loss per order fell 42% over the same year.",
          "Make advertisers pay for the shelf: Ad revenue grew 2.5x while orders grew 1.9x, so each order carries more ad income than a year ago. Ad spend by Zepto itself was ₹1,389 Cr.",
          "Raise how often people order: Annual transacting users rose 25% to 48.0M, but orders rose 93%. Orders per user went from about 8.7 to 13.3 a year (our math).",
          "Sell services on top of goods: Services brought in ₹5,022 Cr, 22% of operating revenue, from warehousing and last-mile charges, platform and subscription fees, and advertising."
        ]
      },
      {
        "heading": "Where the moat is thin",
        "points": [
          "The loss still grows: The per-order loss fell 42%, but orders nearly doubled, so the net loss rose 26% and the adjusted EBITDA loss rose 11.5% to ₹5,042 Cr.",
          "Cash sets the clock: Cash and investments were ₹5,681 Cr against a FY26 free cash flow of -₹4,330 Cr, about 1.3 years at that burn (our math). The filing proposes a ₹8,010 Cr fresh issue.",
          "A profitable rival: Blinkit posted a Q2 FY27 adjusted EBITDA of ₹184 Cr on 2,751 stores. Periods differ, but it shows scale can pay.",
          "Speed is easy to match: The filing names six rivals: Blinkit, Instamart, Amazon Now, Flipkart Minutes, BigBasket and JioMart. Fast delivery alone will not separate Zepto from them (our read)."
        ]
      },
      {
        "heading": "The PM lens verdict",
        "points": [
          "The lever that is working is more orders from each store, not more stores. Zepto cut the per-order loss by 42% in a year, and ad revenue grew faster than orders. The risk is that growth still outruns the improvement, so the loss grew 26% with roughly 1.3 years of cash at the FY26 burn and a rival already profitable at scale.",
          "Adjusted EBITDA per order against orders per store per day, quarter by quarter, to find where the curve flattens.",
          "Ad revenue as a share of orders, to see whether ads can close the margin gap on their own.",
          "Orders per transacting user and repeat share by cohort, to test whether the habit is deepening."
        ]
      }
    ],
    "metrics": [
      {
        "label": "Orders per store per day, from 1,425 to 2,140. Dark stores grew 11% (1,029 to 1,139) while orders grew 93% (332M to 640M).",
        "value": "+50%"
      },
      {
        "label": "Adjusted EBITDA per order in FY26, from -₹136 in FY25. The Q4 FY26 figure was -₹59.4.",
        "value": "-₹79"
      },
      {
        "label": "Advertising revenue, up 2.5x from ₹651 Cr. It is 7.2% of operating revenue (our math).",
        "value": "₹1,636 Cr"
      }
    ],
    "sources": [
      "Sources: Zepto updated DRHP (filed June 2026) as reported by Inc42 (June 9, 2026), Today's Startup News (June 10, 2026) and Newboard's DRHP data table; Blinkit Q2 FY27 as reported by Business Standard and Indian Startup News (October 22, 2026). \"Our math\" marks figures computed from reported inputs. Zepto's fiscal year ends March 31, so FY26 is the year to March 2026."
    ]
  },
  "zerodha-teardown-pm-lens": {
    "sections": [
      {
        "heading": "Zerodha never sold trading. It sold the absence of a salesperson.",
        "points": [
          "PRODUCT TEARDOWN · INDIA FINTECH · AUGUST 2026",
          "India's largest stockbroker by profit, built with zero venture capital, now defending its moat as pricing stops being a differentiator."
        ]
      },
      {
        "heading": "THE CORE PRODUCT BETS",
        "points": [
          "Kite: In-house trading terminal, built for reliability during high-volatility spikes",
          "Coin: Commission-free direct mutual fund investing platform",
          "Varsity: Free investing education, 60+ modules — replaces the human advisor",
          "Rainmatter: Fintech seed fund — outsources feature velocity to founders"
        ]
      },
      {
        "heading": "PRICING THAT REMOVED THE CONFLICT OF INTEREST",
        "points": [
          "₹0 brokerage on equity delivery",
          "Flat ₹20 or 0.03% (whichever lower) elsewhere"
        ]
      },
      {
        "heading": "PM VERDICT",
        "points": [
          "The moat isn't price anymore — Groww matched it. It's trust and Varsity's decade-long education library. The fix: make Varsity the onboarding wedge for new investors, not a side reference library bolted onto Kite."
        ]
      }
    ],
    "metrics": [
      {
        "label": "External capital raised since founding in 2010 — started on ₹10 lakh personal capital",
        "value": "₹0"
      },
      {
        "label": "FY25 revenue, down 11.5% YoY on F&O regulatory tightening",
        "value": "₹8,847 Cr"
      },
      {
        "label": "FY25 net profit, down 23% YoY",
        "value": "₹4,237 Cr"
      },
      {
        "label": "Active clients FY25 — vs. Groww's ~13M",
        "value": "7.9M"
      }
    ],
    "sources": [
      "Sources: company FY25 filings, public reporting"
    ]
  }
};
