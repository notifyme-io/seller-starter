# Offer library: 14 starter offers

Each recipe has: the goal, when to use it and when not to, the margin check, what it may combine with, the end-date rule, the exact Admin GraphQL mutation with variables, a Sidekick prompt that does the same thing, and its verification status.

Read [../SKILL.md](../SKILL.md) first: every recipe still goes through the margin check, the summary block and an explicit yes. Formulas are in [margin-math.md](margin-math.md); limits and sources in [discount-limits.md](discount-limits.md).

## How these were verified (2026-12-20)

- **Schema:** every mutation and input type was looked up in the Admin GraphQL schema (API version 2026-10) on a throwaway preview test store with the Shopify MCP `graphql_schema` tool.
- **Live validator:** each mutation document and its variables were sent with `graphql_mutation`. Shopify's validator checks the document and variables before it checks access. A deliberately broken call was rejected for a bad enum value, a broken "pick only one" input, a wrong number type and an unknown field, so the validator does check variables. Every recipe below that says "schema-checked only" passed that check.
- **Execution:** every discount mutation was then refused with "Access denied ... Required access: Apps must have `write_discounts` access scope" and "Nothing was changed". The preview-store Shopify MCP did not have `write_discounts` or `read_discounts` that day, so no discount could be created or read back. Selling plans were refused for missing purchase-options scopes. Creating products and a collection did work.
- **Not done:** creating at least 4 offers and reading them back on a live store. That needs a saved development store connected through the Shopify AI Toolkit with `read_discounts,write_discounts` (or a connector surface that has discount scopes). Until then, treat runtime behaviour (what the checkout actually does) as unverified.

Status labels used below:
- **Schema-checked only**: the live validator accepted this exact mutation and these variables on a preview store on 2026-12-20; execution was refused because the preview-store MCP lacks `write_discounts`.
- **Schema-checked by shape**: not sent with these exact values, but the same input shape was accepted in another recipe (named).

## Conventions

- **Percent values in discounts are decimals from 0 to 1**: 0.10 means 10%. (Selling plan deposits use 0 to 100; see recipe 13.)
- **Money values are strings** in the store currency: `"60.00"`.
- **Quantities in minimums and BXGY are strings** (`"3"`) because the type is UnsignedInt64. Exception: `usesPerOrderLimit` is an Int (`1`) on code BXGY but a string (`"1"`) on automatic BXGY.
- **Dates** are ISO 8601 with the store's offset. Read it with `query { shop { ianaTimezone timezoneOffset } }`. Examples use `-05:00` (New York winter time); replace it with the store's offset for the actual date.
- **IDs** in angle brackets (`<collection id>`) are filled from read queries. Never type them from memory.
- **`context`** chooses who can use the discount (it replaced the older `customerSelection`). Pick exactly one of: `{"all": "ALL"}`, `{"customers": {"add": [...]}}`, `{"customerSegments": {"add": [...]}}`, `{"markets": {"add": [...]}}`.
- **Tags:** add `"tags": ["seller-starter"]` to code and automatic basic discounts if you want the audit to find them with `tag:seller-starter`.
- Errors come back in `userErrors { field message code }`. If it is not empty, nothing was created.

## Goal index

| # | Offer | Goal | Type |
|---|---|---|---|
| 1 | Welcome code | First order | Code, basic |
| 2 | Free shipping over a threshold | Bigger orders | Automatic, free shipping |
| 3 | Launch week sale | Launch | Automatic, basic |
| 4 | Founding 100 | Launch | Code, basic, capped |
| 5 | Fixed bundle (starter kit) | Bigger orders | Shopify Bundles app, or automatic BXGY |
| 6 | Any 3, save 15% | Bigger orders, clear stock | Automatic, basic |
| 7 | Volume tiers | Bigger orders | 3 automatic, basic |
| 8 | Buy 1 get 1 50% off | Clear stock | Automatic BXGY |
| 9 | Gift with purchase | Bigger orders | Automatic BXGY |
| 10 | VIP early access | Reward VIPs | Code, basic, targeted |
| 11 | Abandoned checkout unique codes | Win back carts | Code, basic, bulk codes |
| 12 | Back-in-stock thank-you | Restock | No discount, or pattern of 11 |
| 13 | Preorder with deposit | Sell before stock | Selling plan |
| 14 | Win-back | Lapsed buyers | Code, basic, fixed amount |

---

## 1. Welcome code (WELCOME10)

- **Goal:** first order from people who join the email list.
- **Use when:** from day one, shown in the signup popup or welcome email.
- **Do not use when:** you want to show it on the homepage banner to everyone (it trains visitors to wait for a code).
- **Margin check:** 10% must be at or under `d_max`, including anything it can combine with.
- **Combines with:** shipping discounts only, so it cannot stack with sales.
- **End date:** 90 days out as a review date, then renew on purpose.
- **Targeting note:** "once per customer" is not the same as "first order only": a past buyer can still use it once. True first-order targeting needs a customer segment (needs `write_customers`; segment query syntax: verify before relying on this). Default to everyone, once per customer, and share the code only in the welcome message.

```graphql
mutation CreateCodeBasic($d: DiscountCodeBasicInput!) {
  discountCodeBasicCreate(basicCodeDiscount: $d) {
    codeDiscountNode { id }
    userErrors { field message code }
  }
}
```

```json
{"d": {
  "title": "Welcome 10% first order",
  "code": "WELCOME10",
  "startsAt": "2027-01-01T00:00:00-05:00",
  "endsAt": "2027-03-31T23:59:59-04:00",
  "context": {"all": "ALL"},
  "customerGets": {"value": {"percentage": 0.10}, "items": {"all": true}},
  "appliesOncePerCustomer": true,
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create a discount code WELCOME10: 10% off the entire order, available to all customers, limited to one use per customer, combines with shipping discounts only. Start January 1, 2027 at 12:00 am and end March 31, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 2. Free shipping over a threshold (automatic)

- **Goal:** bigger orders. Usually the strongest order-value lever for a new store.
- **Use when:** you know your average order value, or have a cautious estimate the merchant agreed to.
- **Do not use when:** the threshold is below your current average order (you give shipping away on orders you would have got anyway).
- **Margin check:** threshold `T >= AOV0 + S / g` (see margin-math). Cap expensive express rates with `maximumShippingPrice` (set it to your standard rate; the 15.00 below is a placeholder).
- **Combines with:** product and order discounts (shoppers expect free shipping to work with a sale), not other shipping discounts.
- **End date:** 90 days, then re-check the threshold with real order data.

```graphql
mutation CreateAutoFreeShipping($d: DiscountAutomaticFreeShippingInput!) {
  discountAutomaticFreeShippingCreate(freeShippingAutomaticDiscount: $d) {
    automaticDiscountNode { id }
    userErrors { field message code }
  }
}
```

```json
{"d": {
  "title": "Free shipping over $60",
  "startsAt": "2027-01-01T00:00:00-05:00",
  "endsAt": "2027-03-31T23:59:59-04:00",
  "minimumRequirement": {"subtotal": {"greaterThanOrEqualToSubtotal": "60.00"}},
  "destination": {"all": true},
  "maximumShippingPrice": "15.00",
  "combinesWith": {"productDiscounts": true, "orderDiscounts": true, "shippingDiscounts": false}
}}
```

To limit it to some countries use `"destination": {"countries": {"add": ["US"]}}`. The code version is `discountCodeFreeShippingCreate(freeShippingCodeDiscount: $d)` with type `DiscountCodeFreeShippingInput`, which also takes `code`, `usageLimit` and `appliesOncePerCustomer` (schema-checked only).

Sidekick prompt:
```
Create an automatic free shipping discount: free shipping to all countries on orders of $60 or more, only for shipping rates up to $15. It combines with product and order discounts. Start January 1, 2027 and end March 31, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 3. Launch week sale (automatic, time-boxed)

- **Goal:** launch. A reason to buy in the first week.
- **Use when:** the first 7 days after launch, announced to the pre-launch list and socials.
- **Do not use when:** the store has not passed its readiness checks (see the store-audit skill), or the sale would run with no end.
- **Margin check:** percent at or under `d_max` of the lowest-margin product in scope. Leave low-margin products out by using a launch collection instead of the whole store.
- **Combines with:** shipping only.
- **End date:** 7 days. Remove launch wording from the storefront the same day.

```graphql
mutation CreateAutoBasic($d: DiscountAutomaticBasicInput!) {
  discountAutomaticBasicCreate(automaticBasicDiscount: $d) {
    automaticDiscountNode { id }
    userErrors { field message code }
  }
}
```

```json
{"d": {
  "title": "Launch week 15% off",
  "startsAt": "2027-01-10T00:00:00-05:00",
  "endsAt": "2027-01-17T23:59:59-05:00",
  "customerGets": {"value": {"percentage": 0.15}, "items": {"collections": {"add": ["<launch collection id>"]}}},
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create an automatic discount "Launch week 15% off": 15% off products in the collection "<launch collection name>", no code needed, combines with shipping discounts only. Start January 10, 2027 at 12:00 am and end January 17, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 4. Founding 100 (capped code)

- **Goal:** launch, with honest scarcity ("first 100 orders").
- **Use when:** launching with creators or a waitlist.
- **Do not use when:** you cannot afford the worst case: `usageLimit x AOV x d` (100 x $50 x 20% = $1,000 given away).
- **Margin check:** `d_max` and the worst-case cost above.
- **Combines with:** shipping only.
- **End date:** 2 to 3 weeks; the cap may end it sooner.
- **Honesty:** only say "first 100" because `usageLimit` really is 100.

Mutation: same as recipe 1 (`discountCodeBasicCreate`).

```json
{"d": {
  "title": "Founding 100",
  "code": "FOUNDING20",
  "startsAt": "2027-01-10T00:00:00-05:00",
  "endsAt": "2027-01-31T23:59:59-05:00",
  "context": {"all": "ALL"},
  "usageLimit": 100,
  "appliesOncePerCustomer": true,
  "customerGets": {"value": {"percentage": 0.20}, "items": {"all": true}},
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create a discount code FOUNDING20: 20% off the entire order, all customers, one use per customer, limited to 100 uses in total, combines with shipping discounts only. Start January 10, 2027 and end January 31, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 5. Fixed bundle (starter kit)

- **Goal:** bigger orders, and a higher-priced hero item for a new store.
- **Use when:** 2 to 4 products are usually bought together.
- **Do not use when:** the component products change often (renamed or deleted variants can push a bundle back to draft, and the bundle price does not follow component prices).
- **Margin check:** `B x (1 - p) - sumC - S - f >= F`. Shown discount = `1 - B / sumP`.
- **Do not create bundle products through the API.** Shopify's own guidance for agents says never to create a bundle: the app that creates it becomes its owner and the merchant can lose the ability to edit it. The Shopify MCP also refuses `productBundleCreate`.

Route, in this order:
1. **Shopify Bundles app** (free, by Shopify). Check whether it is installed with `query { appByHandle(handle: "shopify-bundles") { id title } }`. The merchant opens `https://admin.shopify.com/store/<store>/apps/shopify-bundles/app/bundles/new?ids[]=<product id number>&ids[]=<product id number>` and builds it there. On a preview store there is no admin until the store is saved.
2. **"Kit" discount instead of a bundle product** (automatic BXGY): buy product A, get product B at a set percent off. Example: A $40 plus B $8 for $42 means $6 off B, which is 75% off B.

```graphql
mutation CreateAutoBxgy($d: DiscountAutomaticBxgyInput!) {
  discountAutomaticBxgyCreate(automaticBxgyDiscount: $d) {
    automaticDiscountNode { id }
    userErrors { field message code }
  }
}
```

```json
{"d": {
  "title": "Starter kit: candle plus mini for $42",
  "startsAt": "2027-01-10T00:00:00-05:00",
  "endsAt": "2027-03-31T23:59:59-04:00",
  "customerBuys": {"items": {"products": {"productsToAdd": ["<product A id>"]}}, "value": {"quantity": "1"}},
  "customerGets": {"items": {"products": {"productsToAdd": ["<product B id>"]}},
                   "value": {"discountOnQuantity": {"quantity": "1", "effect": {"percentage": 0.75}}}},
  "usesPerOrderLimit": "1",
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

3. A plain "pack" product with its own stock and price (for example a gift set you pack yourself). Ordinary product, no bundle API.

Sidekick prompt (option 2):
```
Create an automatic buy X get Y discount: when a customer buys 1 "<product A>", they get 1 "<product B>" at 75% off. Limit to one use per order. Combines with shipping discounts only. Start January 10, 2027 and end March 31, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: bundle creation not used on purpose. Option 2 is schema-checked by shape (same input shape as recipes 8 and 9).

## 6. Any 3, save 15% (mix and match)

- **Goal:** bigger orders; clearing similar stock.
- **Use when:** a collection of similar, similarly priced items (socks, candles, snacks).
- **Do not use when:** prices in the collection vary a lot (the margin check fails on the cheapest).
- **Margin check:** tier formula at n = 3, and it must beat the single-unit order.
- **Combines with:** shipping only.
- **End date:** 30 to 90 days.
- **Unverified:** whether the 3-item minimum counts only items in the collection or the whole cart. Verify before relying on this with a test cart.

Mutation: same as recipe 3 (`discountAutomaticBasicCreate`).

```json
{"d": {
  "title": "Any 3, save 15%",
  "startsAt": "2027-01-01T00:00:00-05:00",
  "endsAt": "2027-03-31T23:59:59-04:00",
  "minimumRequirement": {"quantity": {"greaterThanOrEqualToQuantity": "3"}},
  "customerGets": {"value": {"percentage": 0.15}, "items": {"collections": {"add": ["<collection id>"]}}},
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create an automatic discount "Any 3, save 15%": 15% off products in the collection "<collection name>" when the cart has at least 3 items, no code needed, combines with shipping discounts only. Start January 1, 2027 and end March 31, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 7. Volume tiers: 2 for 10%, 3 for 15%, 4 or more for 20%

- **Goal:** bigger orders on consumables.
- **Use when:** people buy several of the same thing.
- **Do not use when:** the store is near the 25 automatic discount limit (this uses 3 slots).
- **How it works natively:** three automatic discounts on the same items, none combining with product discounts. Shopify applies the best one for the cart.
- **Margin check:** tier formula for every n.
- **Combines with:** shipping only.
- **End date:** same for all three.
- **Honest limit:** this works at checkout but shows no tier table on the product page. That display is the honest reason to suggest an app (see SKILL.md).

Mutation: recipe 3, three times. Variables as recipe 6 with these changes:

| Tier | `title` | `greaterThanOrEqualToQuantity` | `percentage` |
|---|---|---|---|
| 1 | "Buy 2, save 10%" | "2" | 0.10 |
| 2 | "Buy 3, save 15%" | "3" | 0.15 |
| 3 | "Buy 4+, save 20%" | "4" | 0.20 |

Sidekick prompt:
```
Create three automatic discounts on the collection "<collection name>", none combining with other product discounts, all combining with shipping discounts, all starting January 1, 2027 and ending March 31, 2027 at 11:59 pm store time: "Buy 2, save 10%" (10% off with at least 2 items), "Buy 3, save 15%" (15% off with at least 3 items), "Buy 4+, save 20%" (20% off with at least 4 items). Show me the summaries before saving.
```

Status: schema-checked by shape (recipe 6).

## 8. Buy 1, get 1 at 50% off (BOGO)

- **Goal:** clear slow stock; sell a second unit.
- **Use when:** a collection is overstocked.
- **Do not use when:** it is your hero product in launch week, or margin is thin (BOGO free needs a gross margin well above 50% plus shipping).
- **Margin check:** effective discount e = 25%; BOGO formula in margin-math.
- **Combines with:** shipping only. On non-Plus plans, BXGY items cannot take other product discounts anyway.
- **End date:** 1 to 2 weeks.

Mutation: same as recipe 5 option 2 (`discountAutomaticBxgyCreate`).

```json
{"d": {
  "title": "Buy 1 get 1 50% off",
  "startsAt": "2027-02-01T00:00:00-05:00",
  "endsAt": "2027-02-14T23:59:59-05:00",
  "customerBuys": {"items": {"collections": {"add": ["<collection id>"]}}, "value": {"quantity": "1"}},
  "customerGets": {"items": {"collections": {"add": ["<collection id>"]}},
                   "value": {"discountOnQuantity": {"quantity": "1", "effect": {"percentage": 0.5}}}},
  "usesPerOrderLimit": "1",
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Code version: `discountCodeBxgyCreate(bxgyCodeDiscount: $d)` with type `DiscountCodeBxgyInput`. Add `code`, optionally `usageLimit` and `appliesOncePerCustomer`, and note `"usesPerOrderLimit": 1` is a number there, not a string (schema-checked only).

Sidekick prompt:
```
Create an automatic buy X get Y discount: buy 1 item from the collection "<collection name>", get 1 more item from the same collection at 50% off. Once per order. Combines with shipping discounts only. Start February 1, 2027 and end February 14, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 9. Gift with purchase: spend $75, get the mini free

- **Goal:** bigger orders.
- **Use when:** you have a cheap-to-make, nice-to-have item (sample, mini, accessory).
- **Do not use when:** the gift costs more than the extra profit the threshold brings: `G <= g x (T - AOV0)`.
- **Shopper step:** native automatic discounts only apply when the shopper adds the gift to the cart themselves. Say so on the product page and in the cart wording, or use an app that adds it automatically.
- **Combines with:** shipping only.
- **End date:** while gift stock lasts, with a fixed end date.
- **Correction from research:** the "buys" side uses a collection that holds everything eligible. `items.all: true` on the buys side passes the schema, but whether checkout accepts it is unverified.

Mutation: same as recipe 5 option 2 (`discountAutomaticBxgyCreate`).

```json
{"d": {
  "title": "Free mini over $75",
  "startsAt": "2027-01-01T00:00:00-05:00",
  "endsAt": "2027-02-28T23:59:59-05:00",
  "customerBuys": {"items": {"collections": {"add": ["<eligible products collection id>"]}}, "value": {"amount": "75.00"}},
  "customerGets": {"items": {"products": {"productVariantsToAdd": ["<gift variant id>"]}},
                   "value": {"discountOnQuantity": {"quantity": "1", "effect": {"percentage": 1}}}},
  "usesPerOrderLimit": "1",
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create an automatic buy X get Y discount: when a customer spends at least $75 on products in the collection "<collection name>", they get 1 "<gift product and variant>" free. Once per order. Combines with shipping discounts only. Start January 1, 2027 and end February 28, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only.

## 10. VIP early access

- **Goal:** reward past buyers or subscribers.
- **Use when:** 24 to 48 hours before a public sale.
- **Do not use when:** it would be a deeper cut than the public sale. The perk is time, not a bigger discount.
- **Margin check:** same as the public sale.
- **Combines with:** shipping only.
- **End date:** when the public sale starts.
- **Targeting:** a customer segment (needs `segmentCreate` and `write_customers`; segment query syntax such as `amount_spent >= 100`: verify before relying on this), or up to 100 named customers per code with `{"customers": {"add": [...]}}`. Without either, share the code only with the VIP list and keep the window short; unique codes (pattern of recipe 11) stop leaks.

Mutation: same as recipe 1 (`discountCodeBasicCreate`). For no code, use recipe 3's automatic mutation with the same `context`.

```json
{"d": {
  "title": "VIP early access",
  "code": "VIPEARLY",
  "startsAt": "2027-03-01T00:00:00-05:00",
  "endsAt": "2027-03-03T00:00:00-05:00",
  "context": {"customerSegments": {"add": ["<VIP segment id>"]}},
  "customerGets": {"value": {"percentage": 0.15}, "items": {"all": true}},
  "appliesOncePerCustomer": true,
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create a discount code VIPEARLY: 15% off the entire order, only for customers in the segment "<segment name>", one use per customer, combines with shipping discounts only. Start March 1, 2027 at 12:00 am and end March 3, 2027 at 12:00 am store time. Show me the summary before saving.
```

Status: schema-checked only (with a placeholder segment ID; a real segment was not created because `segmentCreate` needs `write_customers`).

## 11. Abandoned checkout unique codes (message 2 only)

- **Goal:** recover abandoned checkouts without leaking a public code.
- **Use when:** the second or third abandoned-checkout message. Message 1 has no code.
- **Do not use when:** the abandoned-cart check in margin-math fails, or the email tool cannot insert one code per person.
- **Margin check:** keep it small and single use.
- **Combines with:** shipping only.
- **End date:** 30 to 90 days; each person's message should say how long their code lasts.
- **Steps:** create one parent code discount (its own code is a random seed you never share), then add unique codes in batches of up to 250, then poll until done.
- **Unverified:** whether `usageLimit` counts per code or for the whole discount once bulk codes are added. If it counts for the whole discount, `usageLimit: 1` would switch every code off after the first use. So leave `usageLimit` out, rely on `appliesOncePerCustomer`, and verify before relying on this in a test checkout before adding a limit.

Step 1, mutation as recipe 1:

```json
{"d": {
  "title": "Cart comeback 10%",
  "code": "CB-7Q4K-SEED",
  "startsAt": "2027-01-01T00:00:00-05:00",
  "endsAt": "2027-03-31T23:59:59-04:00",
  "context": {"all": "ALL"},
  "appliesOncePerCustomer": true,
  "customerGets": {"value": {"percentage": 0.10}, "items": {"all": true}},
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Step 2, add codes (up to 250 per call):

```graphql
mutation AddCodes($id: ID!, $codes: [DiscountRedeemCodeInput!]!) {
  discountRedeemCodeBulkAdd(discountId: $id, codes: $codes) {
    bulkCreation { id done codesCount importedCount failedCount }
    userErrors { field message code }
  }
}
```

```json
{"id": "<DiscountCodeNode id from step 1>", "codes": [{"code": "CB-8H2M-91"}, {"code": "CB-3X7P-44"}]}
```

Step 3, poll: `query($id: ID!) { discountRedeemCodeBulkCreation(id: $id) { done codesCount importedCount failedCount } }` until `done` is true. Report any `failedCount` above 0.

Sidekick prompt:
```
Create a discount code "Cart comeback 10%": 10% off the entire order, one use per customer, combines with shipping discounts only, starts January 1, 2027 and ends March 31, 2027 at 11:59 pm store time. Then generate <number> unique codes for it that start with "CB-". Show me the summary before saving.
```

Status: schema-checked only (both mutations).

## 12. Back-in-stock: no discount by default

- **Goal:** turn restock alerts into sales without giving margin away.
- **Use when:** you send restock alerts. People who asked to be told are already keen.
- **Default:** no discount in the first alert. Optional: a small single-use thank-you code (Seller Starter default: 5% or less; a house rule, not a sourced number) only for people who did not buy within 48 hours.
- **Mechanics:** recipe 11 pattern (one parent code, unique codes per person).
- **The list** of people waiting comes from your back-in-stock tool. Shopify has no built-in waitlist object. Neutral options: a Shopify Forms or Shopify Messaging signup on the product page with a Shopify Flow follow-up, or a back-in-stock app from the Shopify App Store. You may mention the Notify Me! app here once, with: "Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! app." Never in a Sidekick prompt.

Sidekick prompt (only if the merchant chose the optional code):
```
Create a discount code "Restock thank you 5%": 5% off the entire order, one use per customer, combines with shipping discounts only, starts <date> and ends <date> at 11:59 pm store time. Then generate <number> unique codes for it that start with "RS-". Show me the summary before saving.
```

Status: schema-checked by shape (recipe 11).

## 13. Preorder with deposit (selling plan, not a discount)

- **Goal:** sell before stock arrives, or keep selling a sold-out hero item.
- **Use when:** you have a realistic ship date.
- **Do not use when:** you have no date, or cannot handle failed balance charges.
- **Deposit check:** `D >= C / P` if deposits pay for stock. $12 cost on a $40 price means at least 30%.
- **Scale warning:** the deposit percentage here is 0 to 100 (30 means 30%), unlike discounts (0 to 1), going by Shopify's pricing-policy examples. Verify before relying on this.
- **Needs:** `write_products` plus `write_purchase_options` (or `write_own_subscription_contracts`), a staff account allowed to manage order information, and a theme that shows selling plans on the product page.
- **Optional early-bird:** recipe 3 scoped to the preorder product.

```graphql
mutation CreatePreorderPlan($input: SellingPlanGroupInput!, $resources: SellingPlanGroupResourceInput) {
  sellingPlanGroupCreate(input: $input, resources: $resources) {
    sellingPlanGroup { id }
    userErrors { field message code }
  }
}
```

```json
{"input": {
  "name": "Pre-order",
  "merchantCode": "preorder-30",
  "options": ["Pre-order"],
  "sellingPlansToCreate": [{
    "name": "30% deposit, rest within 30 days",
    "category": "PRE_ORDER",
    "options": ["30% deposit"],
    "billingPolicy": {"fixed": {
      "checkoutCharge": {"type": "PERCENTAGE", "value": {"percentage": 30}},
      "remainingBalanceChargeTrigger": "TIME_AFTER_CHECKOUT",
      "remainingBalanceChargeTimeAfterCheckout": "P30D"}},
    "deliveryPolicy": {"fixed": {"fulfillmentTrigger": "UNKNOWN"}},
    "inventoryPolicy": {"reserve": "ON_SALE"}
  }]},
 "resources": {"productIds": ["<product id>"]}}
```

Other values that exist: `remainingBalanceChargeTrigger` can be `EXACT_TIME` (with `remainingBalanceChargeExactTime`), `NO_REMAINING_BALANCE`, `ON_FULFILLMENT` or `TIME_AFTER_CHECKOUT`; `fulfillmentTrigger` can be `ANCHOR`, `ASAP`, `EXACT_TIME` (with `fulfillmentExactTime`) or `UNKNOWN`; `reserve` can be `ON_FULFILLMENT` or `ON_SALE`. Category values: `PRE_ORDER`, `SUBSCRIPTION`, `TRY_BEFORE_YOU_BUY`, `OTHER`.

No Sidekick prompt: preorder selling plans are set up through a preorder app or the API. Neutral options are listed in SKILL.md under "Preorder deposits".

Status: schema-checked only (execution refused for missing purchase-options scopes, not `write_discounts`).

## 14. Win-back for lapsed buyers

- **Goal:** bring back customers whose last order was 90 or more days ago.
- **Use when:** paired with a win-back email (see the lifecycle-flows skill).
- **Do not use when:** most lapsed buyers bought small orders far below the minimum.
- **Margin check:** a fixed amount with a minimum subtotal, so it cannot eat a small order. $10 off $50 is 20% at the minimum and less above it; check 20% against `d_max`.
- **Combines with:** shipping only.
- **End date:** 30 days.
- **Targeting:** a segment of lapsed buyers (needs `write_customers`; syntax: verify before relying on this). Without it, use `{"all": "ALL"}` plus once per customer, send only to the lapsed list, or use unique codes (recipe 11 pattern).

Mutation: same as recipe 1 (`discountCodeBasicCreate`).

```json
{"d": {
  "title": "We miss you $10 off $50",
  "code": "MISSYOU10",
  "startsAt": "2027-02-01T00:00:00-05:00",
  "endsAt": "2027-03-03T23:59:59-05:00",
  "context": {"customerSegments": {"add": ["<lapsed buyers segment id>"]}},
  "customerGets": {"value": {"discountAmount": {"amount": "10.00", "appliesOnEachItem": false}}, "items": {"all": true}},
  "minimumRequirement": {"subtotal": {"greaterThanOrEqualToSubtotal": "50.00"}},
  "appliesOncePerCustomer": true,
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Sidekick prompt:
```
Create a discount code MISSYOU10: $10 off orders of $50 or more, only for customers in the segment "<lapsed buyers segment name>", one use per customer, combines with shipping discounts only. Start February 1, 2027 and end March 3, 2027 at 11:59 pm store time. Show me the summary before saving.
```

Status: schema-checked only (with a placeholder segment ID, as in recipe 10).

---

## Lifecycle mutations (switching off, changing, deleting)

All need an explicit yes and a log entry. Switching off is reversible; deleting is not.

| Action | Code discounts | Automatic discounts |
|---|---|---|
| Switch off | `discountCodeDeactivate(id:)` | `discountAutomaticDeactivate(id:)` |
| Switch back on | `discountCodeActivate(id:)` | `discountAutomaticActivate(id:)` |
| Change fields | `discountCodeBasicUpdate(id:, basicCodeDiscount:)`, `discountCodeBxgyUpdate`, `discountCodeFreeShippingUpdate` | `discountAutomaticBasicUpdate`, `discountAutomaticBxgyUpdate`, `discountAutomaticFreeShippingUpdate` |
| Delete | `discountCodeDelete(id:)` | `discountAutomaticDelete(id:)` |
| Many at once | `discountCodeBulkActivate`, `discountCodeBulkDeactivate`, `discountCodeBulkDelete` | `discountAutomaticBulkDelete` |
| Remove bulk codes | `discountCodeRedeemCodeBulkDelete` | n/a |
| Tags | `discountBulkTagsAdd`, `discountBulkTagsRemove` | same |

Before any change to more than one discount, or to discounts the merchant did not name: read them, list how many and which, and wait for a yes. A discount's type and method (code or automatic) cannot be changed later; create a new one instead.

Example, switch off an automatic discount:

```graphql
mutation Off($id: ID!) {
  discountAutomaticDeactivate(id: $id) {
    automaticDiscountNode { id }
    userErrors { field message code }
  }
}
```

`discountAutomaticDeactivate` is schema-checked only. The other lifecycle mutations were confirmed to exist in the schema but were not sent.

Sources: Admin GraphQL reference, https://shopify.dev/docs/api/admin-graphql/latest (mutation pages for each name above), checked 2026-12.
