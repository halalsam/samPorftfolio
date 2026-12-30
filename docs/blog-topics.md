# Blog topics for samcode.in

Researched 30 Dec 2026 from web search results. There is no search-volume data here: "Competition" is a judgement from who already shows up, not a keyword score. Check volumes in Google Keyword Planner or Search Console before spending a week on any one post.

How they're picked: a new blog on a small site will struggle to beat big sites on broad terms. Each topic below is something Sam has built, so the post can hold details the pages already ranking don't have.

- **Client posts** bring people who might hire you.
- **Developer posts** bring traffic and links. Few of those readers will hire you.

## Write these first

| # | Title | Search it targets | Reader | Competition | Your proof |
|---|---|---|---|---|---|
| 1 | Medusa v2 + Strapi 5: two-way sync, self-hosted with Docker and Traefik | medusa strapi 5 sync, self host medusa v2 | Developer | Low: the search found no single guide covering all of it | 36X |
| 2 | Your coaching institute's own app: what to check before you pay for one | coaching institute app, classplus alternative | Client | Medium: mostly vendors writing about themselves | CK Darji |
| 3 | How to run a fair badminton club night without a peg board | badminton club rotation, peg board alternative | Client | Low to medium: results are app listings, few guides | CourtPilot |
| 4 | Freelancer or agency for your first app? How to choose, from a freelancer | freelancer vs agency for MVP | Client | High, but most pages are written by agencies | All projects |

## 1. Medusa v2 + Strapi 5, self-hosted
Medusa's own guide covers the sync. The only Traefik guide the search found is from 2023, before Medusa v2.
- Why run both: what lives in Medusa, what lives in Strapi
- Medusa to Strapi: event subscribers
- Strapi to Medusa: the webhook, and how to stop the two looping
- The nightly full sync, for when an event gets lost
- Docker Compose layout and Traefik routes
- Deploying with no downtime
- Link to: 36X case study

## 2. Your coaching institute's own app
- What students need, and what parents need (they differ)
- Ready-made platform or your own app: cost, control, time
- The question most people miss: whose developer account is the app published under? Competitors say Classplus publishes under its own. Confirm with Classplus before printing it.
- Protecting lectures and notes from screenshots
- What it costs to keep running after launch
- [NEED: your own price range, if you're happy to publish one]
- Link to: CK Darji case study

## 3. A fair badminton club night
- Why peg boards feel unfair: uneven court time, same partners, lopsided games
- What "fair" means: equal games, nobody sits out twice in a row, balanced teams
- A rotation you can run on paper tonight
- When software helps, with other apps named honestly (ePegboard, Badmatch, Kourt)
- What the CourtPilot simulations showed
- CourtPilot isn't live, so end on "ask me about it", not "download it"
- Link to: CourtPilot case study

## 4. Freelancer or agency?
- When an agency is the better choice (big scope, tight deadline, several people at once)
- When one person is better
- The real risk with a freelancer: what happens if they vanish? Code ownership, accounts in your name, handover
- Seven questions to ask before you pay anyone
- [NEED: how you handle handover and support]

## Write these next

| # | Title | Search it targets | Reader | Competition | Your proof |
|---|---|---|---|---|---|
| 5 | Razorpay in Medusa v2: UPI, cards and cash on delivery | medusa razorpay | Developer | Low: mostly plugin READMEs | 36X |
| 6 | Shopify or custom for a clothing brand in India? | shopify vs custom ecommerce india | Client | High | 36X |
| 7 | Why your car workshop shouldn't run on WhatsApp groups | garage management software india, digital job card | Client | Medium to high: software vendors | GarageFlow |
| 8 | Scrubbing video with the cursor: why I switched to 121 WebP frames | video scrubbing jitter, canvas image sequence | Developer | Medium: a strong Codrops article, mostly about scroll and not the cursor | prmpt |
| 9 | How to tell if a "good first issue" will ever get merged | good first issue, first open source contribution | Developer | High: GitHub and freeCodeCamp | FirstMerge |
| 10 | What it costs to run an app after launch | app maintenance cost | Client | Not checked | 36X, CK Darji |

Notes:
- **6:** be honest that Shopify suits most small brands. Published India prices disagree a lot, so use your own numbers.
- **7:** AllWheels, TTN Garage and GetAFix already sell this. Write about the mess and the fix, and don't claim GarageFlow is in use.
- **9:** use FirstMerge's data on how many tagged issues are already claimed. Nobody the search found had merge rates.

## Skip for now
"App development cost in India" is the obvious one, but the results are packed with near-identical agency posts. Cover cost inside 2, 6 and 10 instead.

## For the blog UI
Each post needs: title, slug, description (about 155 characters), published date, updated date, reader (client or developer), cover image, related case study, and a link to `/contact` at the end.

## Sources
- Medusa + Strapi: https://docs.medusajs.com/resources/integrations/guides/strapi/index.html.md
- Medusa + Razorpay plugin: https://github.com/SGFGOV/medusa-payment-plugins
- Coaching app costs (vendor): https://ecorpit.com/coaching-app-development-cost-in-india/
- Classplus accounts (competitor): https://www.edmingle.com/blog/classplus-alternatives
- Badminton: https://alternativeto.net/software/epegboard/about/ and https://play.google.com/store/apps/details?id=bad.match
- Freelancer vs agency: https://altar.io/agency-vs-freelancer-vs-vibe-coding/ and https://thisisglance.com/learning-centre/should-i-hire-freelancers-or-an-agency-for-my-mvp
- Shopify vs custom: https://prateeksha.com/blog/ecommerce-website-cost-india-2026
- Garage software: https://www.techjockey.com/detail/allwheels and https://www.softwaresuggest.com/getafix
- Frame sequences: https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/
- Good first issues: https://www.freecodecamp.org/news/how-to-find-good-first-issues-on-github
- App costs in India: https://www.goodfirms.co/blog/app-development-cost-india
