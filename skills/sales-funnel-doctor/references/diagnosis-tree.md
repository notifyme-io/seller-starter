# Funnel diagnosis tree

Walk the nodes top to bottom and stop at the first one whose signal fits. Each node gives the signal, how to check it, likely causes, the one fix to propose, who owns it and the number to watch.

Rules for every node:

- **Compare the store with itself** (last month, other devices, other sources, other landing pages). There are no industry benchmarks in this file on purpose. Words like "much lower" or "most" are judgment, not a platform figure.
- **Confirm before naming.** A cause is "confirmed" only when you saw it in the store, the data or the merchant's phone test. Otherwise call it "possible".
- **Thin data.** If the step you are judging has single-digit counts, say the numbers are too small to tell steps apart, and rely on the phone test (SKILL.md Step 5) and `store-audit` instead.
- **One fix.** Propose one fix per diagnosis. The owning skill asks for the yes.

Check ids (TR9, PY4 and so on) refer to the `store-audit` checklist (the store-audit skill's `references/checklist.md`).

ShopifyQL field and dimension names below come from https://shopify.dev/docs/api/shopifyql/latest/schemas/sessions_and_behavior/sessions (checked 2026-12-21). The bot dimension's value is lowercase `'human'`, as in the docs' own examples. They were not run against a live store with traffic: if a query errors, check the field on that page first.

Owners: the skill named in each node proposes the fix and asks for the yes. Anything that touches ad spend goes through `paid-ads-builder` with the merchant's caps (G3).

---

## Node 0. No traffic

**Signal:** only a handful of human sessions in 30 days, or the merchant says nobody visits.

**How to check:** the Step 1 query, sessions only. On a preview store (surface A) the answer is always zero.

**Likely causes:** the store is new, password protected (PY1), or nobody has been told about it yet.

**Fix:** hand off to `first-sales-launch` (first visitors, first offer, first channel). If the store is still password protected, that is the first thing to change, in the admin, by the merchant.

**Owner:** `first-sales-launch`; merchant for the password.

**Watch:** human sessions per week.

---

## Node 1. Traffic quality

Check this node before any later one. Poor traffic makes every later step look broken.

Merchants describe the pattern as many visits of about 10 seconds and zero purchases (https://www.reddit.com/r/ecommerce/comments/1y4mlu0/, checked 2026-12) and as paid traffic that looks like bots: "Stop paying meta to BURN your money and send bots" (https://www.reddit.com/r/ecommerce/comments/1p2km3l/, checked 2026-12). The common advice: "paid ads just amplify whatever is already happening" (https://www.reddit.com/r/ecommerce/comments/1xu9q6h/, checked 2026-12).

### 1a. Bot share

**Signal:** sessions drop a lot when you filter to human only, or one source's visits are almost all bots.

**How to check:**

```
FROM sessions
  SHOW sessions
  GROUP BY human_or_bot_session WITH TOTALS
  SINCE startOfDay(-30d) UNTIL endOfDay(-1d)
```

**Likely causes:** cheap traffic sources, link-click ad objectives, scrapers.

**Fix:** judge the funnel on human sessions only from now on; if one paid source sends most bot visits, recommend pausing or retargeting that source (the merchant does it, or `paid-ads-builder` with a yes under G3). If the numbers themselves look wrong (pixel firing twice, ad platform and Shopify far apart), check tracking first.

**Owner:** `paid-ads-builder` for the ad change; `tracking-and-analytics` if the tracking looks off.

**Watch:** human sessions per source.

### 1b. Very short visits

**Signal:** high `bounce_rate` and short `average_session_duration` for one source or landing page compared with the others.

**How to check:** the Step 1 query with `GROUP BY referrer_source` and then `GROUP BY landing_page_path`, showing `sessions, bounce_rate, average_session_duration, sessions_with_cart_additions`.

**Likely causes:** the ad or post promises something the landing page does not show; a slow first load on mobile (SP1, SP2); traffic from people who were never shoppers (giveaways, link swaps, accidental clicks).

**Fix:** match the landing page to the promise (send the ad to the exact product shown in it), or pause the source that sends only short visits.

**Owner:** `paid-ads-builder` for the ad or its landing page link; `store-speed-check` for speed (`store-audit` SP1, SP2 flag it).

**Watch:** out of every 100 visits from that source, how many add to cart.

### 1c. Visitors from countries the store does not ship to

**Signal:** a large share of sessions come from countries outside the store's shipping zones.

**How to check:** `GROUP BY session_country` on the Step 1 query, then compare with the shipping countries (surface A or C: `shop { shipsToCountries }`; B: ask the merchant or read Settings > Shipping and delivery; D: ask). On a store with Markets, the country list in Markets also matters.

**Likely causes:** ad targeting too wide, a post that went viral abroad, bots.

**Fix:** narrow ad targeting to shipping countries, or add shipping to a country that keeps sending real shoppers (SH1; the merchant decides on rates).

**Owner:** `paid-ads-builder` for targeting; `shipping-setup` for zones and rates (`store-audit` SH1 flags it); `international-selling` if the merchant wants to open that market properly (duties, currency, language).

**Watch:** sessions from shipping countries and their add-to-cart count.

### 1d. Source mix

**Signal:** one source sends most visits but few or no carts, while a smaller source does add to cart.

**How to check:** `GROUP BY referrer_source WITH TOTALS ORDER BY sessions DESC LIMIT 10`, showing `sessions, sessions_with_cart_additions, sessions_that_reached_checkout, sessions_that_completed_checkout`.

**Likely causes:** the big source is not reaching buyers; the small source (search, email, friends) is.

**Fix:** move effort (not necessarily money) to the source that adds to cart. Any budget change needs the merchant's yes and caps (G3).

**Owner:** merchant; `first-sales-launch` for channel choice; `paid-ads-builder` for any budget change.

**Watch:** carts per source.

### 1e. Landing pages

**Signal:** most visits land on the home page or a blog post, and few reach a product page.

**How to check:** `GROUP BY landing_page_path` (or `landing_page_type`), showing `sessions, sessions_with_cart_additions`.

**Likely causes:** ads and posts link to the home page; the home page does not lead to products (no featured products, unclear menu).

**Fix:** link ads and posts straight to the product they show; put real products on the home page (`store-redesign` for layout).

**Owner:** `paid-ads-builder` for ad links, the merchant for post links; `store-redesign` for the home page.

**Watch:** out of every 100 visits, how many add to cart.

---

## Node 2. Product page: visits that never add to cart

**Signal:** sessions are real (Node 1 passed) but `sessions_with_cart_additions` is low compared with the store's own last month, or with its best device or source.

**How to check:**
- Run `store-audit` product and trust checks on the most visited products: PD1 to PD12, IM1 to IM3, TR4, TR8, TR9, LG4, SP1, SP2.
- Break down by `session_device_type`: if mobile adds to cart far less than desktop, look at the mobile product page first.
- The phone test (SKILL.md Step 5), steps 2 and 3.
- Is the most visited product sold out? (See 2f.)

**Likely causes and fixes:**

| | Cause | Check | One fix | Owner |
|---|---|---|---|---|
| 2a | Shopper cannot tell what it is, or does not trust it | PD2, PD3, IM1, IM2, TR8 | A clear description from the merchant's facts; real photos | `product-page-optimizer`; `product-photos` for photos |
| 2b | Delivery time, shipping cost or returns not visible | TR9, LG1, LG4 | Show delivery time and returns near the price | `shipping-setup` (times and costs), `policies-and-compliance` (returns), `product-page-optimizer` (placing them on the page) |
| 2c | No proof that others bought it | TR4 | Collect real reviews once real orders exist; never invented reviews (G7) | `reviews-and-social-proof` |
| 2d | Slow or broken on mobile | SP1, SP2, AX1 | Remove unused apps or heavy sections | `store-speed-check` |
| 2e | Price looks wrong for what is shown | PD11, the merchant's own view | Check the price against costs and rivals first, then any first-order offer | `pricing-strategy`, then `offers-and-discounts` |
| 2f | Most visited product is sold out | PD9, PD10 | See 2f below | `inventory-and-preorders` |

### 2f. Sold out, still getting visits

**Signal:** a top landing product is sold out (tracked inventory and every variant not available for sale; untracked products are still buyable, see the store-audit queries file).

**Fix:** hand to `inventory-and-preorders`, which owns the options (restock, point traffic to a similar product, back-in-stock signups, preorders with a real ship date) and the disclosure rule. If you mention the Notify Me! app here, add: "Disclosure: Seller Starter is made by the Notify Me! team; the same team makes the Notify Me! app.", keep a neutral option next to it (Shopify Flow or another back-in-stock app), never put it in a Sidekick prompt, and drop it if the merchant says no.

**Owner:** `inventory-and-preorders`; `store-audit` PD9, PD10 flag it.

**Watch (Node 2):** out of every 100 product page visits (or all visits), how many add to cart; split by device if mobile was the gap.

---

## Node 3. Cart: carts that never reach checkout

**Signal:** `sessions_with_cart_additions` is healthy for this store but `sessions_that_reached_checkout` is much lower.

**How to check:**
- The phone test, steps 3 and 4: does the cart show a surprise (shipping estimate, a missing discount, an upsell pop-up blocking the button)?
- PY4: are express checkout buttons shown on the cart?
- CV1: can shoppers change quantity, see the total and find the checkout button on mobile?
- Is there a free-shipping threshold just above the typical cart?

**Likely causes:** shipping cost shown in the cart is a surprise; free-shipping threshold set too high for the catalog; the cart drawer hides the checkout button on mobile; a pop-up or upsell interrupts; a discount code field with no code to use sends shoppers off to search for one.

**One fix (pick by what you confirmed):**
- Shipping cost surprise: `shipping-setup` (rates and clearer shipping text).
- Free-shipping threshold set too high: `shipping-setup` for the rate, `offers-and-discounts` if it is run as an offer.
- Missing express buttons or broken cart: `store-audit` PY4, CV1.
- Pop-up or layout: `store-redesign`.

**Owner:** as above.

**Watch:** out of every 100 carts, how many reach checkout.

---

## Node 4. Checkout: checkouts that never complete

**Signal:** `sessions_that_reached_checkout` has a real count but `sessions_that_completed_checkout` is low or zero.

**How to check:**
- The phone test, steps 4 to 6 (stop before paying).
- Shipping zones cover the visitor countries (SH1, Node 1c).
- Taxes and duties: are prices shown with tax where shoppers expect it (SH2)?
- Payment methods: a provider is active (PY3) and wallets such as Shop Pay, Apple Pay or Google Pay show at checkout (PY4).
- Customer login: is an account required at checkout? On A or C read `shop { customerAccountsV2 { loginRequiredAtCheckout } }`; on B or D ask the merchant to check Settings > Customer accounts. Admin labels can move; search Settings if it does not match.
- Payment failures: ask the merchant whether Orders > Abandoned checkouts or the payments page shows failed or declined attempts.

**Likely causes and fixes:**

| | Cause | One fix | Owner |
|---|---|---|---|
| 4a | Shipping cost or delivery time is a surprise at checkout | Show both on the product page and in the shipping policy; review rates | `shipping-setup` (the merchant decides rates); `store-audit` TR9, LG4 flag it |
| 4b | Taxes or duties added late | Review tax and duty settings | merchant (G5: taxes stay with the merchant); `international-selling` for duties on cross-border orders; `store-audit` SH2 flags it |
| 4c | Shopper's country has no shipping rate | Add the zone or stop sending that traffic | `shipping-setup`; `paid-ads-builder` for targeting; Node 1c |
| 4d | Account sign-in required | Make accounts optional at checkout | merchant in Settings |
| 4e | No wallets, or only one payment method | Turn on the wallets the provider supports | merchant (G5: payments stay with the merchant) |
| 4f | Payments fail | Check the provider's status and any fraud filter | merchant with the payment provider |
| 4g | Shoppers leave and do not come back | Abandoned checkout email or message | `lifecycle-flows` |

Pick the one you confirmed; if several are confirmed, pick the one that blocks the most shoppers (a missing country rate or a required login before a wording fix). Abandoned checkout messages (4g) bring some shoppers back but do not fix the cause; propose them alongside, not instead.

**Watch:** out of every 100 visits that reach checkout, how many complete.

---

## Other ShopifyQL data that can help

All five schema names are linked from the sessions schema page (checked 2026-12-21). Their fields were not checked for this file and none was run on a live store: open the schema page before writing a query against it.

| Schema | Use it for |
|---|---|
| `sales` | Orders and revenue by product, to see which products sell at all |
| `searches` | What shoppers search for on the store, and searches with no results (missing products or wrong names) |
| `web_performance` | Page load metrics to pair with Node 1b and 2d |
| `payment_attempts` | Failed payments at checkout (Node 4f) |
| `shop_product_impressions` | Products that are seen but not clicked |

## Sources

- Funnel method from the Shopify Community: https://community.shopify.com/t/no-first-sale/709879 (checked 2026-12)
- Short visits, zero purchases: https://www.reddit.com/r/ecommerce/comments/1y4mlu0/ (checked 2026-12)
- "paid ads just amplify whatever is already happening": https://www.reddit.com/r/ecommerce/comments/1xu9q6h/ (checked 2026-12)
- Bot traffic from paid social: https://www.reddit.com/r/ecommerce/comments/1p2km3l/ (checked 2026-12)
- ShopifyQL sessions schema: https://shopify.dev/docs/api/shopifyql/latest/schemas/sessions_and_behavior/sessions (checked 2026-12-21)
- ShopifyQL `startOfDay` and `endOfDay` date ranges: https://shopify.dev/docs/api/shopifyql/latest/syntax/since-until-during (checked 2026-12-21)
