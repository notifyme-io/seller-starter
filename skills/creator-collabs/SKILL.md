---
name: creator-collabs
description: "Run creator, influencer and affiliate partnerships for a small Shopify store without wasting stock or breaking disclosure rules. Use when a merchant says 'work with influencers', 'find micro influencers', 'send free products to creators', 'gifting or seeding', 'set up an affiliate program', 'creator discount codes', 'Shopify Collabs', 'how much commission should I pay', 'write a creator brief', 'can I use their video in my ads', 'do creators need to label ads' or 'which creator brought sales'. Picks the route (Shopify Collabs where eligible, or native discount codes, $0 gift draft orders and UTM links), works out the gift budget and the highest safe commission from the merchant's numbers, shortlists small creators who fit, drafts outreach the merchant sends, writes briefs with claim limits and written usage rights, applies FTC, UK ASA and CMA and platform disclosure rules and checks every post, then tracks cost and results per creator. Messages, gifts, codes, fees and payouts all wait for an explicit yes."
license: MIT
---

# Creator Collabs

Creator partnerships for small stores: who to work with, what to offer, how to stay honest and legal, and how to tell which creator actually brought sales. Shopify already has a free app for much of the plumbing (Shopify Collabs: recruiting, affiliate links and codes, gifts, commission payouts). This skill decides whether creators make sense yet, picks the route, does the money math, drafts every message and brief, and keeps a record. The merchant sends, ships and pays.

**Scope with `first-sales-launch`.** That skill runs a quick seeding kit as one item in a 30-day launch plan (a short list, a few gifts, one code each, a disclosure line). Use this skill when the merchant wants more than that: a repeatable creator program, affiliate commission, paid creators, content they can reuse or run as ads, disclosure problems, or a "which creator worked?" answer. If `first-sales-launch` already started a shortlist or `seller-starter/creators.md`, continue from it. Do not restart.

Plain words used here:
- **Creator / influencer:** someone who posts to an audience. **Micro creator:** a small account (this skill uses roughly 1k to 20k followers as a working range; that is judgment, not a platform figure).
- **Seeding / gifting:** sending a free product with no obligation to post.
- **Affiliate:** a creator paid a commission (a percent of each sale) through their own link or code.
- **UGC (user-generated content):** photos or videos a creator makes for the store to use, posted or not.
- **Usage rights:** written permission for the store to reuse a creator's content, where and for how long.
- **Whitelisting / partnership ads / Spark Ads:** running paid ads from or with a creator's account or post, with their permission.
- **Disclosure:** a clear label telling viewers the creator got something from the store.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). Surfaces: [references/surfaces.md](references/surfaces.md). For this skill:

- **Drafts only until approved.** The agent never sends a DM, email, comment, invite or creator message, and never posts. It drafts; the merchant reviews, edits and sends from their own account.
- **Explicit yes per action** (G2) for: each discount code, each gift draft order, each creator fee or paid post (that is spend, so caps first, G3), any commission rate, any change to more than one record, and reusing any creator's content.
- **No money moves** (G5). The agent never pays creators, never completes or marks draft orders paid, and never touches payouts, billing or gift cards. The merchant does these in admin or in the Collabs app.
- **Disclosure always** (G7). Every gift note, brief and agreement tells the creator to disclose, and every post is checked. Never pay or reward a creator for a positive opinion or a positive review (16 CFR 465.4).
- **Claims check** (G7): health, weight-loss, "cure", appearance-change and "results" claims go to human review and are listed as banned in the brief.
- **Personal data stays out of files** (G10). Creator handles are fine. Do not store creator emails, phone numbers or home addresses in the tracker or log; write the contact route instead ("IG DM", "business email on profile").
- **Log every proposed and executed action** in `seller-starter/action-log.md` (G4).
- Not legal advice. Disclosure and contract guidance is general and dated; tell the merchant to check it for their country.

## Step 0: surface, profile and what exists

1. Detect the surface with [references/surfaces.md](references/surfaces.md) and say in one sentence what you can do. For this skill:

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Plan, shortlist, drafts, briefs. The store is password-locked, so do not seed yet: creators would land on a locked store. Discount codes are refused on preview stores (no discount scope, 2026-12-20). |
| B. Existing store, hosted connector | Read products and stock. Create creator discount codes (named action). Gift draft orders only through the raw Admin API fallback, one confirmation each. Read orders by code. |
| C. Existing store, AI Toolkit | Same reads. Codes and gift draft orders with `shopify store execute --allow-mutations`, one confirmation each. |
| D. No Shopify tools | Shortlist, drafts, briefs, math. Codes and gifts become Sidekick prompts or admin steps. |
| E. Sidekick / admin | Codes and draft orders through Sidekick. Shopify Collabs is set up by the merchant in Apps > Collabs; this skill gives the steps and the texts. |

2. Load `seller-starter/profile.md` and `seller-starter/creators.md` if they exist. Ask only what is missing (at most 3 questions at a time):
   - What do you sell, who buys it, and which product would you gift? (Price, product cost, packing and shipping cost per parcel.)
   - How much can you afford to spend on creators this month, including the value of gifts (it can be product only)? How many hours a week for outreach?
   - Which countries do you sell to and where are the creators? (Disclosure rules and Collabs eligibility differ.)

## Step 1: is it time for creators?

Creators send people to the store. If the store loses them, the gifts are wasted. Check before any outreach:

- **Store ready.** Reuse the `store-audit` blockers or the readiness gate in `first-sales-launch` (Step 1a). At minimum: store not password protected, working checkout, refund policy and contact details visible, shipping set up for the creator's audience country, real product photos and descriptions.
- **In stock.** Never gift or promote a product that is sold out, or that tracks no inventory and could oversell (use the sold-out query and the `tracksInventory` check in `first-sales-launch` Step 1c). Keep enough stock for the orders a post could bring.
- **Restricted products.** Supplements, weight-loss, skincare results, medical, alcohol, CBD, products for children, finance: hold for human review. TikTok bans branded content for weight-loss products and restricts alcohol and others (TikTok branded content policy, https://www.tiktok.com/legal/page/global/bc-policy/en, checked 2026-12-21).
- **Fit.** Creators work best for products that are easy to show in use, have a clear before/after in the buyer's day (not a health result), or suit a niche with active small creators. If the product is hard to show, say so and suggest `social-content-engine` or `seo-starter` first.

Result: **GO**, or **FIX FIRST** with the top 3 fixes and who does each. Shortlisting and drafting may start while fixes are under way; nothing ships until GO.

## Step 2: pick the deal type

| Deal | What the creator gets | Merchant pays | Use when | Watch out |
|---|---|---|---|---|
| Gift only (seeding) | Free product, no obligation | Product cost + packing + shipping per creator | First outreach, unknown creators, zero cash budget | Many will not post. Track real numbers, promise none |
| Gift + affiliate (default) | Free product, then a personal code or link that pays commission on sales | Gift cost, then commission only when sales happen | Most small stores after the first gifts | Commission must fit the margin (Step 4). Codes can leak to coupon sites |
| Affiliate only | Commission per sale | Commission only on sales | Fans and customers who already love the product; an open application page | Slow start; few will promote without a product in hand |
| Flat fee per post | Cash for agreed deliverables | A fixed fee, before any result | Only after gifts showed a creator's audience buys | This is ad spend: caps (G3), a yes per fee, and the break-even check in Step 4 |
| UGC only | Fee or product for content the store uses; posting optional | Fee or product | The merchant needs real photos and videos for the product page and ads | Usage rights must be written down (Step 7) |

Default for a new store: **gift + affiliate with micro creators**, 5 to 10 creators in the first round (judgment), widened only when the first round's results are in.

## Step 3: pick the route

Facts and steps for each route: [references/collabs-and-routes.md](references/collabs-and-routes.md).

| Route | Use when | Who does what |
|---|---|---|
| **Shopify Collabs** (free app by Shopify; 2.9% processing fee on each automatic commission payment) | The store is not on the Starter or Retail plan, Shopify Network Intelligence is on, and the merchant wants commissions paid automatically through the Shopify bill | Merchant installs and sets up in Apps > Collabs. Agent writes the profile text, invite messages, program settings and gift plan, and checks the math |
| **Manual native route** | Starter plan, Collabs not wanted, or gift-only seeding | Agent creates one discount code per creator and one $0 gift draft order per accepted creator, each after a yes. Merchant completes orders, ships and pays any commission outside Shopify |
| **Another affiliate app** | The merchant needs something Collabs does not do | Merchant compares apps in the Shopify App Store; agent lists the questions to ask (fees, payout method, data access) |

Say this about Collabs plainly (checked 2026-12-21): Shopify's help center says Collabs is **not accepting new creator signups** for now. Merchants can still send direct invites and accept applications. Whether a creator without a Collabs account can join through an invite is not stated, so verify before relying on this: invite one creator first and see. If they cannot join, use the manual route for them.

## Step 4: money math (show the working)

Use the merchant's own numbers from the profile. Full formulas and a worked example: [references/tracking-and-math.md](references/tracking-and-math.md).

```
gift cost per creator  = product cost + packing + shipping you pay
round budget           = number of creators x gift cost per creator   (+ any flat fees)
contribution per order = order value after the creator code discount
                         - product cost - shipping you pay - payment fees - packing
safe max commission    = (contribution per order - smallest profit you will accept)
                         / (order value after discount x (1 + payout fee))
                         payout fee = 0.029 on Collabs automatic payments, 0 if you pay by hand
orders to repay round  = round budget / contribution per order after commission
```

- Count gifts against the money the merchant said they can afford to lose this month. Show the total before the first gift.
- If the safe max commission is below what creators usually accept in that niche, say so: affiliate-only will be hard; prefer gifts, a bundle with a better margin (`offers-and-discounts`), or a price check (`pricing-strategy`).
- A flat fee is judged like an ad: fee / contribution per order = orders needed to break even. Write that number next to every fee proposal.
- Never invent typical commission rates, fees or reply rates. If the merchant asks "what do others pay?", say there is no reliable public figure we can cite and offer to compute what their margin allows.

## Step 5: find creators who fit

Method, fit checks and red flags: [references/finding-creators.md](references/finding-creators.md).

- Start closest to the store: customers and followers who already post about the product, people who tagged the store, fans who reply to its posts. Then niche search on the platform the buyer uses, then the Collabs Recruiting search if on Collabs.
- Judge fit from real recent posts: same buyer, product would appear naturally, real comments, consistent views. Compare a creator with their own other posts, not with a universal benchmark.
- Skip accounts that look bought (follower jumps, generic comments), creators who appear to be under 18, and anyone whose content clashes with the store's values or makes health claims.
- Only public information, only for this merchant, a few dozen profiles at most. No scraping at scale, no buying lists.
- Write the shortlist into `seller-starter/creators.md` using [assets/creator-tracker-template.md](assets/creator-tracker-template.md): handle, platform, approx followers, why a fit (one line naming a real post), contact route, status `New`.

Show the shortlist and let the merchant remove anyone before drafting.

## Step 6: outreach drafts (the merchant sends)

Templates and rules: [references/outreach-messages.md](references/outreach-messages.md).

- One personal message per creator, naming one specific post of theirs and why the product fits their audience. Offer the product with no obligation. Ask for a shipping address only after they say yes, and only through the merchant (the agent never collects it).
- Email drafts include the store's name, a real reply address, the business postal address and a line saying they will not be contacted again if they say no (Collabs itself requires an address in invite emails "required by law for promotional emails"; G6 for the rules).
- At most one follow-up, about a week later (judgment). Stop at the first no. Mark `Do not contact` if asked.
- Save drafts as `seller-starter/creator-drafts/<date>-<handle>.md` or in chat. Status `Drafted`, then `Contacted` only when the merchant says they sent it.
- No automated DMs, no bulk sending, no tools that message on the merchant's behalf.

## Step 7: gift, code, link, brief and rights

Each write below gets its own dry-run card and its own yes. Recipes: [references/collabs-and-routes.md](references/collabs-and-routes.md).

1. **Code** (manual route): one discount code per accepted creator, for example `MAYA15`, with an end date, once per customer, a usage limit, shipping-only stacking, and a discount at or below `d_max` from `offers-and-discounts`. On Collabs, the code and link come from the program the merchant sets up.
2. **Link:** `https://<store>/products/<handle>?utm_source=<platform>&utm_medium=creator&utm_campaign=<handle>`. Collabs makes its own affiliate links; still check the destination page loads.
3. **Gift:** manual route: a draft order at 100% off with note `Creator gift: @<handle>. No obligation to post.` and tag `creator-gift`, created after a yes; the merchant adds the address, completes it and ships. Collabs route: the merchant sends a Collabs gift; free shipping always applies to Collabs gifts and a claimed gift appears as an order to fulfil.
4. **Brief:** fill [assets/creator-brief-template.md](assets/creator-brief-template.md): product facts the creator may use, claims they must not make, the disclosure they must use, the code and link, and what the store may reuse. A brief guides; it does not script fake enthusiasm. Creators say what they really think.
5. **Usage rights in writing** before the store reposts, puts content on the product page, emails it or runs it as an ad: where, how long, edits allowed, credit, fee, and how to end it. Ad use (partnership ads, whitelisting, Spark Ads) is a separate, explicit permission. Details: [references/briefs-and-rights.md](references/briefs-and-rights.md).

Dry-run card for each gift (show, then wait for yes):

```
Creator: @<handle> (<platform>)          Deal: <gift only | gift + affiliate | fee>
Gift: <product, variant, qty>            Cost to you: <product + packing + shipping> (round total so far: <x> of <budget>)
Code: <CODE>, <n>% off, ends <date>, once per customer, max <n> uses   Link: <UTM link>
Commission: <none | n% on Collabs | n% paid by hand>                  Safe max: <x>%
In stock: <yes, n available>             Disclosure line included: yes
Creates: <draft order at 100% off + discount code | Collabs gift by merchant>
Undo: <delete the draft order before completion; deactivate the code>
Reply "yes, create it" or tell me what to change.
```

## Step 8: disclosure, then check every post

Rules by country and platform, with sources: [references/disclosure-rules.md](references/disclosure-rules.md). The short version:

- **US (FTC):** free products, discounts, commission, payment and family or business ties are "material connections" that must be disclosed clearly and conspicuously, even when no post was required (16 CFR 255.5). The advertiser should guide creators, monitor them and act on misses (16 CFR 255.1(d)). When the store reposts a creator's post, the store's repost needs the disclosure too.
- **UK (ASA and CMA):** label upfront with "Ad" (or "#ad", "Advert", "Advertisement"). "Gifted", "PR", "Collab", "Sponsored", "aff" or only tagging the brand are not enough. Label every story in a series and every format. Disclose for 12 months after a relationship ends.
- **Platforms:** use the platform's own tool as well: YouTube "paid promotion" setting, TikTok commercial content disclosure toggle, Instagram and Facebook "Paid partnership" label (Meta's pages could not be read when checked: verify before relying on this). Where a platform label is faint, add "Ad" upfront in the caption.
- **Safe default line for every brief and gift note:** start the caption or video with "Ad" and say what was received, for example "Ad: I got this free from <Store>" or "Ad: I earn a commission on sales from my code."

Monitoring: within a few days of each post, the agent (or merchant) opens the post and records `disclosure seen: yes/no` and the date. If no: draft a polite fix request (template in outreach-messages). If it is not fixed, pause the creator: no new gifts, deactivate their code (a yes), and on Collabs the merchant pauses the connection.

## Step 9: track results and decide

Queries, scorecard and decision rules: [references/tracking-and-math.md](references/tracking-and-math.md).

- Per creator: posted (link), disclosure seen, visits (UTM or Collabs), orders on their code or link, revenue, cost (gift + fee + commission + payout fee), contribution after costs.
- Read orders by code with `orders(query: "discount_code:<CODE>")` (needs order read access: B or C; not on A). Read UTMs from each order's `customerJourneySummary`. On Collabs, use its Performance and Sales reports.
- Friends and family orders and the merchant's own test orders are excluded.
- Decide per creator after their post has had about 2 weeks (judgment): **repeat** (offer affiliate or a paid post within caps), **keep on affiliate only**, or **thank and stop**. No post after about 4 weeks: a friendly check-in once, then no more gifts. Never ask for a post in return for a gift already sent.
- Feed the creator lines into `weekly-growth-review`. Reusing a creator's post on the product page or in ads: hand to `reviews-and-social-proof` (on-site proof) or `paid-ads-builder` (ads), with the rights record from Step 7.

## Stop everything

If the merchant says "stop", "pause all" or similar: create nothing new and draft no more messages. List every creator code and gift draft order this skill created, with status. Deactivate codes and delete uncompleted gift draft orders only after a yes (G2). Tell the merchant what only they can stop, with the exact place: Apps > Collabs > Programs > Open access > Deactivate; Apps > Collabs > Connections > a creator > Pause connection (cancels unclaimed gifts and switches off that creator's links and codes); any creator fee not yet paid. Offer a short "please hold your post" draft for creators who have a gift in transit. Log it.

## Never do

- Never send, post or DM for the merchant, or use tools that do.
- Never pay creators, complete orders or touch payouts.
- Never ask creators for a positive review or opinion, or reward only good posts.
- Never write a creator's caption as if it were their own words, invent a testimonial, or post a creator's content without written permission.
- Never drop or soften the disclosure, even if the creator or merchant asks.
- Never gift or promote out-of-stock products, or creators who appear to be under 18.
- Never buy followers, engagement or creator lists, and never scrape profiles at scale.
- Never put creator emails, phones or home addresses in plans or logs.
- Never invent reply rates, commission norms, results or rates "others get".

## Files

- `seller-starter/creators.md`: the tracker (shared with `first-sales-launch`). Template: [assets/creator-tracker-template.md](assets/creator-tracker-template.md).
- `seller-starter/creator-briefs/<handle>.md`: the filled brief and the rights record. Template: [assets/creator-brief-template.md](assets/creator-brief-template.md).
- `seller-starter/creator-drafts/`: outreach drafts waiting for the merchant.
- `seller-starter/action-log.md`: every code, gift and change (G4).

End every reply with one next action.

## References

- [references/collabs-and-routes.md](references/collabs-and-routes.md): Shopify Collabs facts and setup, the manual route with GraphQL recipes and Sidekick prompts, other apps.
- [references/finding-creators.md](references/finding-creators.md): where to look, fit checks, red flags, shortlist format.
- [references/outreach-messages.md](references/outreach-messages.md): first message, follow-up, gift note, rights request, disclosure fix request, decline and stop.
- [references/briefs-and-rights.md](references/briefs-and-rights.md): brief rules, banned claims, usage rights levels, paid ads with creator content, simple agreement terms, taxes.
- [references/disclosure-rules.md](references/disclosure-rules.md): US, UK, EU, Canada, Australia and platform labels, with sources and dates.
- [references/tracking-and-math.md](references/tracking-and-math.md): formulas, worked example, tracking queries, scorecard, decision rules.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules.

Sources checked 2026-12-21. Anything marked "verify before relying on this" could not be confirmed on the platform's or regulator's own page.
