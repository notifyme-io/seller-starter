# Paid ads playbook

The money side of the first paid step in `first-sales-launch`, used only after the readiness gate passes and the merchant has set caps. `paid-ads-builder` reuses sections 1, 3 and 6 and owns everything about building and running a Meta, Google or TikTok campaign. Facts carry a source and the date checked (2026-12). "Judgment" marks our own suggestion, not a platform rule. "Verify before relying on this" marks things not confirmed on the platform's own page. Not financial or legal advice.

Shared rules: [guardrails.md](guardrails.md) (G1 dry run, G2 approvals, G3 caps and stop-everything, G4 log, G7 claims).

## 1. Profit math (do this before any budget talk)

Inputs, from the merchant or the store:

| Input | Where it comes from |
|---|---|
| Average order value (AOV) after discounts | Shopify orders, or the planned price if there are no orders yet |
| Product cost (COGS) per order | Inventory item unit cost in Shopify (`inventoryItem.unitCost`), or ask |
| Shipping you pay per order | Label cost or supplier shipping; subtract what the customer pays for shipping |
| Payment fees | The merchant's payment provider rate and fixed fee per order (read order transaction fees on Surface B/C if available, otherwise ask) |
| Other per-order costs | Packaging, inserts, marketplace or app fees per order |

Formulas:

```
contribution per order = AOV - COGS - (shipping paid - shipping charged) - payment fees - other per-order costs
break-even CPA         = contribution per order
target CPA             = break-even CPA x (1 - keep share)      keep share = part of contribution the merchant wants to keep, e.g. 0.3
break-even ROAS        = AOV / break-even CPA
target ROAS            = AOV / target CPA
```

- CPA: cost per acquisition, ad spend divided by orders. ROAS: return on ad spend, revenue divided by spend.
- Worked example with **made-up numbers for illustration only**: AOV 40, COGS 12, shipping paid 6 and charged 0, payment fees 1.50, packaging 0.50. Contribution = 40 - 12 - 6 - 1.50 - 0.50 = 20. Break-even CPA = 20. With keep share 0.3, target CPA = 14. Break-even ROAS = 40 / 20 = 2.0. Target ROAS = 40 / 14 = about 2.9.
- If repeat purchases are likely, the merchant may accept a first-order CPA above break-even. Only do this when the merchant says so and has repeat data; for a new store default to first-order break-even.
- Honest call: if break-even CPA is tiny compared to what a few clicks likely cost, say paid ads will probably lose money at this price and margin. Suggest raising AOV (bundles, thresholds) via `offers-and-discounts`, or staying on the free track.

## 2. Test budget sizing (the merchant's cap, not ours)

- The merchant sets: lifetime test budget, daily cap per channel, test length. Write them into the plan and the log. No spend until they exist (G3).
- The agent may show a suggested range only when labelled "judgment, not a platform figure". Our judgment: a test can only say something if it can afford at least about 2 to 3 times the target CPA per ad set being tested. If the cap is below that, say the test will likely be inconclusive and suggest Shop Campaigns (charged per attributed order, on the Shopify bill) or the free track instead.
- Example judgment from our research for one Meta Advantage+ sales campaign: about $20 to $30 a day for a 7-day learning window, roughly $150 to $200 for a first test week. This is judgment, not a Meta figure (R1). Meta's own minimum daily budget was not confirmed on a Meta page: verify before relying on this.
- Check the cap against hard platform minimums: TikTok campaign daily budget above $50 and ad group daily budget above $20; a lifetime ad group budget must be at least days x $20 (https://ads.tiktok.com/help/article/budget, checked 2026-12). A campaign at the daily minimum for 30 days spends more than $50 x 30 = $1,500, too much for most first-sale stores.
- Google Performance Max minimums were not checked: verify before relying on this.
- One test at a time per channel. Do not split a small budget across many campaigns or platforms (judgment).
- A daily budget is not a hard cap on most ad platforms. Turning the merchant's caps into platform hard caps is done in `paid-ads-builder` (`references/budgets-and-hard-caps.md`).

## 3. Kill and scale rules

Agree these before launch and write them into the plan. They are defaults (judgment, not platform rules); the merchant can change them.

| Rule | Trigger | Action |
|---|---|---|
| Learning window | First about 7 days | No edits unless a kill rule fires (edits can restart learning on some platforms; judgment) |
| Kill: no purchases | Spend reaches about 2x target CPA with zero purchases (R1 rule of thumb) | Propose pausing that ad set or campaign |
| Kill: too expensive | After the test window, cost per purchase (reconciled with Shopify orders) above break-even CPA | Propose pausing; try a new creative or offer only within the remaining cap |
| Kill: out of stock | Any advertised product or variant is sold out | Propose pausing that ad or removing the item from the product set today |
| Kill: cap | Spend would pass the daily or lifetime cap | Pause; never raise the cap without a fresh yes |
| Scale | Cost per purchase under target CPA for the full window, on reconciled numbers | Propose +20% or less per day, each step a fresh yes, never above the caps |

Judge by Shopify orders (reconciled), not by the platform's own conversion count. Platforms use their own attribution windows and modelled conversions, so their numbers usually differ from Shopify's. The weekly reconciliation is in the `weekly-growth-review` skill.

## 4. Never advertise out-of-stock items

- Before creating any ad, and every week, list active products with no stock (`products(query: "status:active AND inventory_total:<=0")`, then keep only products with `tracksInventory` true whose variants all have `availableForSale` false, because the filter alone also returns buyable untracked products) and variants that are sold out.
- Exclude them from product sets, catalogs and creative. If an ad is already running on one, propose pausing it.
- Autopilot's Meta Advantage+ uses a separate catalog with one-way sync (https://help.shopify.com/en/manual/promoting-marketing/autopilot/meta-ads, checked 2026-12). How fast stock changes reach it was not checked: verify before relying on this, and check the Autopilot campaign in admin.

## 5. Who runs what

The first paid step in `first-sales-launch` is Shop Campaigns or Autopilot, both run by the merchant in Shopify admin. Anything on Meta, Google or TikTok directly goes to `paid-ads-builder`, whose references hold the per-platform detail: `references/meta-ads.md`, `references/google-ads.md`, `references/tiktok-ads.md`, `references/shop-campaigns-and-autopilot.md`.

### Shopify Campaign Autopilot (Growth > Autopilot)

- Runs and optimises: Shopify Messaging email, Shop Campaigns, Meta Advantage+, Microsoft Performance Max, Snapchat Dynamic Collection Ads, X Ads (early access); SEO changes reviewed in Sidekick. Budget, CAC (cost per new customer), region and language guardrails. Auto-run or approve each tactic. Source: https://help.shopify.com/en/manual/promoting-marketing/autopilot (checked 2026-12).
- Free app on all plans except the Agentic plan; needs at least 1 product, no store password, shipping set up, an account in good standing and the Growth staff permission. The monthly budget is a target and **can be overspent** (Support may credit the difference). For Meta, the ad account currency must match the store currency, and EU advertiser and payer info is required. Sources: https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations and https://help.shopify.com/en/manual/promoting-marketing/autopilot/meta-ads (checked 2026-12).
- Shop Campaigns ad credits do not cover Autopilot campaigns (https://help.shopify.com/en/manual/promoting-marketing/autopilot/shop-campaigns, checked 2026-12).
- Sidekick can set it up (https://help.shopify.com/en/manual/promoting-marketing/autopilot/setting-up-autopilot, checked 2026-12). Whether Sidekick can create ads directly beyond Autopilot is unverified.
- **Agent:** checks eligibility, writes the Sidekick prompt and the settings to choose (budget, CAC cap, approve each tactic). **Merchant:** sets it up and approves each action. Google, TikTok and organic social are not in Autopilot.

### Shop Campaigns

- Targets new customers and customers who have not bought in the last 30 days. The merchant sets an average CAC; each order attributed to the campaign is charged on the Shopify bill (as "Shop Campaigns charges"), and a single charge can be above or below that average. Daily budget with weekly rollover capped at 7x daily. Minimum CAC set dynamically. 7-day attribution window after a click, so charges can arrive after a pause. Refunds and cancellations do not reverse the charge. A "Critical" customer-experience status limits reach. Sources: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment and https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns (checked 2026-12).
- Eligibility: business address in a supported country (about 37: US, CA, UK, AU, NZ, JP, SG, EU/EEA, CH), Shopify Payments, supported currency, Sell directly on Shop with direct checkout, Shopify Network Intelligence on, no private mode, compliance checks (chargebacks, identity verification). Source: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility (checked 2026-12).
- **Agent:** eligibility check and admin path. **Merchant:** turns it on.

### Meta Ads MCP: facts recorded by this skill's research

`paid-ads-builder` cites this record. Source: https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors (checked 2026-12-20) and https://www.facebook.com/business/news/meta-ads-ai-connectors.

- Hosted at `https://mcp.facebook.com/ads`, open beta since 2026-04-29, about 90 tools: reporting, campaigns, ad sets, ads, creatives, custom audiences, catalog, signals (datasets and pixel), A/B and lift tests, activity log.
- New campaigns, ad sets and ads are created PAUSED. A human turns them on.
- Admin rules (added 2026-07-16): block actions and set budget ceilings in Business Suite > Settings > Integrations > Ads MCP server.
- `ads_create_creative` makes single-image link ads only; no documented video upload, bulk launch or rollback.
- Some accounts show `is_ads_mcp_enabled: false` while rollout continues.
- Clients: ChatGPT, Claude, Claude Code and Perplexity connect with Facebook Login for Business, no developer app. Claude Free allows 1 custom connector. ChatGPT has full write access only on Business, Enterprise and Edu plans. Other clients need the merchant's own Meta app.
- Every campaign must set `special_ad_categories` (normally NONE). Source: https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category/ (checked 2026-12).

### Google and TikTok in one line each

- **Google:** launch Performance Max through the Shopify Google & YouTube channel in Merchant Center (https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/google-performance-max, checked 2026-12). The official Google Ads MCP (https://github.com/googleads/google-ads-mcp, checked 2026-12) reads with GAQL and writes only assets, video, labels and negative keywords, each proposed then confirmed; it cannot create campaigns, set budgets or bids, or pause campaigns.
- **TikTok:** high minimums (section 2), not in Autopilot. The TikTok for Business MCP has no published paused-by-default behaviour or budget ceiling: verify before relying on this. Details and safe use in `paid-ads-builder`.

## 6. Ready-to-paste campaign brief (when no connector can do it)

Fill from the plan and the creative brief. The merchant enters it in the ad platform.

```
CAMPAIGN BRIEF  (created by Seller Starter, <date>, not live)
Platform:              <Meta / Google PMax via Shopify channel / TikTok / Microsoft via Autopilot>
Objective:             Sales (purchases)
Products:              <titles + URLs, all in stock on <date>>
Exclude:               <sold-out products or variants>
Audience:              <broad / country list / language>   Special ad category: NONE (confirm)
Daily cap:             <merchant's number>     Lifetime cap: <merchant's number>
Start state:           PAUSED until you review
Schedule:              <start> to <end> (<n> days)
Conversion event:      Purchase (pixel + Conversions API confirmed on <date>)
Creative:              <brief id from creative-briefs, headline, primary text, image or video>
Landing page:          <URL>?utm_source=<platform>&utm_medium=paid_social&utm_campaign=<yyyy-mm>-<topic>
                       (Meta, TikTok, Pinterest: paid_social. Google: leave auto-tagging on;
                       if tagging by hand, utm_source=google&utm_medium=cpc. Convention: tracking-and-analytics)
Break-even CPA:        <n>     Target CPA: <n>
Kill rules:            pause at 2x target CPA with 0 purchases; pause any ad on an out-of-stock item
Scale rule:            +20% max per day, only under target CPA, never above caps
Review date:           <date of next weekly review>
```

## 7. Log entry for every paid action

`date | platform | action (proposed/created/paused) | campaign/ad set/ad IDs | budget | caps | approved by (merchant, quote of the yes) | before -> after | rollback step`
