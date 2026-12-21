# Money math, tracking and decisions

All inputs come from the merchant's profile and real orders. Nothing here is a benchmark. The worked example uses **example inputs** only, to show the arithmetic.

## 1. Formulas

```
gift cost per creator   = product cost + packing + shipping you pay
round budget            = creators in the round x gift cost per creator + any flat fees
order value after code   = price x (1 - code percent)
contribution per order  = order value after code - product cost - shipping you pay
                          - payment fees - packing
payout fee              = 0.029 on Shopify Collabs automatic payments, 0 if you pay by hand
commission cost         = order value after code x commission x (1 + payout fee)
safe max commission     = (contribution per order - smallest profit per order you accept)
                          / (order value after code x (1 + payout fee))
contribution after comm = contribution per order - commission cost
orders to repay round   = round budget / contribution after comm       (round up)
flat fee break-even     = flat fee / contribution after comm           (round up)
worst case code giveaway = code usage limit x average order x code percent
```

Notes:

- Check which amount the commission is paid on in the program settings. This file assumes the order value after the creator's discount; if the base is different, use that.
- The 2.9% payout fee is charged on each automatic commission payment, so it scales with the commission, not the order (Shopify's example: $100 sale, 10% commission, $0.29 fee; https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/payments, checked 2026-12-21).
- Payment fees depend on the store's plan and payment provider. Use the merchant's real rate.
- The creator code percent must also be at or below `d_max` from `offers-and-discounts`.

## 2. Worked example (example inputs, not advice)

Example inputs: price 40.00, creator code 15%, product cost 10.00, shipping the store pays 6.00, payment fees 1.30 per order, packing 1.00, smallest profit accepted 5.00 per order, Collabs commission 10%, 8 creators in the round, one flat fee offer of 150.00.

```
order value after code   = 40.00 x 0.85                          = 34.00
contribution per order   = 34.00 - 10.00 - 6.00 - 1.30 - 1.00     = 15.70
safe max commission      = (15.70 - 5.00) / (34.00 x 1.029)       = 0.306 -> about 30%
commission cost at 10%   = 34.00 x 0.10 x 1.029                   = 3.50
contribution after comm  = 15.70 - 3.50                           = 12.20
gift cost per creator    = 10.00 + 1.00 + 6.00                    = 17.00
round budget (gifts)     = 8 x 17.00                              = 136.00
orders to repay round    = 136.00 / 12.20 = 11.1                  -> 12 orders
flat fee break-even      = 150.00 / 12.20 = 12.3                  -> 13 orders from that one post
```

How to read it: in this example a 10% commission leaves room; the gift round needs 12 orders across all 8 creators to pay for itself; the 150.00 fee needs 13 orders from one post. Show the merchant these numbers on the dry-run card, then let them decide.

## 3. Tracking setup

Each creator gets:

- a **code** (manual route or Collabs program), so buyers who type it are counted;
- a **link** with `utm_source=<platform>&utm_medium=creator&utm_campaign=<handle>`, so clicks are counted;
- a **row** in `seller-starter/creators.md`.

Exclude the merchant's own test orders, friends and family, and orders the creator placed themselves.

## 4. Reading orders (Surface B or C; needs order read access)

Orders by creator code. The `discount_code` filter is case-insensitive and only looks at the first discount code used on an order (Admin GraphQL `orders` query reference, https://shopify.dev/docs/api/admin-graphql/latest/queries/orders, checked 2026-12-21).

```graphql
query CreatorOrders($q: String!, $after: String) {
  orders(first: 100, query: $q, after: $after) {
    pageInfo { hasNextPage endCursor }
    nodes {
      name
      createdAt
      discountCodes
      sourceName
      tags
      taxesIncluded
      currentSubtotalPriceSet { shopMoney { amount currencyCode } }
      currentTotalTaxSet { shopMoney { amount currencyCode } }
      customerJourneySummary {
        customerOrderIndex
        daysToConversion
        firstVisit { source referrerUrl landingPage utmParameters { source medium campaign content term } }
        lastVisit  { source referrerUrl landingPage utmParameters { source medium campaign content term } }
      }
    }
  }
}
```

Variables: `{"q": "discount_code:MAYA15 created_at:>=2027-02-01"}`.

**Revenue must be tax-free.** Shopify's `Order` reference says the subtotal is after discounts and, when `taxesIncluded` is `true`, also includes tax (https://shopify.dev/docs/api/admin-graphql/latest/objects/Order, checked 2026-12-21). So:

- Best: take net sales per discount code or UTM campaign from Shopify Analytics, which leaves taxes out. Use Analytics > Reports (for example a sales by discount report; verify the report name in your admin), or ask Sidekick "Show net sales by discount code since February 1, 2027".
- From the query: if `taxesIncluded` is `false`, use `currentSubtotalPriceSet` as is. If it is `true`, use `currentSubtotalPriceSet - currentTotalTaxSet`. `currentTotalTaxSet` can also hold tax on shipping, so this slightly understates revenue; say so in the scorecard rather than guess the split.

Orders from a creator link without the code: read the round's orders (`{"q": "created_at:>=2027-02-01"}`) and keep those whose `firstVisit` or `lastVisit` has `utmParameters.medium = "creator"` and `campaign = <handle>`. `customerJourneySummary` can be empty when Shopify has no visit data for an order; count those orders as "unknown source", not as a creator's.

On Surface C:

```
shopify store execute --store <store> --query-file creator-orders.graphql --variable-file vars.json --json
```

Reads need no `--allow-mutations`. Status: schema-checked only (fields `discountCodes`, `taxesIncluded`, `currentSubtotalPriceSet`, `currentTotalTaxSet`, `customerJourneySummary`, `sourceName`, `tags`; `CustomerVisit` fields `utmParameters`, `source`, `referrerUrl`, `landingPage`; `UTMParameters` fields `campaign`, `content`, `medium`, `source`, `term`). Not run on a store.

`customerOrderIndex` tells you if it was the buyer's first order (1) or a repeat. Creator sales from new customers are worth more to a new store than repeat customers using a code they could have done without (judgment).

On Collabs: use Apps > Collabs reports (Performance, Sales, Gifts history, per-creator visits and conversions) and copy the lines into the tracker. On Surface D or E: the merchant exports orders filtered by discount code in admin, or asks Sidekick "Show orders that used the discount code MAYA15 since February 1, 2027."

Check refunds and returns in admin before paying any manual commission.

## 5. Scorecard (one row per creator per round)

| Creator | Posted (link) | Disclosure seen | Visits | Orders (code) | Orders (link only) | New customers | Revenue after code, before tax | Gift cost | Fee | Commission + payout fee | Contribution after all costs | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|---|

`contribution after all costs = sum of order contributions - gift cost - fee - commission cost`.

Round summary: total spent (gifts + fees + commission), orders, new customers, contribution after all costs, posts made out of gifts sent, and posts correctly disclosed. Feed it to `weekly-growth-review`.

## 6. Decision rules (judgment, per creator, about 2 weeks after their post)

| What happened | Decision |
|---|---|
| Contribution after all costs above 0, or orders from new customers the merchant values, and disclosure correct | **Repeat:** offer affiliate (template 5) or a paid post within caps, with the break-even shown |
| A few orders, contribution below 0, good content | **Affiliate only:** no more gifts or fees; ask for usage rights if the content is useful |
| Posted, no visits or orders | **Thank and stop.** No new gifts |
| No post after about 4 weeks | One friendly check-in (template 10), then no more gifts. Never ask for a post in return for the gift |
| Disclosure missing and not fixed | **Pause:** no new gifts, deactivate the code (after a yes), pause on Collabs |
| Code found on coupon sites | Deactivate the code (after a yes), issue a new one only if the creator agrees not to share it there |

Round-level: if the whole round is below 0 after all costs, do not start a bigger round. Change one thing (product gifted, niche, creator size, offer) and run a small round again, or move effort to `social-content-engine` or `seo-starter`.
