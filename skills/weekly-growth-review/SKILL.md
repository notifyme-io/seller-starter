---
name: weekly-growth-review
description: Weekly growth review for a Shopify store in plain language. Use when a merchant asks "how did we do this week", "weekly report", "weekly check-in", "am I making money", "what is my real profit", "is my store growing", "which ads actually work", "what is my ROAS", "why does Meta show more sales than Shopify", "should I stop or scale this ad" or "what should I do next". Produces one true profit number for the week (net revenue without tax, minus product cost, shipping, payment fees and ad spend), reconciles ad platform numbers with Shopify orders, explains what changed, checks every campaign against the merchant's kill rules and budget caps, flags sold-out products that are still advertised, flags stale rules and sources, and ends with one action to do now plus two queued behind it. Read-only by default; any pause or budget change is proposed with a dry run, needs an explicit yes, and is carried out through paid-ads-builder or the admin. "Stop everything" always works.
---

# Weekly Growth Review

One short, honest report a week. It answers four questions: **Did we make money? What really drove sales? What changed? What do we do next?** It uses Shopify orders as the source of truth for sales and each ad platform's billing as the source of truth for spend. It never promises results and never invents benchmarks.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). For this skill:

- **Read-only by default.** Pausing an ad, changing a budget, or editing a product is a proposal with a dry run, and needs an explicit "yes" each time. `paid-ads-builder` carries out approved ad changes with its own approval cards.
- **Caps are the merchant's.** Never propose spend above the daily or lifetime caps in the launch plan, ads plan or profile. Budget increases are at most 20% per day, each a fresh yes. "Stop everything" pauses all reachable campaigns and scheduled posts and lists what only the merchant can pause (`paid-ads-builder`, Stop everything).
- **No money moves**, no refunds, no orders. Never ask for passwords, API keys or tokens in chat.
- **No invented numbers.** If an input is missing (product cost, shipping cost, spend), say so, use the merchant's estimate only if they give one, and label the result "estimated".
- **Log** the review and any approved action in `seller-starter/action-log.md` (or a log block in chat).
- Use data only for this merchant. Counts and totals only; no customer names or emails in the report (G10). Not legal or financial advice.

## Step 0: Surface, period and context

1. Detect the surface with [references/surfaces.md](references/surfaces.md): A preview store (usually no real orders; say so), B hosted connector, C AI Toolkit, D no Shopify tools (ask the merchant for the numbers in the template), E hand to Sidekick for a ShopifyQL report.
2. Period: the last full 7 days in the store's time zone unless the merchant names another. Compare with the 7 days before.
3. Load if present:
   - `seller-starter/profile.md`: price, costs, caps, friends-and-family codes or tags.
   - `seller-starter/launch-plan.md` (from `first-sales-launch`) and `seller-starter/ads-plan.md` (from `paid-ads-builder`): caps, kill and scale rules, running tests.
   - `seller-starter/tracking-plan.md` (from `tracking-and-analytics`): the UTM link table used to match orders, and the known tracking gaps.
   - `seller-starter/pricing.md` (from `pricing-strategy`): unit and landed costs per product.
   - The last review in `seller-starter/reviews/`, and `seller-starter/action-log.md` (what was changed this week).
4. Check which ad tools are connected (Meta Ads MCP, Google Ads MCP, TikTok for Business MCP) and which channels run without a connector (Autopilot, Shop Campaigns, Google channel campaigns).

## Step 1: Shopify numbers (source of truth for sales)

Surface B/C: read orders for the period. Validate fields with the connector or `graphql_schema` if the query is rejected; field availability can vary by API version and scopes. Field names below were checked against the Admin API Order reference on shopify.dev (2026-12-21); the query was not run on a store with real orders.

```graphql
query WeekOrders($q: String!, $after: String) {
  orders(first: 100, after: $after, query: $q, sortKey: CREATED_AT) {
    pageInfo { hasNextPage endCursor }
    nodes {
      name createdAt test cancelledAt tags discountCodes taxesIncluded
      currentSubtotalPriceSet { shopMoney { amount currencyCode } }
      currentTotalTaxSet { shopMoney { amount } }
      currentShippingPriceSet { shopMoney { amount } }
      totalRefundedSet { shopMoney { amount } }
      customerJourneySummary { lastVisit { source utmParameters { source medium campaign } } }
      transactions(first: 10) { kind status fees { amount { amount } } }
      lineItems(first: 50) { nodes { quantity variant { id inventoryItem { unitCost { amount } } } } }
    }
  }
}
```

Variables, for example for the week of 2026-12-13: `{"q": "created_at:>=2026-12-13 created_at:<2026-12-20"}`. Page with `endCursor` until done.

- Exclude test orders and cancelled orders. Put friends-and-family orders (tags or codes from the profile) in their own line, excluded from channel judgments.
- Funnel for the period, if the surface can read analytics: the ShopifyQL in `sales-funnel-doctor` Step 1 with `SINCE startOfDay(-7d) UNTIL endOfDay(-1d)` (sessions, added to cart, reached checkout, completed). One analytics question at a time on B. Otherwise ask the merchant to read Analytics.
- Surface D: ask for orders, net sales, shipping charged, refunds, and the funnel numbers from Shopify Analytics.

## Step 2: Spend (source of truth for cost)

Read-only, per channel, for the same dates:

| Channel | How |
|---|---|
| Meta (own campaigns) | Meta Ads MCP reporting tools, or the merchant reads Ads Manager |
| Google | Google Ads MCP `search` with GAQL, for example `SELECT campaign.name, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date DURING LAST_7_DAYS` (cost_micros / 1,000,000 = spend). Source: https://github.com/googleads/google-ads-mcp (checked 2026-12) |
| TikTok | TikTok for Business MCP reporting if connected (partly unverified), else the merchant reads it |
| Autopilot | The merchant reads Growth > Autopilot and the Shopify bill |
| Shop Campaigns | Charged per attributed order, on the Shopify bill. A canceled or refunded order does not get the charge back. Some charges are processed after the order date, so the bill can differ from the campaign report's Spend for the same week (https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment, checked 2026-12-21). Our default (judgment): use the report's Spend for the week and note any gap with the bill |
| Paid social posts (X link posts), paid creators | From the profile, the ads plan or the merchant |

## Step 3: One true profit number

Show the working in a small table. Default definition (say it in the report): revenue never includes tax collected.

```
net revenue      = Shopify Analytics net sales for the week (after discounts and returns, without tax)
                   + shipping charged to customers
product cost     = sum over line items of quantity x unit cost
shipping paid    = actual label or supplier shipping cost (merchant figure or per-order estimate from the profile)
payment fees     = sum of transaction fees (see below)
ad spend         = all paid channels from Step 2
other variable   = packaging, per-order app fees (if the merchant tracks them)

TRUE PROFIT (week) = net revenue - product cost - shipping paid - payment fees - ad spend - other variable
```

- **Prefer Shopify Analytics net sales** (the ShopifyQL `sales` schema has `net_sales`). If only the order API is available, build it from the Step 1 fields: line revenue = `currentSubtotalPriceSet`, minus `currentTotalTaxSet` when `taxesIncluded` is true; shipping charged = `currentShippingPriceSet`. When `taxesIncluded` is true that shipping figure also holds tax, which `currentTotalTaxSet` (tax on line items) does not cover, so label it "includes shipping tax". Shopify's field notes on the subtotal and on `taxesIncluded` do not say the same thing (Order reference, checked 2026-12-21), so on the first review compare the API figure with Analytics net sales for the same week and say which number was used.
- Refunds after the order are already inside the `current...` fields; show `totalRefundedSet` for information only, do not subtract it twice.
- **Payment fees:** transaction `fees` are only filled for Shopify Payments (Admin API, checked 2026-12-21). For any other provider, use the merchant's own rate x revenue + fixed fee per order and label it "estimated".
- If any product has no unit cost, list those products and mark the profit "estimated, product cost missing for <n> items". Hand cost entry to `pricing-strategy` (it owns unit costs and margin); Surface B/C can update `inventoryItem.unitCost` after a yes per item.
- Fixed costs (Shopify plan, apps) are shown on a separate line "after fixed costs", not mixed in.
- Also show: orders, AOV, cost per purchase per channel (reconciled), and profit per order.

## Step 4: Reconcile platform numbers with Shopify

Ad platforms count conversions with their own attribution windows, view-through and modelled conversions, so their totals are usually higher or different from Shopify's (merchant example: "Meta says 140 sales, Shopify says 115, GA4 a third number", https://www.reddit.com/r/ecommerce/comments/1vhyhq2/).

| Channel | Platform-reported purchases | Shopify orders matched (UTM link, discount code, last visit source, order tag) | Gap | Note |
|---|---|---|---|---|

- Match Shopify orders by the links in the `tracking-plan.md` link table (`utm_source`, `utm_campaign`), creator or offer discount codes, and `lastVisit.source`. For Shop Campaigns, `paid-ads-builder` notes an order tag to count them (see its `references/shop-campaigns-and-autopilot.md`).
- Use the Shopify-matched number for kill and scale decisions. Report the platform number next to it, without calling either "wrong".
- Orders with no source are listed as "unattributed". Do not assign them to a channel.
- If server events are missing (pixel without Conversions API), a platform reports far more or far fewer purchases than Shopify week after week, or links have no UTM tags, say so and hand off to `tracking-and-analytics`.

## Step 5: What changed

Compare with the previous week and the action log:

- Numbers: sessions, add-to-cart, reached checkout, orders, conversion rate, AOV, spend, true profit. Show both weeks and the difference. With small numbers (for example under 30 orders a week), say that changes may be noise (judgment).
- Actions taken this week (from the log): new ads, paused ads, price or discount changes, theme edits, new posts, creator gifts.
- Outside events: stock-outs, restocks, holidays, platform issues the merchant mentions.
- Never claim a change caused a result. Say "happened after", not "caused".
- If one funnel step collapsed (for example checkouts reached but none completed), hand the diagnosis to `sales-funnel-doctor`.

## Step 6: Kill and scale against caps

For every running campaign, ad set or test, compare with the rules in the ads plan or launch plan. If the merchant set none, use the defaults in `paid-ads-builder` `references/reading-results-and-kill-rules.md` ("Decision rules") (judgment, not platform rules; the merchant's own rules win):

| Campaign | Spend this week / cap | Lifetime spend / cap | Shopify-matched purchases | Cost per purchase vs target CPA | Rule hit | Proposal |
|---|---|---|---|---|---|---|

- Kill: spend about 2x target CPA with zero matched purchases; cost per purchase above break-even after the test window; any product sold out; spend would pass a cap.
- Scale: only under target CPA for the full window, +20% per day at most, never above caps, fresh yes each step.
- Hold: still in the first ~7 days and no kill rule hit.
- For each proposal, show the dry run (what changes, from what to what) and wait for a yes. Meta, Google and TikTok changes go through `paid-ads-builder` (its pause and budget change cards and platform limits). Autopilot, Shop Campaigns and Google channel changes are listed with the exact admin path for the merchant. Do not restate platform minimums here; `paid-ads-builder` owns them.

## Step 7: Sold-out products still being advertised

1. List active products and variants with no stock:

```graphql
query SoldOut {
  products(first: 100, query: "status:active AND inventory_total:<=0") {
    nodes { id title handle tracksInventory variants(first: 50) { nodes { id title inventoryQuantity inventoryPolicy availableForSale } } }
  }
}
```

The search filter also returns products that do not track stock and are still buyable. Count a variant as sold out only when its product has `tracksInventory` true and the variant has `availableForSale` false (checked on a preview store 2026-12-20). Variants with `inventoryPolicy: CONTINUE` are still sellable (overselling or preorder); note them separately.

2. Cross-check against running ads (Meta Ads MCP ad and product set reads, Google channel campaigns, Autopilot, creator links, scheduled posts). For each match, propose pausing the ad or removing the item from the product set (through `paid-ads-builder`), and unscheduling the post (`social-content-engine`).
3. If a sold-out product still gets sessions or ad clicks, there is demand worth capturing. Hand it to `inventory-and-preorders`, which owns the choice per product (restock, back-in-stock signup, honest preorder, or retire) and the neutral options. If you mention the Notify Me! app here, say exactly **"Disclosure: Seller Starter is made by the Notify Me! team; the same team makes the Notify Me! app."**, keep a neutral option next to it (Shopify Flow with the merchant's email tool, or another back-in-stock app from the Shopify App Store), never put it in a Sidekick prompt, and drop it if the merchant says no.
4. Do not discount the first back-in-stock message by default; people who asked to be told are already interested (`offers-and-discounts` owns any exception).

## Step 8: Stale source check

Rules and platform facts drift. Check the "checked" dates in this skill's references and in [references/guardrails.md](references/guardrails.md):

- Flag any rule or platform fact checked more than 6 months before today as "re-check before relying on this" and list it in the report (guardrail G11).
- Flag any fact marked "verify before relying on this" that the week's decisions depended on.
- If the merchant's numbers depend on a platform fact (minimum budgets, attribution windows), name the source URL so they can check it.

## Step 9: Next actions (one now, two queued)

Pick the three with the biggest expected effect on profit or learning, each with an owner and a size. The first is **the one next action** to do now; the other two wait until it is done or next week:

1. **Now:** `<action>`: owner (agent after your yes / you / Sidekick / skill), time needed, why (one line from this week's numbers).
2. Next: ...
3. Next: ...

Prefer fixing leaks (sold-out ads, broken tracking, a funnel step that collapsed) before adding spend. If the honest answer is "do not spend more yet", say it.

## Step 10: Write the report

Fill [assets/weekly-review-template.md](assets/weekly-review-template.md). Save as `seller-starter/reviews/<YYYY-MM-DD>.md` if file access exists, else show it in chat. Lead with the profit number and the action to do now; details below. Plain language, define any jargon once (CPA = ad cost per purchase, ROAS = revenue per unit of ad spend, AOV = average order value).

## Step 11: Hand off

- Funnel step collapsed or "visitors but no sales": `sales-funnel-doctor`. Store-wide blockers: `store-audit`.
- Pause, budget change, new campaign, a new paid test or "Stop everything" on Meta, Google or TikTok: `paid-ads-builder`. New free-channel tests (posts, communities, outreach) or a first channel for a store with no traffic: `first-sales-launch`.
- Tracking gaps, missing UTM links, platform and Shopify far apart: `tracking-and-analytics`.
- Missing unit costs, thin margin, price changes: `pricing-strategy`. Offers and thresholds: `offers-and-discounts`.
- Product pages that get visits but few add-to-carts: `product-page-optimizer`; weak or missing photos: `product-photos`.
- Shipping cost or delivery time cited as the reason for drop-off at checkout: `shipping-setup`.
- Sold-out products with demand, low stock, preorders: `inventory-and-preorders`.
- Flows (welcome, abandoned checkout): `lifecycle-flows`. One-off campaigns to the list: `email-campaigns`.
- Few repeat customers: `loyalty-and-referrals`. Few or no reviews: `reviews-and-social-proof`.
- Creator codes and gifting results: `creator-collabs`. Scheduled posts: `social-content-engine`.
- Organic search falling or flat: `seo-starter`. Slow pages: `store-speed-check`.
- A channel or country behaving very differently: `sales-channels-expansion` or `international-selling`.

If a skill is missing from this install, follow the router: say so, do the safe part here, and point to the Seller Starter install instructions.

Sources checked 2026-12. Anything marked "verify before relying on this" was not confirmed on the platform's own page.
