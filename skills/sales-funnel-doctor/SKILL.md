---
name: sales-funnel-doctor
description: "Find where a Shopify store loses shoppers between visit, add to cart, checkout and purchase, then pick ONE next fix and the number to watch. Use when a merchant says \"I get visitors but no sales\", \"people add to cart but don't buy\", \"where do I lose customers\", \"why no sales\", \"checkout abandonment\", \"conversion is low\", \"lots of traffic, zero orders\" or \"my ads get clicks but no purchases\". Reads 30 days of human sessions (ShopifyQL, Sidekick or four numbers the merchant pastes), screens out bots and poor traffic, compares the store with itself by source, device, country and landing page, runs a phone checkout test and names the leaking step. Hands the fix to the skill that owns it: product-page-optimizer, product-photos, reviews-and-social-proof, store-speed-check, shipping-setup, pricing-strategy, policies-and-compliance, inventory-and-preorders, offers-and-discounts, lifecycle-flows, tracking-and-analytics, paid-ads-builder or first-sales-launch. No industry benchmarks and no promised lift."
---

# Sales Funnel Doctor

Answers "people visit, so why don't they buy?" with the store's own numbers. It follows each visit through four steps (visit, add to cart, reach checkout, complete checkout), finds the step where shoppers drop out, checks whether the traffic itself is the problem, and ends with **one** next fix, who does it, which number to watch and when to look again.

The method is the one experienced sellers give on the Shopify Community: look at sessions, add-to-cart, reached checkout and completed, and find the step that breaks (https://community.shopify.com/t/no-first-sale/709879, checked 2026-12). Shopify's own Analytics already shows these steps for free; this skill reads them for the merchant, screens out bad traffic and turns the drop into a single action.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **This skill only reads.** Every fix goes through the skill that owns it, with that skill's yes rules (G1, G2). Say what you are about to read.
- **No benchmarks and no promises.** Never say "a normal conversion rate is X" or "this will lift sales by Y". Compare the store with itself: this month against last month, mobile against desktop, one source against another. Thresholds in this skill are "judgment, not a platform figure".
- **Small numbers are small.** When a step has single-digit counts, say the data is too thin to tell steps apart and lean on the phone test and the audit instead (judgment, not a platform figure).
- **Counts, not people.** Report session counts and rates only. Keep customer names, emails and addresses out of chat, logs and files (G10).
- **No ad changes here.** Pausing or moving ad spend needs the merchant's yes and caps (G3); this skill only recommends it and `paid-ads-builder` carries it out. "Stop everything" still works (G3).
- **Log** the diagnosis and the chosen fix in `seller-starter/action-log.md` (G4).
- The Notify Me! app (made by the same team as Seller Starter): only in the sold-out-with-traffic case in the diagnosis tree, with the disclosure line and a neutral alternative. Never in a Sidekick prompt.

## Step 0: Detect the surface and the data

Use [references/surfaces.md](references/surfaces.md), then tell the merchant in one sentence how you will get the numbers.

| Surface | How to get the funnel numbers |
|---|---|
| A. Preview store (Shopify MCP) | A new store has no visitors yet, so there is no funnel to read. Run `store-audit` for launch blockers and `first-sales-launch` for first traffic. Stop here. |
| B. Existing store, hosted connector | Ask the connector's analytics tool, one plain question at a time (it is read-only and struggles with several filters in one question). If an answer looks off, ask the merchant to confirm it in Analytics. |
| C. Existing store, Shopify AI Toolkit | `shopify store execute` with the Admin API `shopifyqlQuery` field. Needs the `read_reports` scope plus Level 2 protected customer data access (name, address, phone and email fields), per the `shopifyqlQuery` reference (shopify.dev, checked 2026-12-21). Request only what it needs. |
| D. No Shopify tools | The merchant pastes the ShopifyQL below into the ShopifyQL editor in Analytics, or reads four numbers off the Analytics dashboard, and shares them. |
| E. Sidekick | Sidekick can run reports. Give the Sidekick prompt below. Use it alongside B, C or D whenever it is easier for the merchant. |

Load `seller-starter/profile.md` if it exists (what they sell, where they ship, where traffic comes from, ad spend). If missing, ask at most 3 questions: where most visitors come from (ads, social, search, friends), which countries you sell to, and whether you are paying for ads right now.

**No traffic, no funnel.** If the store has had only a handful of human sessions in 30 days, say so kindly and hand off to `first-sales-launch`. A funnel with no visitors cannot point at a leak.

## Step 1: Get 30 days of human-session numbers

Four numbers, human sessions only, last 30 days:

1. Sessions (visits)
2. Sessions with cart additions
3. Sessions that reached checkout
4. Sessions that completed checkout

Ready-to-paste ShopifyQL for the ShopifyQL editor (D) or `shopifyqlQuery` (C). Field names and the lowercase `'human'` value match the examples on Shopify's sessions schema page (https://shopify.dev/docs/api/shopifyql/latest/schemas/sessions_and_behavior/sessions, checked 2026-12-21). `startOfDay(-30d) UNTIL endOfDay(-1d)` snaps to whole days and leaves out today's partial data (https://shopify.dev/docs/api/shopifyql/latest/syntax/since-until-during, checked 2026-12-21).

```
FROM sessions
  SHOW sessions, online_store_visitors, sessions_with_cart_additions,
    sessions_that_reached_checkout, sessions_that_completed_checkout,
    conversion_rate, bounce_rate, average_session_duration
  WHERE human_or_bot_session = 'human' AND session_browser_activity = 'detected'
  SINCE startOfDay(-30d) UNTIL endOfDay(-1d)
```

- Run it again with `SINCE startOfDay(-60d) UNTIL endOfDay(-31d)` for the 30 days before, so the store can be compared with itself. Do not combine `DURING` with `SINCE`.
- Breakdowns (one at a time): add `GROUP BY <dimension> WITH TOTALS ORDER BY sessions DESC LIMIT 10` with `referrer_source` (the referrer type, such as organic or email; `referrer_name` and `referrer_domain` are finer), `landing_page_path`, `session_country` or `session_device_type`. All of these are on the schema page above.
- `session_browser_activity` (detected or not_detected) is separate from the bot label. Per the same docs page: API versions before 2027-04 add `= 'detected'` automatically, 2027-04 and later return both values, a `WHERE` filter on it replaces the automatic one, and dates before 2026-09-21 only return detected. That is why both queries keep `AND session_browser_activity = 'detected'`: this month and last month stay comparable.
- Sessions can reach checkout without a cart addition (buy-now and express checkout buttons), so the steps are not always strictly nested. Say so if reached checkout is higher than cart additions.

Sidekick prompt (E):

```
Show my online store sessions for the last 30 days, human visitors only, with: sessions, sessions with cart additions, sessions that reached checkout, sessions that completed checkout. Then show the same numbers broken down by device type and by traffic source, top 10 rows each.
```

Connector questions (B), one per message: "How many online store sessions did I have in the last 30 days, human only?", then the same for cart additions, reached checkout and completed checkout, then by device, then by source.

If none of this works, ask the merchant for the four numbers from the Analytics dashboard (the conversion breakdown; labels can move, search Analytics if it does not match).

## Step 2: Show the funnel in plain words

Write each step as "out of every 100 visits": for example "out of every 100 visits, 4 added something to the cart, 2 reached checkout and 0 bought". Then each step's own pass rate (cart to checkout, checkout to purchase). Round to whole numbers and show the raw counts next to them.

- Compare only with the store itself: the month before, and the breakdowns (device, source, country, landing page).
- A step that is zero while the step before it has a real count is a hard break, not a "low rate". Say that first.
- Say plainly what the numbers cannot tell: with single-digit counts, one more order changes the picture.

## Step 3: Screen the traffic first

Bad traffic makes every later step look broken. Before blaming the store, check the traffic nodes in [references/diagnosis-tree.md](references/diagnosis-tree.md): bot share, very short visits, countries the store does not ship to, one source sending many visits and no carts, landing pages that are not product pages.

Merchants keep reporting this pattern: many visits of about 10 seconds and zero purchases (https://www.reddit.com/r/ecommerce/comments/1y4mlu0/, checked 2026-12), or paid traffic that looks like bots (https://www.reddit.com/r/ecommerce/comments/1p2km3l/, checked 2026-12). And "paid ads just amplify whatever is already happening" (https://www.reddit.com/r/ecommerce/comments/1xu9q6h/, checked 2026-12): fix the leak before buying more traffic.

## Step 4: Find the leaking step

Walk the tree in [references/diagnosis-tree.md](references/diagnosis-tree.md) top to bottom and stop at the first node whose signal fits:

1. No traffic: hand off to `first-sales-launch`.
2. Traffic quality.
3. Product page (visits that never add to cart).
4. Cart (carts that never reach checkout).
5. Checkout (checkouts that never complete).

For each candidate cause, check it in the store before naming it (store-audit checks, shipping countries, express checkout buttons, the customer login setting). Mark each cause as **confirmed** (you saw it) or **possible** (fits the numbers, not seen).

## Step 5: The merchant's phone test

Ask the merchant to do this on their own phone, on mobile data if they can, and tell you what happened at each step. It finds hard breaks no report shows.

1. Open the store from a search result or a social link, not a bookmark.
2. Open a product page. Can you see the price, photos, delivery time and returns in a few seconds?
3. Add to cart. Does the cart show the right item and price?
4. Go to checkout. Is any sign-in demanded? Are express payment buttons shown?
5. Enter an address in a country you sell to. Are shipping costs and taxes what a shopper expects?
6. Stop at the payment step. **Do not pay.** If you want to test a full order, use Shopify's test mode or a real order you refund yourself in the admin (refunds stay with the merchant, G5).

Anything that surprised them is a likely cause. Write it down with the step it happened on.

## Step 6: One next fix

Pick **one** fix: the leaking step's most likely confirmed cause, or the cheapest check if nothing is confirmed. Write it as:

```
Next fix: <what to change, in one sentence>
Why: <the signal, with the counts>
Who: <merchant in the admin | agent through <skill> after a yes | Sidekick prompt>
Watch: <one number, for example "out of every 100 mobile visits, how many reach checkout">
Re-check: <date>, using the same query and the same length of time
```

- Re-check after the same length of time as the baseline (30 days), or longer if traffic is low (judgment, not a platform figure). Change one thing at a time so the number means something.
- Hand the fix to the skill that owns it (the owner on the matching node in the diagnosis tree, summarised in Step 8) and let that skill ask for the yes.
- Log the diagnosis and the fix (G4). The numbers below are a made-up example:

```
## 2026-12-20 16:10 | sales-funnel-doctor | surface B
Diagnosis: 30 days, human sessions 412 / cart 9 / reached checkout 7 / completed 0
Proposed: next fix "show delivery time and returns on product pages", owner store-audit (TR9, LG4)
Approved by merchant: "yes, do that one"
Watch: completed checkouts out of reached checkout | Re-check: 2027-01-19
```

## Step 7: Re-check

On the re-check date, run the same query for the same length of time and put the two funnels side by side. Say what moved, what did not and whether the counts are big enough to mean anything. Then either pick the next fix (back to Step 4) or hand off to `weekly-growth-review` for a regular check.

## Step 8: Hand off

- No or very little traffic: `first-sales-launch`.
- Numbers look wrong, heavy bot traffic, or ad platforms and Shopify disagree: `tracking-and-analytics`.
- Pause a traffic source, move budget, or fix an ad that lands on the wrong page: `paid-ads-builder` (with the merchant's yes and caps).
- Visits from countries the store does not ship to: `shipping-setup` (zones) or `international-selling` (open the market, duties).
- Product page unclear, thin or wrong on mobile: `product-page-optimizer`; weak photos: `product-photos`; no reviews or proof: `reviews-and-social-proof`.
- Slow pages: `store-speed-check`.
- Shipping cost or delivery time surprises shoppers: `shipping-setup`; missing or vague returns: `policies-and-compliance`.
- Price out of line with rivals or margin: `pricing-strategy`; free-shipping threshold or first-order offer: `offers-and-discounts`.
- Best sellers sold out while still getting visits: `inventory-and-preorders`.
- Abandoned cart and checkout messages: `lifecycle-flows`. A one-off send to subscribers who signed up but never bought: `email-campaigns`.
- The funnel works but first-time buyers rarely come back: `loyalty-and-referrals`.
- Trust, payments and launch blockers: `store-audit`; layout and look: `store-redesign`.
- Regular check after the fix: `weekly-growth-review`.

If a skill is missing from this install, follow the router: say so, do the safe part here, and point to the Seller Starter install instructions.

## References

- [references/diagnosis-tree.md](references/diagnosis-tree.md): every node with its signal, how to check it, likely causes, the one fix, the owner and the number to watch.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.
- ShopifyQL sessions schema: https://shopify.dev/docs/api/shopifyql/latest/schemas/sessions_and_behavior/sessions

Sources checked 2026-12. ShopifyQL syntax, field names and the `'human'` value were read from Shopify's docs on 2026-12-21 but not run against a live store with traffic: if a query errors, check the field on the schema page before changing anything else.
