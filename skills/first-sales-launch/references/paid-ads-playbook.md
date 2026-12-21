# Paid ads playbook

For the paid track of `first-sales-launch`, used only after the readiness gate passes and the merchant has set caps. Facts carry a source and the date checked (2026-12). "Judgment" marks our own suggestion, not a platform rule. "Verify before relying on this" marks things not confirmed on the platform's own page. Not financial or legal advice.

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
- The agent may show a suggested range only when labelled "judgment, not a platform figure". Our judgment: a test can only say something if it can afford at least about 2 to 3 times the target CPA per ad set being tested. If the cap is below that, say the test will likely be inconclusive and suggest Shop Campaigns (pay per new customer) or the free track instead.
- Example judgment from our research for one Meta Advantage+ sales campaign: about $20 to $30 a day for a 7-day learning window, roughly $150 to $200 for a first test week. This is judgment, not a Meta figure (R1). Meta's own minimum daily budget was not confirmed on a Meta page: verify before relying on this.
- Check the cap against hard platform minimums: TikTok campaign daily budget above $50 and ad group daily budget above $20; a lifetime ad group budget must be at least days x $20 (https://ads.tiktok.com/help/article/budget, checked 2026-12). That is roughly $1,500 a month, too much for most first-sale stores.
- Google Performance Max minimums were not checked: verify before relying on this.
- One test at a time per channel. Do not split a small budget across many campaigns or platforms (judgment).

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

## 5. What an agent can and cannot do, per platform

### Shopify Campaign Autopilot (Growth > Autopilot)

- Runs and optimises: Shopify Messaging email, Shop Campaigns, Meta Advantage+, Microsoft Performance Max, Snapchat Dynamic Collection Ads, X Ads (early access); SEO changes reviewed in Sidekick. Budget, CAC (cost per new customer), region and language guardrails. Auto-run or approve each tactic. Source: https://help.shopify.com/en/manual/promoting-marketing/autopilot (checked 2026-12).
- Free app on all plans except the Agentic plan; needs at least 1 product, no store password, shipping set up, an account in good standing and the Growth staff permission. The monthly budget is a target and **can be overspent** (Support may credit the difference). For Meta, the ad account currency must match the store currency, and EU advertiser and payer info is required. Sources: https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations and https://help.shopify.com/en/manual/promoting-marketing/autopilot/meta-ads (checked 2026-12).
- Shop Campaigns ad credits do not cover Autopilot campaigns (https://help.shopify.com/en/manual/promoting-marketing/autopilot/shop-campaigns, checked 2026-12).
- Sidekick can set it up (https://help.shopify.com/en/manual/promoting-marketing/autopilot/setting-up-autopilot, checked 2026-12). Whether Sidekick can create ads directly beyond Autopilot is unverified.
- **Agent:** checks eligibility, writes the Sidekick prompt and the settings to choose (budget, CAC cap, approve each tactic). **Merchant:** sets it up and approves each action. Google, TikTok and organic social are not in Autopilot.

### Shop Campaigns

- Pay per new customer, on the Shopify bill. Daily budget with weekly rollover capped at 7x daily. Minimum CAC set dynamically. 7-day attribution window after a click. Refunds do not reverse the charge. A "Critical" customer-experience status limits reach. Sources: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment and https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns (checked 2026-12).
- Eligibility: business address in a supported country (about 37: US, CA, UK, AU, NZ, JP, SG, EU/EEA, CH), Shopify Payments, supported currency, Sell directly on Shop with direct checkout, Shopify Network Intelligence on, no private mode, compliance checks (chargebacks, identity verification). Source: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility (checked 2026-12).
- **Agent:** eligibility check and admin path. **Merchant:** turns it on.

### Meta (Facebook and Instagram) via the official Meta Ads MCP

Source: https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors (checked 2026-12) and https://www.facebook.com/business/news/meta-ads-ai-connectors.

- Hosted at `https://mcp.facebook.com/ads`, open beta since 2026-04-29, about 90 tools: reporting, campaigns, ad sets, ads, creatives, custom audiences, catalog, signals (datasets and pixel), A/B and lift tests, activity log.
- **New campaigns, ad sets and ads are created PAUSED.** A human turns them on.
- **Admin rules** (added 2026-07-16): block actions and set **budget ceilings** in Business Suite > Settings > Integrations > Ads MCP server. Ask the merchant to set a ceiling at or below their cap before the first create.
- Creative support is thin: `ads_create_creative` makes single-image link ads only; no documented video upload, no bulk launch, no rollback.
- Some accounts show `is_ads_mcp_enabled: false` while rollout continues.
- Clients: ChatGPT, Claude, Claude Code and Perplexity connect with Facebook Login for Business, no developer app. Claude Free allows 1 custom connector. ChatGPT has full write access only on Business, Enterprise and Edu plans. Other clients need the merchant's own Meta app.
- Every campaign must set `special_ad_categories` (normally NONE). Housing, financial products, employment and politics are restricted categories; political ads are banned in the EU. Source: https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category/ (checked 2026-12).
- Only the merchant's own ad account. Managing other businesses' accounts needs App Review and Advanced Access.
- Do not run a manual Meta campaign and Autopilot's Meta on the same catalog and audience at the same time; they bid against each other (judgment, R1).
- **Agent can:** read reports; create one campaign, ad set and single-image ad PAUSED after a yes; pause; read pixel and dataset events. **Agent cannot / must not:** switch anything live, raise budgets without a yes, upload video, touch accounts the merchant does not own.

### Google (Search, Shopping, YouTube)

- **Official Google Ads MCP** (https://github.com/googleads/google-ads-mcp and https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server, checked 2026-12): self-hosted only (pipx `google-ads-mcp` over stdio, or Cloud Run). Reads via GAQL (`list_accessible_customers`, `search`, `get_resource_metadata`). Writes only assets, video upload, labels, negative keywords and shared negative keyword sets, all propose-and-confirm. **It cannot create campaigns, set budgets or bids, or pause and enable campaigns.**
- API access levels: Explorer is approved automatically in most cases and allows 2,880 operations a day on production accounts; Basic 15,000; Standard unlimited after about 10 business days of review. Source: https://developers.google.com/google-ads/api/docs/api-policy/access-levels (checked 2026-12).
- **Launch route for merchants:** Performance Max through the Shopify Google & YouTube channel in Merchant Center (https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/google-performance-max, checked 2026-12). The merchant creates it; the agent writes the brief.
- Companion skills: `npx skills add google/skills/skills/ads` (https://github.com/google/skills).
- **Agent can:** reporting and negative keywords if the MCP is connected; a brief. **Agent cannot:** launch or budget Google campaigns through the official MCP.

### TikTok

- **Official TikTok for Business MCP Server:** hosted at `https://business-api.tiktok.com/open_mcp/` (endpoint not fetched in research). TikTok's help page reportedly says no developer credential is needed, and it is listed as a Claude connector with 39 tools. No published guardrails (budget ceilings, paused by default) were found: verify before relying on this. If it is connected, create campaigns only in a disabled or paused state if the tool offers it, otherwise give a brief.
- Minimum budgets: campaign daily budget above $50, ad group daily budget above $20 (https://ads.tiktok.com/help/article/budget, checked 2026-12).
- Ad creative and landing page policies: https://ads.tiktok.com/help/article/tiktok-advertising-policies-ad-creatives-landing-page-prohibited-content (checked 2026-12).
- TikTok is not in Autopilot. TikTok Buy Direct ads are for select businesses only (https://www.shopify.com/editions/fall2026).

### Microsoft, Snapchat, X

- Run through Autopilot (see above). No separate route in this skill. X Ads are early access.

### Summary table

| Action | Agent alone? | Notes |
|---|---|---|
| Read own Meta ad account | Yes, with Meta Ads MCP | Facebook Login for Business |
| Create Meta campaign | Yes, PAUSED, after a yes | Budget ceiling set first in Business Suite |
| Switch any ad live or raise budget | No | Merchant does it or gives a fresh yes |
| Upload video or bulk launch on Meta | No | Not in the official MCP |
| Read own Google Ads data | Yes, with the self-hosted MCP | Explorer access |
| Create Google campaigns or budgets | No | Shopify Google & YouTube channel, merchant creates |
| Run Autopilot or Shop Campaigns | No | Merchant in admin or via Sidekick; agent guides |
| Read or create TikTok ads | Partly unverified | Minimums make it unsuitable for most first tests |
| Shopify Audiences | No | Plus only (https://help.shopify.com/en/manual/promoting-marketing/shopify-audiences) |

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
Landing page:          <URL>?utm_source=<platform>&utm_medium=paid&utm_campaign=<name>
Break-even CPA:        <n>     Target CPA: <n>
Kill rules:            pause at 2x target CPA with 0 purchases; pause any ad on an out-of-stock item
Scale rule:            +20% max per day, only under target CPA, never above caps
Review date:           <date of next weekly review>
```

## 7. Log entry for every paid action

`date | platform | action (proposed/created/paused) | campaign/ad set/ad IDs | budget | caps | approved by (merchant, quote of the yes) | before -> after | rollback step`
