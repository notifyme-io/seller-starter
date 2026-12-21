# Zero-budget playbook

Free routes to the first customers, in the order this skill recommends them. All facts carry a source and the date checked (2026-12). Items marked "verify before relying on this" were not confirmed on the platform's own page. Not legal advice.

Shared rules: [guardrails.md](guardrails.md). The agent drafts; the merchant posts, sends and ships.

## Why free channels first

Public self-reports suggest stores that sell on day one almost always had an audience first (a list, a waitlist or a following), and stores without ads that eventually worked usually had "one specific channel finally compounding" (merchant comments, not statistics: https://www.reddit.com/r/shopify/comments/1ogg166/ and https://www.reddit.com/r/shopify/comments/1w9mnjy/). So the first job is to make sure people who could want the product can find it and hear about it, at no cost.

## 1. Audience and waitlist

Goal: a list of people who asked to hear from the store, with consent recorded.

- Add an email sign-up with a clear promise ("launch news and a first-order offer"). Record marketing consent. Region rules (US opt-out with unsubscribe and postal address; UK and EU opt-in; SMS needs prior express written consent) are in [guardrails.md](guardrails.md) G6. SMS stays off by default.
- Pre-launch: share a waitlist link in the merchant's own circles and communities they already belong to. Building in public (progress posts, behind the scenes) gives people a reason to join.
- Welcome flow and first-order offer: hand to the `lifecycle-flows` and `offers-and-discounts` skills.
- Friends and family: ask them to share, not to review. Their orders are excluded from channel numbers. If they ever leave a review, the connection must be disclosed (16 CFR 255.5, https://www.law.cornell.edu/cfr/text/16/255.5, checked 2026-12). The agent never writes reviews.

Agent can: draft the sign-up copy, the launch announcement and the welcome email outline. Merchant: publishes the form and sends.

## 2. Google free listings (Google & YouTube channel and Merchant Center)

- Install the free Google & YouTube sales channel. It syncs products, deals and shipping to Google Merchant Center (https://apps.shopify.com/google, checked 2026-12).
- Requirements: store not password protected, a payment provider, a refund policy and terms of service in the footer, visible contact information, a supported shipping country and currency, a Google account, and a Merchant Center account that is not a multi-client account. The domain claim is verified automatically. Source: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements (checked 2026-12).
- Once products are approved in Merchant Center they can appear in Google's free product listings. Merchants report this as a working no-ads route (https://www.reddit.com/r/shopify/comments/1ygmpu9/). Google's own free listings documentation was not checked in our research: verify before relying on this.
- Feed quality matters: clear titles, real descriptions, correct price and availability, brand or GTIN where you have them, matching landing page price. Merchant Center warns after products are disapproved, so check before submitting (https://www.reddit.com/r/shopify/comments/1y02e5g/).
- Find products a channel rejected: open the Google & YouTube channel's product status list or Merchant Center diagnostics. Do not use the search filter `product_publication_status:<id>-rejected`; on 2026-12-20 it was silently ignored and returned every product.

Agent can: check product data, list fixes, rewrite titles and descriptions as drafts for approval. Merchant: installs the channel, creates and links the Merchant Center account.

## 3. Niche communities (with disclosure)

- Find where the target buyer already talks: subreddits, Facebook groups, forums, Discord servers, local groups.
- Read each community's rules first. Many ban self-promotion or allow it only in set threads. Reddit is openly hostile to self-promotion (R10 research notes).
- The agent finds relevant threads and drafts a genuinely helpful answer. The merchant posts it as themselves and says they own the store when the product is mentioned ("Disclosure: I make this"). Never post as a fake customer, never use multiple accounts, never buy upvotes or followers (16 CFR 465.8, https://www.law.cornell.edu/cfr/text/16/465.8, checked 2026-12).
- Rhythm (judgment): a few helpful contributions a week beats a single launch blast.

## 4. Creator seeding kit ($0 cash, product only)

Goal: get the product into the hands of 20 to 50 small creators who already talk to the target buyer, with no obligation to post. The 20 to 50 range is a research suggestion (R2), not a platform figure. Expect only a minority to reply; track real numbers, do not promise a rate.

This is the quick kit for the launch plan. For a repeatable program, affiliate commission, paid creators, usage rights to run creator content as ads, disclosure checks or "which creator worked?", hand to the `creator-collabs` skill. It continues the same `seller-starter/creators.md` tracker.

### 4a. Shortlist

- Micro-creators (roughly 1k to 20k followers, judgment) whose recent posts match the product's use.
- Built from public profiles the merchant or agent finds. The agent cannot query Instagram's creator discovery without approved access (R2).
- Columns: handle, platform, followers (approx), why a fit (one line, from their real content), contact route, status.

### 4b. Messages (drafted by the agent, sent by the human)

- Personal, short, mentions a specific post of theirs, offers a free product with no obligation, asks for a shipping address only after they say yes.
- No mass sending, no automation, no DMs sent by the agent. Platforms penalise automated messaging, and cold email has legal rules (CAN-SPAM, GDPR) (R2, R11).

### 4c. $0 gift order

- After the creator accepts and the merchant says yes, the agent creates a **draft order** for the gifted item with a 100% discount and a note "Creator gift: <handle>". Look up `draftOrderCreate` with `graphql_schema` (Surface A) or the connector's schema before running; on Surface B use the raw Admin API fallback with one confirmation; on Surface C use `shopify store execute --allow-mutations`.
- The **merchant** reviews and completes the draft order and handles the address. The agent does not complete orders or touch payments.
- Log the draft order ID.
- Alternative: Shopify Collabs handles creator discovery, affiliate links, codes and gifting (https://apps.shopify.com/collabs and https://www.shopify.com/collabs, checked 2026-12). Its payout fee and plan exclusions were only seen in search summaries: verify before relying on this.

### 4d. Unique code per creator

- One discount code per creator (for example `MAYA10`), so sales can be traced. Always set an end date and a usage limit. Exact mutation and margin limits: the `offers-and-discounts` skill. Each code needs an explicit yes.
- Pair each code with a UTM link: `https://<store>/products/<handle>?utm_source=<platform>&utm_medium=creator&utm_campaign=<handle>`.

### 4e. Disclosure reminder (send with every gift)

The advertiser must tell creators to disclose free products or payment, and must monitor that they do (FTC Endorsement Guides, 16 CFR 255.5, Example 7, https://www.law.cornell.edu/cfr/text/16/255.5, checked 2026-12). Include this line in the gift note and the follow-up:

> "If you decide to post, please make it clear you got this for free from us: turn on the platform's paid-partnership or branded-content label, and start the caption with 'Ad', for example 'Ad: I got this free from <Store>'. Thank you!"

- "#gifted" on its own is not enough under the UK ASA and CMA guidance; "Ad" goes upfront. Full rules per country and platform: the `creator-collabs` skill (`references/disclosure-rules.md`).

- TikTok requires the commercial content disclosure toggle with "Your brand" and "Branded content" options to be offered (https://developers.tiktok.com/doc/content-sharing-guidelines, checked 2026-12).
- Instagram's "Paid partnership" label is mentioned in our research but its rules were not checked on Meta's page: verify before relying on this.
- Never pay or reward only for positive posts or reviews (FTC rule 16 CFR Part 465, section 465.4; part overview at https://www.law.cornell.edu/cfr/text/16/465.2, checked 2026-12).

### 4f. Tracker

Keep a simple table in the plan or `seller-starter/creators.md`: handle, contacted (date, by merchant), replied, accepted, draft order ID, shipped, posted (link), disclosure seen (yes/no), code, orders on code.

## 5. Shop app

- The Shop app is Shopify's shopping app. The Shop channel's "Sell directly on Shop" with direct checkout is one of the Shop Campaigns eligibility requirements (https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility, checked 2026-12). Organic visibility inside Shop was not researched: verify before relying on this.
- **Shop Campaigns** are not free but are pay-per-result: each order attributed to a campaign (from new customers, or customers who have not bought in 30 days) is charged on the Shopify bill, around the average cost per acquired customer the merchant sets, with a daily budget and weekly rollover capped at 7x daily, and a minimum cost per customer set dynamically. Refunds and cancellations do not reverse the charge (https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment, checked 2026-12). Treat it as the first paid step, under the merchant's cap.
- Accepting the Shop channel and its terms is done by the merchant in admin (R3: human-only).

## 6. AI and agentic shopping channels

- Shopify's Agentic Storefronts syndicate products to AI assistants: ChatGPT, Copilot and Perplexity (Winter '26), plus Google AI Mode and Gemini with Shopify checkout (Fall '26). Sources: https://www.shopify.com/editions/winter2026 and https://www.shopify.com/editions/fall2026 (checked 2026-12).
- In admin: Sales channels > Agentic shows Catalog status and listing suggestions (https://www.shopify.com/blog/agentic-shopping, checked 2026-12). A Shopify employee noted that being switched on does not mean assistants recommend your products; check Catalog status (Reddit report, https://www.reddit.com/r/shopify/comments/1xqdgvi/; verify before relying on this).
- Eligibility basics reported in our research: a title, an image, a price above 0 and the policies in place; selling to the US for ChatGPT; supplemental terms accepted by the merchant. Several of these came from search summaries: verify before relying on this.
- What helps: complete, honest product data (materials, sizes, use cases, shipping and returns facts), clear policies, and FAQ content that answers real questions. Hand data fixes to `store-audit`.

## 7. Organic social

Launch essentials in [social-playbook.md](social-playbook.md): setup, posting rules and what never to automate. The calendar, captions and publisher drafts are built by the `social-content-engine` skill; the human approves and publishes.

## Weekly check for the free track

Every week (via `weekly-growth-review`): sessions and orders by source (UTMs), orders per creator code, which community or creator produced visits, and what to drop. Keep what moved sessions or orders; drop the rest.
