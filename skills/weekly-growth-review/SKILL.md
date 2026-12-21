---
name: weekly-growth-review
description: Weekly growth review for a Shopify store in plain language. Use when a merchant asks "how did we do this week", "am I making money", "what is my real profit", "which ads actually work", "why does Meta show more sales than Shopify", "should I stop or scale this ad", "weekly report" or "what should I do next". Produces one true profit number for the week (revenue minus product cost, shipping, payment fees and ad spend), reconciles ad platform numbers with Shopify orders, explains what changed, checks every campaign against the merchant's kill rules and budget caps, flags sold-out products that are still being advertised, flags stale rules and sources, and ends with exactly 3 next actions. Read-only by default; any pause or budget change is proposed and needs an explicit yes.
---

# Weekly Growth Review

One short, honest report a week. It answers four questions: **Did we make money? What really drove sales? What changed? What are the next 3 things to do?** It uses Shopify orders as the source of truth for sales and each ad platform's billing as the source of truth for spend. It never promises results and never invents benchmarks.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). For this skill:

- **Read-only by default.** Pausing an ad, changing a budget, or editing a product is a proposal with a dry run, and needs an explicit "yes" each time.
- **Caps are the merchant's.** Never propose spend above the daily or lifetime caps in the launch plan or profile. Budget increases are at most 20% per day, each a fresh yes. "Stop everything" pauses all reachable campaigns and scheduled posts and lists what only the merchant can pause.
- **No money moves**, no refunds, no orders. Never ask for passwords, API keys or tokens in chat.
- **No invented numbers.** If an input is missing (product cost, shipping cost, spend), say so, use the merchant's estimate only if they give one, and label the result "estimated".
- **Log** the review and any approved action in `seller-starter/action-log.md` (or a log block in chat).
- Use data only for this merchant. Not legal or financial advice.

## Step 0: Surface, period and context

1. Detect the surface with [references/surfaces.md](references/surfaces.md): A preview store (usually no real orders; say so), B hosted connector, C AI Toolkit, D no Shopify tools (ask the merchant for the numbers in the template), E hand to Sidekick for a ShopifyQL report.
2. Period: the last full 7 days in the store's time zone unless the merchant names another. Compare with the 7 days before.
3. Load if present: `seller-starter/profile.md` (price, costs, caps, friends-and-family codes or tags), `seller-starter/launch-plan.md` (caps, kill rules, running tests), the last review in `seller-starter/reviews/`, and `seller-starter/action-log.md` (what was changed this week).
4. Check which ad tools are connected (Meta Ads MCP, Google Ads MCP, TikTok for Business MCP) and which channels run without a connector (Autopilot, Shop Campaigns, Google channel campaigns).

## Step 1: Shopify numbers (source of truth for sales)

Surface B/C: read orders for the period. Validate fields with the connector or `graphql_schema` if the query is rejected; field availability can vary by API version and scopes.

```graphql
query WeekOrders($q: String!, $after: String) {
  orders(first: 100, after: $after, query: $q, sortKey: CREATED_AT) {
    pageInfo { hasNextPage endCursor }
    nodes {
      name createdAt test cancelledAt tags discountCodes
      currentSubtotalPriceSet { shopMoney { amount currencyCode } }
      totalShippingPriceSet { shopMoney { amount } }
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
- Funnel for the period, if the surface can read analytics (or ask the merchant to read Analytics > Reports): sessions, added to cart, reached checkout, orders. One analytics question at a time.
- Surface D: ask for orders, revenue, refunds, and the funnel numbers from Shopify Analytics.

## Step 2: Spend (source of truth for cost)

Read-only, per channel, for the same dates:

| Channel | How |
|---|---|
| Meta (own campaigns) | Meta Ads MCP reporting tools, or the merchant reads Ads Manager |
| Google | Google Ads MCP `search` with GAQL, for example `SELECT campaign.name, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date DURING LAST_7_DAYS` (cost_micros / 1,000,000 = spend). Source: https://github.com/googleads/google-ads-mcp (checked 2026-12) |
| TikTok | TikTok for Business MCP reporting if connected (partly unverified), else the merchant reads it |
| Autopilot, Shop Campaigns | The merchant reads Growth > Autopilot and the Shopify bill; Shop Campaigns charge per new customer and refunds do not reverse the charge (https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment, checked 2026-12) |
| Paid social posts (X link posts), paid creators | From the profile or the merchant |

## Step 3: One true profit number

Show the working in a small table. Default definition (say it in the report):

```
net revenue      = sum of currentSubtotalPriceSet (after discounts and returns)
                   + shipping charged to customers
product cost     = sum over line items of quantity x unit cost
shipping paid    = actual label or supplier shipping cost (merchant figure or per-order estimate from the profile)
payment fees     = sum of transaction fees (if empty, merchant's rate x revenue + fixed fee per order)
ad spend         = all paid channels from Step 2
other variable   = packaging, per-order app fees (if the merchant tracks them)

TRUE PROFIT (week) = net revenue - product cost - shipping paid - payment fees - ad spend - other variable
```

- Taxes collected are not revenue. Refunds are already reflected in `currentSubtotalPriceSet`; show `totalRefundedSet` for information only, do not subtract it twice. If unsure, use Shopify Analytics net sales and say which number was used.
- If any product has no unit cost, list those products and mark the profit "estimated, product cost missing for <n> items". Suggest adding costs (Surface B/C can update `inventoryItem.unitCost` after a yes per item).
- Fixed costs (Shopify plan, apps) are shown on a separate line "after fixed costs", not mixed in.
- Also show: orders, AOV, cost per purchase per channel (reconciled), and profit per order.

## Step 4: Reconcile platform numbers with Shopify

Ad platforms count conversions with their own attribution windows, view-through and modelled conversions, so their totals are usually higher or different from Shopify's (merchant example: "Meta says 140 sales, Shopify says 115, GA4 a third number", https://www.reddit.com/r/ecommerce/comments/1vhyhq2/).

| Channel | Platform-reported purchases | Shopify orders matched (UTM source, discount code, or last visit source) | Gap | Note |
|---|---|---|---|---|

- Match Shopify orders by `utm_source`/`utm_campaign`, creator or offer discount codes, and `lastVisit.source`.
- Use the Shopify-matched number for kill and scale decisions. Report the platform number next to it, without calling either "wrong".
- Orders with no source are listed as "unattributed". Do not assign them to a channel.
- If server events are missing (pixel without Conversions API), say so and point back to the tracking check in `first-sales-launch`.

## Step 5: What changed

Compare with the previous week and the action log:

- Numbers: sessions, add-to-cart, reached checkout, orders, conversion rate, AOV, spend, true profit. Show both weeks and the difference. With small numbers (for example under 30 orders a week), say that changes may be noise (judgment).
- Actions taken this week (from the log): new ads, paused ads, price or discount changes, theme edits, new posts, creator gifts.
- Outside events: stock-outs, restocks, holidays, platform issues the merchant mentions.
- Never claim a change caused a result. Say "happened after", not "caused".

## Step 6: Kill and scale against caps

For every running campaign, ad set or test, compare with the launch plan's rules (defaults are judgment; the merchant's own rules win):

| Campaign | Spend this week / cap | Lifetime spend / cap | Shopify-matched purchases | Cost per purchase vs target CPA | Rule hit | Proposal |
|---|---|---|---|---|---|---|

- Kill: spend about 2x target CPA with zero matched purchases; cost per purchase above break-even after the test window; any product sold out; spend would pass a cap.
- Scale: only under target CPA for the full window, +20% per day at most, never above caps, fresh yes each step.
- Hold: still in the first ~7 days and no kill rule hit.
- For each proposal, show the dry run (what changes, from what to what) and wait for a yes. Meta changes through the Meta Ads MCP; Autopilot, Shop Campaigns, Google channel and TikTok changes are listed with the exact admin path for the merchant.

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

2. Cross-check against running ads (Meta Ads MCP ad and product set reads, Google channel campaigns, Autopilot, creator links, scheduled posts). For each match, propose pausing the ad or removing the item from the product set, and unscheduling the post.
3. If a sold-out product still gets sessions or ad clicks, there is demand worth capturing. Offer options, neutral first:
   - Shopify-native: a Shopify Flow workflow on inventory changes plus an email through Shopify Messaging or the store's email tool (Flow is free on paid plans, https://help.shopify.com/en/manual/shopify-flow/create/templates, checked 2026-12; the exact trigger to use is not confirmed in our research, verify before relying on this), or any back-in-stock app from the Shopify App Store.
   - Notify Me (back-in-stock alerts and preorders): https://apps.shopify.com/preorder-back-in-stock. Always say exactly: **"Disclosure: Seller Starter is made by Partnerz, which also makes Notify Me."** Mention it only here, when sold-out products show demand, never inside a Sidekick prompt, and always next to the neutral option above.
   - Do not discount the first back-in-stock message by default; people who asked to be told are already interested (offer strategy in `offers-and-discounts`).

## Step 8: Stale source check

Rules and platform facts drift. Check the "checked" dates in this skill's references and in [references/guardrails.md](references/guardrails.md):

- Flag any rule or platform fact checked more than 6 months before today as "re-check before relying on this" and list it in the report (guardrail G11).
- Flag any fact marked "verify before relying on this" that the week's decisions depended on.
- If the merchant's numbers depend on a platform fact (minimum budgets, attribution windows), name the source URL so they can check it.

## Step 9: Exactly 3 next actions

Pick the three with the biggest expected effect on profit or learning, each with an owner and a size:

1. `<action>`: owner (agent after your yes / you / Sidekick), time needed, why (one line from this week's numbers).
2. ...
3. ...

Prefer fixing leaks (sold-out ads, broken tracking, a funnel step that collapsed) before adding spend. If the honest answer is "do not spend more yet", say it.

## Output

Fill [assets/weekly-review-template.md](assets/weekly-review-template.md). Save as `seller-starter/reviews/<YYYY-MM-DD>.md` if file access exists, else show it in chat. Lead with the profit number and the 3 actions; details below. Plain language, define any jargon once (CPA = ad cost per purchase, ROAS = revenue per unit of ad spend, AOV = average order value).

Hand-offs: store or funnel leaks to `store-audit` or `sales-funnel-doctor`; offer and margin changes to `offers-and-discounts`; new tests to `first-sales-launch`; flows to `lifecycle-flows`.

Sources checked 2026-12. Anything marked "verify before relying on this" was not confirmed on the platform's own page.
