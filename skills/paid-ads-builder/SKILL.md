---
name: paid-ads-builder
description: Build, launch and run paid ads for a Shopify store once it is ready for traffic, with hard spend caps and a stated-amount yes for every launch and budget change. Use when a merchant says "set up my Facebook or Instagram ads", "Meta Advantage+ or manual campaign?", "launch Performance Max", "Google Search ads for my store", "TikTok ads", "Shop Campaigns", "how much should I spend on ads", "my ads are not working", "should I kill or scale this ad", "test new creatives" or "raise my ad budget". Checks the first-sales-launch gate, then picks one channel at a time (Shop Campaigns, Shopify Autopilot, Meta, Google via the Google & YouTube channel, TikTok), sets platform hard caps, plans the structure, targeting and a one-variable creative test, creates ads PAUSED through official MCPs only where the merchant connected them (otherwise a ready-to-paste brief), reads results calmly through learning phases and attribution gaps, and applies kill and scale rules agreed before launch. A human switches every ad live.
license: MIT
---

# Paid Ads Builder

Takes a store that passed the readiness gate in `first-sales-launch` and turns "run ads for me" into one capped, paused, reviewable campaign at a time, then helps the merchant read it calmly and decide: keep, fix, kill or scale. Profit math, the kill and scale defaults and the campaign brief template live in `first-sales-launch` (`references/paid-ads-playbook.md`); this skill reuses them and does not restate them.

The order is fixed: **entry check, one channel, hard caps, structure, creative test, paused launch with a stated-amount yes, calm reading, agreed kill and scale rules.**

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). For this skill:

- **No spend without caps (G3).** Per channel, the merchant sets a daily cap and a total cap. The agent never picks the number. Any suggested range is labelled "judgment, not a platform figure".
- **Created PAUSED (G1).** Every campaign, ad set and ad is created paused, or written as a brief. Always send the paused status explicitly and read it back after the create. The merchant switches it live in the ad platform.
- **A yes with the money stated (G2).** Every launch and every budget change needs an explicit yes to a card that states: the daily amount, the total amount, the currency, the end date, and the **worst case the platform allows on one day** (see Step 3). A yes to "the plan" is not a yes to spend. If an amount changes, ask again.
- **Budget raises.** More than 20% in one day needs a fresh yes, even inside the caps (G3, our default). Never above a cap without the merchant raising the cap first.
- **Claims checks (G7).** No invented reviews, results, scarcity or "was" prices in any ad. Every Meta campaign sets `special_ad_categories` (normally NONE); health, finance, housing, jobs, politics or alcohol go to human review.
- **Nothing advertised that cannot be bought.** Sold-out products and variants are excluded from every ad and product set.
- **Official tools only, only if connected.** Use the Meta Ads MCP, Google Ads MCP or TikTok for Business MCP only when the merchant has connected it. Never ask for passwords, API keys or tokens in chat. Do not touch ad accounts the merchant does not own.
- **No money moves (G5).** No billing, payment methods, refunds or ad credits.
- **Log everything (G4)** in `seller-starter/action-log.md`, with the amounts and the merchant's exact words.

## Step 0: Detect the surface and load context

Use [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Plan only. A password-locked store cannot pass the readiness gate, so no spend. |
| B. Existing store, hosted connector | Read products, stock and orders for exclusions and reconciliation. Ads themselves go through the ad platform tools below. |
| C. Existing store, Shopify AI Toolkit | Same reads as B. |
| D. No Shopify tools | Ask the merchant for numbers; read public product pages. Everything becomes a brief and a checklist. |
| E. Hand to Sidekick or Autopilot | Ready-to-paste prompts and exact admin paths for Shop Campaigns and Autopilot. |

Then list which ad tools are actually connected, by their tool lists, not by assumption: Meta Ads MCP, Google Ads MCP, TikTok for Business MCP. Write down which are present. A tool that is not connected means a brief for that channel, nothing more.

Load `seller-starter/profile.md` and `seller-starter/launch-plan.md` if they exist. Reuse caps, break-even CPA, target CPA, kill rules and the gate result from them. Ask (at most 3 at a time) only for what is missing.

## Step 1: Entry check (hand back if it fails)

Do not build anything until all four are true:

1. **Readiness gate passed** in `first-sales-launch` Step 1 (store blockers, pixel and Conversions API actually sending server events, Merchant Center for Google, sold-out check with the `tracksInventory` caveat). If it was never run or is older than 30 days, hand back to `first-sales-launch` Step 1. (30 days is our judgment.)
2. **Profit math exists**: contribution per order, break-even CPA, target CPA. If not, run it with `first-sales-launch` `references/paid-ads-playbook.md` section 1. If break-even CPA is tiny, say paid ads will likely lose money at this price and hand to `pricing-strategy` or `offers-and-discounts`.
3. **Caps are set** per channel: daily cap, total cap, test length, currency.
4. **Orders can be attributed**: UTM links on every ad and Shopify shows order source. If not, hand to `tracking-and-analytics`.

Fresh sold-out check before every launch (not only at the gate): rerun the query from `first-sales-launch` Step 1c and exclude anything sold out.

## Step 2: Pick one channel

One new channel at a time, one test per channel (judgment: a small budget split across channels teaches nothing). Default order, cheapest risk first:

| Order | Channel | Pick it when | Who builds it |
|---|---|---|---|
| 1 | **Shop Campaigns** | Eligible (see `first-sales-launch`); merchant wants to pay only for orders the campaign brings (new or lapsed customers, charged per attributed order on the Shopify bill) | Merchant in admin, agent guides |
| 2 | **Shopify Autopilot** | Merchant wants Shopify to run Meta, Microsoft, Snapchat and Shop Campaigns from one monthly budget | Merchant or Sidekick, agent writes the prompt |
| 3 | **Meta direct** | Visual product, pixel and Conversions API confirmed, merchant wants control. Not on the same catalog as Autopilot's Meta | Meta Ads MCP (paused) or brief |
| 4 | **Google Performance Max** | Merchant Center products approved | Merchant in the Google & YouTube channel, agent writes the brief |
| 4b | **Google Search** | People already search for the product type or brand by name | Merchant in Google Ads, agent writes keywords and negatives |
| 5 | **TikTok** | Merchant's caps cover TikTok's minimums (campaign above $50 a day, ad group above $20 a day) | TikTok MCP (paused, after a read-back) or brief |

Details per platform: [references/meta-ads.md](references/meta-ads.md), [references/google-ads.md](references/google-ads.md), [references/tiktok-ads.md](references/tiktok-ads.md), [references/shop-campaigns-and-autopilot.md](references/shop-campaigns-and-autopilot.md).

## Step 3: Turn the merchant's caps into platform hard caps

A "daily budget" is not a hard cap on most platforms. Say this plainly before any yes. Full table and sources: [references/budgets-and-hard-caps.md](references/budgets-and-hard-caps.md).

| Platform | What the daily budget really means | The hard cap to set |
|---|---|---|
| Meta | Up to 75% over on a given day (175%), at most 7x daily over the Sunday to Saturday week | A lifetime budget, or a campaign spending limit, plus an ad account spending limit; plus the Ads MCP budget ceiling if the MCP is used |
| Google | Up to 2x on a given day, at most 30.4x daily in a month | A campaign total budget (new campaigns only, 3 to 90 days) |
| TikTok | Daily budget, platform minimums apply | A lifetime budget (delivery stops at it) |
| Shop Campaigns | Daily budget rolls over within the week, never above 7x daily per week | The daily budget x 7 is the weekly ceiling; charges can still arrive up to 7 days after a pause |
| Autopilot | Monthly budget is a target and can be overspent | None in Shopify; pause from Growth > Autopilot. Say this before the yes |

If the merchant's daily cap must never be passed on Meta or Google, set the platform daily budget at or below the cap divided by the overspend factor (cap / 1.75 on Meta, cap / 2 on Google), or use the lifetime or total budget as the real limit. Show the arithmetic with their numbers.

## Step 4: Choose the structure

Keep the first test simple. Full options: the platform references.

- **Meta, default: one Advantage+ sales campaign**, one ad set, campaign budget, Advantage+ audience and Advantage+ placements, 2 to 4 ads (judgment). Manual ("Advantage+ off") only when the merchant has a reason: a tested audience, a placement they must exclude, or retargeting (Meta does not recommend Advantage+ audience for retargeting). Never run it on the same catalog as Autopilot's Meta.
- **Google, default: Performance Max from the Google & YouTube channel** for a product catalog. **Search** in Google Ads when there is clear search demand (brand name, a specific product type); exact-match Search keywords take priority over Performance Max for the same query. Review any auto-generated text and final URL expansion before launch.
- **TikTok: one campaign, one ad group**, video made by the merchant or a creator. Ads for TikTok Shop products only if the TikTok sales channel and TikTok Shop are already set up (TikTok's Shop ad campaign types were not checked here: verify before relying on this).
- **Shop Campaigns and Autopilot**: no structure to design; choose the budget, CAC target and approval mode.

## Step 5: Targeting basics

- Countries: only where shipping is set up and the store's policies apply. Language matches the store.
- Start broad and let the platform find buyers; add exclusions, not narrow interests (Meta allows a minimum age up to 25 and custom audience exclusions without turning Advantage+ off).
- Exclude recent buyers from acquisition campaigns when the platform allows it. Customer list uploads need marketing consent and a yes (G6).
- Google Search: a short list of high-intent keywords, a negative keyword list from day 1 (jobs, free, DIY, wholesale when they do not apply; judgment), brand exclusions where needed.
- No special category, political or sensitive targeting. When in doubt, human review.

## Step 6: Creative testing plan

Method: [references/creative-testing.md](references/creative-testing.md). Briefs and claims rules come from `first-sales-launch` `references/creative-briefs.md`; product images from `product-photos`; video from `social-content-engine` or `creator-collabs`.

- Test **one variable** at a time (hook, visual, offer or format), with the same budget for each side. On Meta, use the built-in A/B test (Ads Manager or Experiments); Meta says informal on/off tests give unreliable results.
- Few ads: 2 to 4 per ad set (judgment), each tied to a product fact.
- Plan the next round before launch so a winner does not trigger random edits.
- Adding a new ad restarts Meta's learning, so batch new creatives into planned rounds.

## Step 7: Paused launch with the money stated

1. Write `seller-starter/ads-plan.md` from [assets/ads-plan-template.md](assets/ads-plan-template.md): channel, structure, caps, platform hard caps, products (all in stock today), test, kill and scale rules, review dates.
2. Show the launch card from [assets/launch-approval-card.md](assets/launch-approval-card.md). It must state the daily amount, total amount, currency, end date and the worst case on one day.
3. Wait for a yes that answers that card.
4. Create the campaign **PAUSED** with the connected tool, or hand over the brief (no connector, Google, Shop Campaigns, Autopilot). With a tool: send the paused status explicitly, then read the object back and confirm status, budget, dates and `special_ad_categories`. If anything differs, stop and tell the merchant.
5. Tell the merchant exactly where to switch it on. The agent never switches an ad live.
6. Log the IDs, amounts, the exact yes, the read-back and the undo step (pause or delete the paused campaign).

## Step 8: Read results without overreacting

Method and the calm-reading table: [references/reading-results-and-kill-rules.md](references/reading-results-and-kill-rules.md).

- **Learning phases.** Meta exits learning after about 50 results in the week after the last significant edit; "Learning limited" means too few results. TikTok: volatility declines after about 25 results or 7 days. Google: "Learning" never lasts more than 7 days. Do not edit during learning unless a kill rule fires.
- **What resets learning.** On Meta, any targeting, creative or optimization event change, a new ad, or a pause of 7 days or more is always significant; large budget changes may be. On Google, a new bid strategy or goal change triggers learning; budget and creative changes do not.
- **Attribution.** Platforms count conversions with their own windows (Meta standard: 7-day click, 1-day view, 1-day engaged view). Never compare numbers across attribution models. Judge by Shopify orders reconciled in `weekly-growth-review`.
- **One look per review date**, not daily tinkering. Daily checks are for caps, stock and disapprovals only.

## Step 9: Kill and scale

Use the defaults in `first-sales-launch` `references/paid-ads-playbook.md` section 3 (kill at about 2x target CPA with zero purchases, kill on out-of-stock, scale only under target CPA on reconciled numbers, at most +20% per day). Add the platform limits:

- Meta: big budget jumps can count as a significant edit; prefer small steps.
- TikTok's own advice: raise by at most 40% per change during learning and 30% after, no more often than every 2 days. Our 20% default is stricter and wins.
- Google: a campaign with a total budget keeps that budget type for its life. Any increase is a new yes checked against the cap (whether the total can be edited mid-flight was not checked: verify in Google Ads before relying on it).
- A kill is a pause proposal with the numbers shown. Pausing is reversible, so it may be done right after a yes; deleting is never proposed during a test.

## Step 10: Every budget change

Show the budget change card from [assets/launch-approval-card.md](assets/launch-approval-card.md): platform, campaign, old daily and total, new daily and total, change in percent, new worst case on one day, why (the rule that fired, with the numbers). Wait for a yes that answers that card. Apply, read back, log before and after. If the change is more than 20% in one day, or the new amount would pass a cap, say so first: the merchant must raise the cap before the agent can propose it.

## Stop everything

On "stop", "pause all ads" or similar:

1. Pause every campaign the agent can reach with a connected tool (Meta Ads MCP, TikTok MCP). Read back that each is paused.
2. List what only the merchant can pause, with the path: Google campaigns in Google Ads (set the campaign status to Paused) or the Google & YouTube channel; Shop Campaigns in the Shop channel; Autopilot from Growth > Autopilot > More actions > Pause all channels; any Meta or TikTok campaign the tools could not reach, in Ads Manager.
3. Tell the merchant: pausing stops new spend, but charges already accrued can still be billed, and Shop Campaigns can still charge for orders up to 7 days after a click.
4. Log it.

## Sold-out products that still get ad clicks

Pause or exclude them first. If shoppers keep asking for them, neutral options: set to draft until restocked, a back-in-stock signup from any app in the Shopify App Store, or preorders only with a real ship date (hand to `inventory-and-preorders`). If you mention the Notify Me! app, include "Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! app." and keep a neutral alternative next to it. Never put it in a Sidekick prompt. If the merchant says no, drop it.

## Never do

- Switch an ad live, or create one without the paused status read back.
- Spend, launch or change a budget without a yes that names the amounts.
- Pick the merchant's budget, or present a suggested range without "judgment, not a platform figure".
- Quote platform marketing claims, benchmark ROAS, CPA or conversion rates as expectations.
- Run Autopilot's Meta and a manual Meta campaign on the same catalog.
- Advertise sold-out products, or invent reviews, results, urgency or "was" prices.
- Use an MCP the merchant did not connect, or any unofficial scraper or browser automation of ad managers.

## Hand-offs

- Readiness gate, profit math, first test: `first-sales-launch`.
- Weekly reconciliation with Shopify orders and keep/kill decisions in context: `weekly-growth-review`.
- Pixel, Conversions API, UTMs and order source: `tracking-and-analytics`.
- Merchant Center feed and product disapprovals: `google-shopping-feed`.
- Offer, bundle or first-order discount: `offers-and-discounts`.
- Images and video: `product-photos`, `social-content-engine`, `creator-collabs`.
- Landing page and checkout drop-off: `sales-funnel-doctor`, `product-page-optimizer`.

## References

- [references/budgets-and-hard-caps.md](references/budgets-and-hard-caps.md): what each budget type really caps, per platform.
- [references/meta-ads.md](references/meta-ads.md): Advantage+ and manual, learning, edits, A/B tests, attribution, the Meta Ads MCP.
- [references/google-ads.md](references/google-ads.md): Performance Max via the Google & YouTube channel, Search, budgets, learning, the Google Ads MCP.
- [references/tiktok-ads.md](references/tiktok-ads.md): budgets, learning, campaign types, the TikTok for Business MCP.
- [references/shop-campaigns-and-autopilot.md](references/shop-campaigns-and-autopilot.md): Shop Campaigns and Shopify Autopilot.
- [references/creative-testing.md](references/creative-testing.md): one-variable tests and creative rounds.
- [references/reading-results-and-kill-rules.md](references/reading-results-and-kill-rules.md): calm-reading table and decision rules.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surfaces.
- [assets/ads-plan-template.md](assets/ads-plan-template.md) and [assets/launch-approval-card.md](assets/launch-approval-card.md).

Sources checked 2026-12. Ad platforms change their rules often; anything marked "verify before relying on this" was not confirmed on the platform's own page. Shopify, Meta, Google and TikTok do not endorse Seller Starter.
