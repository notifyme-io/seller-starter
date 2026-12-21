---
name: offers-and-discounts
description: "Plan, check and create discounts and offers for a Shopify store without giving away the margin. Use when a merchant asks to create a discount, make a discount code, set up a free shipping offer, a BOGO (buy one get one), a bundle or starter kit, a launch sale, a welcome or first-order code, a gift with purchase, volume or tiered pricing, a VIP early access or win-back code, abandoned cart codes or a preorder deposit, or asks to audit or clean up the discounts they already have. Picks the offer by goal, works out the biggest safe discount from price, cost, shipping and fees, always sets an end date and narrow stacking rules, shows the exact discount summary and waits for an explicit yes, creates it with the connected Shopify tools or hands over a ready-to-paste Sidekick prompt, reads it back, logs it and plans when it comes down. Also keeps pricing honest: no fake compare-at prices, the EU lowest-price-in-30-days rule, and no fake countdowns or stock claims."
---

# Offers and discounts

This skill helps a merchant choose the right offer for a goal, check that it still makes money, and set it up so it ends on time and cannot stack into a loss. Shopify's own discount tools (Sidekick and the Discounts page in admin) already create discounts for free. What this skill adds is the judgment: which offer, how big, with which limits, for how long, and a record of all of it.

Plain words used here:
- **Discount code**: the shopper types a code at checkout (for example WELCOME10).
- **Automatic discount**: applies by itself when the cart qualifies. No code.
- **BXGY** ("buy X get Y"): buy some items, get other items cheaper or free. BOGO (buy one get one) is a BXGY.
- **Stacking** (Shopify calls it "combinations"): two or more discounts applying to the same order.
- **Margin**: what is left of the price after the cost of the product.
- **AOV** (average order value): total sales divided by number of orders.
- **Compare-at price**: the struck-through "was" price shown next to the real price.
- **Selling plan**: Shopify's way to sell with a different payment schedule (for example a preorder deposit). It is not a discount.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). How to connect and what each connection can do: [references/surfaces.md](references/surfaces.md). The rules that matter most here:

1. **Dry run first (G1).** Show the full offer summary (Step 4) before anything is created.
2. **Explicit yes for every discount (G2).** A separate "yes" for each discount created, changed, switched on, switched off or deleted, and for every price or compare-at change. "Looks good" on a plan is not a yes.
3. **End date always.** Every discount gets an end date. "Always on" offers get one too (a review date, usually 90 days out), and are renewed on purpose.
4. **Narrow stacking.** Every offer states what it may combine with. Default: shipping discounts only.
5. **Margin check before proposing.** Never propose a discount above the safe maximum from [references/margin-math.md](references/margin-math.md) without showing the loss in money and getting a yes to that loss.
6. **Honest pricing (G8).** No fake "was" prices, no fake countdowns, no false "only 2 left". See the honest pricing section below.
7. **Log everything (G4).** Append every proposal and every action to `seller-starter/action-log.md`, or a log block in chat if there is no file access.
8. **No money moves (G5).** Gift cards, store credit and refunds are out of scope. The Shopify tools block them.
9. **No secrets in chat.** Never ask for passwords, API keys or tokens. The merchant signs in through Shopify's own screens.
10. **Not legal advice (G11).** Say so whenever a pricing or claims rule shapes a decision.

**Stop command.** If the merchant says "stop everything": create nothing new, list every discount created or changed this session with its status and end date, and give the exact steps to switch each one off. Switch them off only after a yes.

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md) and tell the merchant in one sentence what you can do. For discounts specifically:

| Surface | Create discounts | Read existing discounts | What to do |
|---|---|---|---|
| A. Preview store (Shopify MCP) | Expected through `graphql_mutation`, but see the note below | Same note | Try once; if refused for scope, keep the plan and create it after the store is saved |
| B. Existing store, hosted connector | Discount codes through the connector's discount action; other types through the raw Admin API fallback, confirmed per change | Through the fallback, if it allows | Named action first; fallback for the rest; Sidekick if neither works |
| C. Existing store, AI Toolkit | Yes, `shopify store execute --allow-mutations` | Yes | Full recipes from the offer library |
| D. No Shopify tools | No | No | Sidekick prompt plus admin path |
| E. Sidekick | Yes, inside the merchant's admin | Yes | Ready-to-paste prompt |

**A. Preview store note (observed 2026-12-20).** On a throwaway preview test store, every discount mutation and every discount read was refused with "Access denied ... Required access: Apps must have `write_discounts` (or `read_discounts`) access scope", and nothing was changed. Products and collections could be created. So on a preview store: create the products and collections the offer needs, try the approved discount mutation once, and if the answer is an access-denied error for `write_discounts`, do not retry and do not look for a way around it. Log the offer as "planned, not created", keep its exact variables in the log, and tell the merchant it will be created after they save the store and connect through B, C or E. Shopify may add the scope later; if the mutation succeeds, continue with Step 6 as normal.

**B. Hosted connector details** (from Shopify's Claude connector page, checked 2026-12; other AI apps differ, so check the tool list):
- The named discount action creates discount codes for the whole store, some products or a collection, with a minimum purchase, a start date and who can use it. No end date is listed.
- If the named action cannot set an end date, set it straight after creation with the raw Admin API fallback (`discountCodeBasicUpdate` with `endsAt`), after a separate confirmation. If that is not possible either, do not create an open-ended code: hand the whole offer to Sidekick (E) instead, with the end date in the prompt.
- Automatic, BXGY and free shipping discounts are not named actions. Try the raw Admin API fallback with one confirmation per change and say "results vary on this route". If it fails, hand off to Sidekick.

**C. AI Toolkit.** The merchant runs the sign-in once, with only the scopes needed:

```
shopify store auth --store <store>.myshopify.com --scopes read_discounts,write_discounts,read_products
```

Add `read_customers,write_customers` only for customer segments, and `write_purchase_options` only for preorder selling plans. Then run each approved recipe from files:

```
shopify store execute --store <store>.myshopify.com --query-file offer.graphql --variable-file vars.json --allow-mutations --json
```

Read queries run without `--allow-mutations`. Check `shopify store execute --help` for the exact flags first.

**D and E. Sidekick hand-off.** Give the Sidekick prompt from the recipe in a code block, say "open Sidekick in your Shopify admin and paste this", say what they should see (a discount summary to approve), and ask them to tell you the result so you can log it. The admin path is Discounts, then Create discount, then the discount type. Never put a Notify Me! team product (the Notify Me! app or Discounty) in a Sidekick prompt.

## Step 1: pick the offer by goal

Ask what the offer is for if it is not clear. Then pick from [references/offer-library.md](references/offer-library.md):

| Goal | First choice | Also consider | Avoid |
|---|---|---|---|
| First order from new visitors | 1 Welcome code (signup only) | 2 Free shipping over a threshold | A sitewide banner code (it trains everyone to wait) |
| Bigger orders (AOV) | 2 Free shipping threshold | 6 Any 3 save 15%, 7 Volume tiers, 9 Gift with purchase, 5 Bundle | Deep percent-off on single items |
| Clear slow stock | 8 BOGO 50% on that collection | 6 Mix and match | Discounting the hero product |
| Launch | 3 Launch week sale, 4 Founding 100 | 10 VIP early access, 13 Preorder deposit | Sales with no end date |
| Win back lapsed buyers | 14 Win-back code | 11 Unique abandoned checkout codes | Public codes that leak to coupon sites |
| Reward VIPs | 10 VIP early access | Unique codes (pattern of 11) | A deeper cut than the public sale |
| Restock of a sold-out item | 12 No discount by default | Small unique thank-you code after 48 hours | Discounting the first restock alert |
| Sell before stock arrives | 13 Preorder deposit (selling plan) | Early-bird code scoped to that product | Charging in full with no ship date |

**Should there be a discount at all?** For a store with few or no sales, the usual starting set is a free shipping threshold plus a welcome code for email signups, and one time-boxed launch offer. Say so if the merchant asks for a permanent sitewide sale, and explain the cost with Step 2 numbers.

## Step 2: margin check before proposing

Ask once, in one message, and store the answers in `seller-starter/profile.md` if file access exists:
1. Price of the main product(s) on offer (P) and what each unit costs you (C).
2. Average shipping and packing cost you pay per order (S).
3. Your payment fee: percent (p) and fixed amount per order (f). Use the rates on your own payment provider statement; do not guess.
4. The smallest profit per order you are willing to accept (F).

Then compute the safe maximum percent off:

```
d_max = 1 - (C + S + f + F) / (P x (1 - p))
```

Round down to a whole percent. Use the lowest-margin product the offer covers. For BOGO, bundles, tiers, free shipping, gift with purchase and abandoned checkout codes, use the matching formula in [references/margin-math.md](references/margin-math.md). Also add up everything the new offer could combine with (Step 3); the combined total must stay under `d_max` too.

Show the result in plain words, for example: "At $40 with $12 cost, $8 shipping and your fees, the most you can take off one item and still keep $5 is 34%. I suggest 15%."

If a number is missing, do not invent it. Offer either to wait for it or to use a cautious default the merchant agrees to, and write that assumption into the summary.

## Step 3: end date, stacking and limits

Set these on every offer before showing it:

- **Start and end.** `startsAt` and `endsAt` in the store's time zone. Read it first: `query { shop { ianaTimezone timezoneOffset currencyCode plan { shopifyPlus } } }`. Discount times in admin use the store's time zone.
- **Combines with** (`combinesWith`): product, order and shipping discounts, each true or false. Default: `shippingDiscounts: true`, the rest false. Free shipping offers usually combine with product and order discounts.
- **Limits** (codes only): `appliesOncePerCustomer: true` for welcome, VIP and win-back codes; `usageLimit` for capped offers like "first 100 orders".
- **Scope**: a collection or specific products instead of the whole store whenever a low-margin item would break `d_max`.
- **Slots.** A store can have at most 25 active automatic discounts (apps count too). Before any automatic discount, count them (audit query below).
- **Duplicates.** Before any code, check the code is free: `query { codeDiscountNodeByCode(code: "WELCOME10") { id } }`.
- **On A** (preview store) both checks need the `read_discounts` scope, which the preview MCP refused on 2026-12-20. Skip them there, say so in the summary ("slots and duplicates: not checked, do this after the store is saved"), and run them first thing on B or C.

Platform limits and sources: [references/discount-limits.md](references/discount-limits.md).

## Step 4: show the exact summary and wait for a yes

Show this block, filled in, and nothing gets created until the merchant answers with a clear yes:

```
Offer: <recipe name>
Type: <discount code | automatic discount | BXGY | free shipping | selling plan>
Code: <CODE or "none, applies automatically">
What the shopper gets: <for example 15% off products in "Launch Collection">
Who can use it: <everyone | once per customer | first 100 orders | listed customers>
Minimum: <none | $60 subtotal | 3 items>
Combines with: <shipping discounts only | ...>
Starts: <date time, store time zone>   Ends: <date time, store time zone>
Margin check: d_max <x>%, this offer <y>%, worst-case stack <z>%, result <pass | loss of $n per order>
Assumptions: <any default the merchant agreed to>
Storefront wording: <announcement bar text, if any, honest per G8>
How it will be created: <surface and tool, or Sidekick prompt>
Undo: <switch off in Discounts, or the deactivate mutation>
Reply "yes, create it" to go ahead, or tell me what to change.
```

## Step 5: create it

Use the mutation and variables from [references/offer-library.md](references/offer-library.md), filled with real IDs from read queries (products, variants, collections). Never type IDs from memory.

- **A** (preview store): `graphql_mutation`, once. See the Step 0 note about scope refusals.
- **B**: named discount-code action, or the raw Admin API fallback with a confirmation for each change.
- **C**: `shopify store execute ... --allow-mutations`.
- **D/E**: the recipe's Sidekick prompt.

Rules:
- If `userErrors` is not empty, nothing was created. Read the message, fix the input, show the merchant what changed, and ask again only if the offer itself changed.
- If the call timed out or the result is unclear, do not send it again. Read first (Step 6) to see whether it was created.
- Create one offer at a time and read each back before the next.
- If you create a collection to scope an offer (`collectionCreate` with `products`), the result can show `productsCount` 0 for a moment. Read the collection again before you trust it; on the test store the read-back a few seconds later showed all 3 products.
- Bundles: never create a bundle product through the API (see recipe 5). Route to the Shopify Bundles app or use the discount alternative.

## Step 6: read it back

Confirm what Shopify actually stored, field by field, against the Step 4 summary.

Code discounts:

```graphql
query($code: String!) {
  codeDiscountNodeByCode(code: $code) {
    id
    codeDiscount {
      __typename
      ... on DiscountCodeBasic { title status startsAt endsAt summary usageLimit appliesOncePerCustomer combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
      ... on DiscountCodeBxgy { title status startsAt endsAt summary usageLimit usesPerOrderLimit combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
      ... on DiscountCodeFreeShipping { title status startsAt endsAt summary usageLimit combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
    }
  }
}
```

Automatic discounts: `discountNode(id: "<id from the create result>")` with the same fragments for `DiscountAutomaticBasic`, `DiscountAutomaticBxgy` and `DiscountAutomaticFreeShipping`.

If anything differs (dates, value, combinations), tell the merchant, propose the fix with the matching `...Update` mutation, and wait for a yes. On Sidekick or admin routes, ask the merchant to paste or screenshot the discount summary.

Then suggest one test: a test order or a cart check on the storefront, adding the qualifying items and confirming the discount shows. Automatic gift offers only apply when the shopper adds the gift to the cart themselves.

## Step 7: log it

Append to `seller-starter/action-log.md` (format in [references/guardrails.md](references/guardrails.md), G4):

```
## <date time> | offers-and-discounts | surface <A to E>
Proposed: <summary line from Step 4>
Margin check: d_max <x>%, offer <y>%, worst-case stack <z>%
Approved by merchant: "<their exact words>"
Executed: <mutation or prompt> -> <discount ID or "planned, not created: reason">
Before: <none or old values> | After: <status, dates, values as read back>
Result: <success, verified by read-back | failed: message>
Undo: <deactivate in Discounts, or discountCodeDeactivate / discountAutomaticDeactivate with the ID>
Remove on: <end date> | Review on: <date>
```

## Step 8: removal calendar

Every offer goes on a short calendar in the log and in chat:

| Offer | Ends | Review on | After it ends |
|---|---|---|---|
| Launch week 15% | 2027-01-17 23:59 | 2027-01-18 | Remove the announcement bar text; check status EXPIRED |
| Free shipping over $60 | 2027-03-31 | 2027-03-24 | Re-check the threshold against real AOV, then renew or let it end |

On or after each date (or the next time the merchant opens a session):
- Read the discount and confirm it shows `EXPIRED`. If it is still `ACTIVE` because no end date was set, propose switching it off.
- Remove storefront wording that mentions the offer (announcement bar, banners). Offer text must never outlive the offer.
- For "always on" offers, re-run Step 2 with real numbers before renewing.
- Switching off (`discountCodeDeactivate`, `discountAutomaticDeactivate`) can be undone. Deleting cannot, and deleting then recreating a once-per-customer code lets past users use it again. Prefer switching off; delete only on an explicit yes.

## Discount audit mode

Use when the merchant asks "check my discounts", before any new automatic discount, and as part of a store audit. Needs `read_discounts` (surfaces B with fallback, C, or Sidekick).

```graphql
query($after: String) {
  discountNodes(first: 50, after: $after, query: "status:active,scheduled") {
    pageInfo { hasNextPage endCursor }
    nodes {
      id
      discount {
        __typename
        ... on DiscountCodeBasic { title status startsAt endsAt asyncUsageCount usageLimit appliesOncePerCustomer summary tags discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } codesCount { count } }
        ... on DiscountCodeBxgy { title status startsAt endsAt asyncUsageCount usageLimit usesPerOrderLimit appliesOncePerCustomer summary discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
        ... on DiscountCodeFreeShipping { title status startsAt endsAt asyncUsageCount usageLimit appliesOncePerCustomer summary discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
        ... on DiscountCodeApp { title status startsAt endsAt asyncUsageCount usageLimit appliesOncePerCustomer discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
        ... on DiscountAutomaticBasic { title status startsAt endsAt asyncUsageCount summary discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
        ... on DiscountAutomaticBxgy { title status startsAt endsAt asyncUsageCount summary discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
        ... on DiscountAutomaticFreeShipping { title status startsAt endsAt asyncUsageCount summary discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
        ... on DiscountAutomaticApp { title status startsAt endsAt asyncUsageCount discountClasses combinesWith { productDiscounts orderDiscounts shippingDiscounts } }
      }
    }
  }
}
```

Page through with `endCursor` until `hasNextPage` is false. Count automatic slots with `discountNodesCount(query: "method:automatic status:active,scheduled") { count precision }`. Other useful filters: `type:bxgy`, `type:free_shipping`, `tag:seller-starter`.

Flag, in this order:
1. **Stacking leaks.** Discounts that can combine into more than `d_max`. Example: WELCOME10 plus a 20% automatic order discount gives 30% off the same subtotal.
2. **No end date** (`endsAt` is null), oldest first.
3. **Public codes with no limit** (no `usageLimit` and no `appliesOncePerCustomer`).
4. **Automatic slots** used out of 25, including app discounts (`DiscountAutomaticApp`).
5. **BXGY overlap on non-Plus stores**: items in a BXGY cannot take other product discounts, so overlapping product discounts may not apply.
6. **Storefront wording** that mentions offers that are expired or not found.

Report the top 3 in plain words first, then the full table (title, type, status, ends, combines with, uses, flag). Fix one at a time, each with its own yes and log entry.

## Honest pricing rules (G8)

Not legal advice. These follow the rules in [references/guardrails.md](references/guardrails.md), checked 2026-12. The base price itself, and whether a product should show a compare-at price at all, belong to `pricing-strategy`; this skill only checks that a discount or sale shown against that price is honest.

- **No fake "was" prices.** Only set a compare-at price that the product really sold at, openly, for a real recent period (US: 16 CFR 233.1, https://www.law.cornell.edu/cfr/text/16/233.1). California has a stricter rule about the previous 3 months: verify before relying on this.
- **EU (and any store selling into the EU):** a price reduction must show the lowest price of the previous 30 days (Directive 98/6/EC Art. 6a, in German law as § 11 PAngV, https://www.gesetze-im-internet.de/pangv_2022/__11.html). Shopify keeps no 30-day price history we can read, so start a price log (`seller-starter/price-log.md` or the action log) on day one. With no 30-day log, do not show a "was" price at all: use a discount instead, and say "15% off this week" without a struck-through price.
- **UK:** no countdown timers that reset, no deadlines that are not real, no false "only 2 left" or "selling fast" (DMCC Act 2024 Schedule 20, paras 7 and 20, https://www.legislation.gov.uk/ukpga/2024/13/schedule/20). Apply the same rule everywhere.
- **Countdowns** only for an offer with a real `endsAt`, showing that exact time. When the offer ends, the timer and the offer end together.
- **"First 100 orders"** only with a real `usageLimit` of 100.
- If the merchant asks for a fake "was" price, an evergreen timer or invented scarcity, say no, explain the rule in one line, and offer the honest version.

## Preorder deposits (recipe 13)

A deposit preorder is a selling plan, not a discount: the shopper pays part now and the rest later. Rules:
- Deposit at least the unit cost share (`D >= C / P`, for example 30% for a $40 item costing $12) if deposits pay for stock.
- State the expected ship date on the product page and in the summary. Never charge in full without a date.
- Creating a selling plan needs `write_products` plus `write_purchase_options`, a staff account allowed to manage order information, and a theme that shows selling plans. Plans may belong to the app that created them, which can limit later edits: verify before relying on this.
- The remaining balance is charged later and can fail; tell the merchant how they will see and handle failed charges.

Neutral options: a preorder app from the Shopify App Store, or recipe 13 with the AI Toolkit. If the merchant also wants back-in-stock alerts or a waitlist, you may mention the Notify Me! app once, with this line: "Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! app." Always give a neutral alternative next to it (Shopify Flow with Shopify Messaging, or another back-in-stock or preorder app). Never in a Sidekick prompt. If they say no, do not raise it again.

## When to suggest an app

Native first. Shopify's discount types cover recipes 1 to 4 and 6 to 14 at no cost, and the free Shopify Bundles app covers fixed bundles. An app is worth suggesting only when the merchant needs something native discounts cannot show or do:
- A tier table or "buy more, save more" widget on the product page (recipe 7 works at checkout but shows nothing on the product page).
- A gift added to the cart automatically.
- Custom discount logic. Custom apps with Shopify Functions run only on Shopify Plus; public apps work on all plans.

Name at least two options and say what each costs, from their App Store pages. If you mention Discounty, give the native path first and add: "Disclosure: Seller Starter is made by the Notify Me! team, which also makes Discounty." Never put it in a Sidekick prompt.

## Hand-offs

- Base prices, compare-at decisions and price changes: `pricing-strategy`.
- Points, VIP tiers and referral rewards (recipe 10 and the "Reward VIPs" row are one-off codes; a standing program belongs there): `loyalty-and-referrals`.
- Announcing an offer to the email list (launch sale, VIP early access, win-back send): `email-campaigns`. Codes inside automated flows (welcome, abandoned checkout): `lifecycle-flows`.
- Creator codes and commission: `creator-collabs`. Restocks and preorders: `inventory-and-preorders`.

## References

- [references/offer-library.md](references/offer-library.md): the 14 recipes with mutations, variables, Sidekick prompts and verification status.
- [references/margin-math.md](references/margin-math.md): every formula with worked examples.
- [references/discount-limits.md](references/discount-limits.md): platform limits, scopes and sources.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules.
