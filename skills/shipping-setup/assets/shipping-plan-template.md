# Shipping plan: [Store name]

Saved by the `shipping-setup` skill at `seller-starter/shipping-plan.md`. A plan is not approval: nothing here is changed in the store until the merchant says yes to that exact change. No customer names, emails, phone numbers, addresses or order details in this file.

- Last updated: [date]
- Surface: [A / B / C / D / E]
- Shopify plan: [Basic / Grow / Advanced / Plus / unknown]
- Shipping system: [shipping profiles / shipping options by market / unknown]
- Store currency and weight unit: [e.g. USD, kg]
- Ships from: [location names]
- Sells to: [countries or markets]
- Fulfillment model: [self-fulfilled / Shopify Shipping labels / POD or dropshipping app: name / 3PL: name / mixed]

## 1. What is set up now (Step 1 read)

| Profile or market | Zone or option | Countries | Rate | Price | Condition | Transit time | Owner |
|---|---|---|---|---|---|---|---|
| | | | | | none / order amount / weight | | merchant / app: name |

Weights: [all set / n variants at 0 or missing: list]
Locations: [names; which ship, which offer local delivery or pickup]

## 2. Coverage check

| Country or market | Has a rate | Every cart total covered | Every weight covered | Gap |
|---|---|---|---|---|
| | yes / no | yes / no / n.a. | yes / no / n.a. | |

## 3. Numbers from the merchant (Step 2)

| Input | Value | Source |
|---|---|---|
| Average order value now (AOV0) | | merchant said [date] / orders report |
| Real shipping cost per order (S) | | label quotes / partner bill / merchant estimate |
| Gross margin (g) | | merchant said [date] |
| Packaging cost | | |
| Handling fee (if any) | | |
| Fulfillment time | [x business days] | |
| Transit time per zone | | carrier / partner published times |

## 4. Proposed rates

| Zone or market | Rate name | Price | Condition | Transit time | Change |
|---|---|---|---|---|---|
| | | | | | new / update from [old] / remove |

- Free shipping: [none / rate over $T / discount, handled by `offers-and-discounts`]
- Threshold math: T >= [AOV0] + [S] / [g] = [n], rounded to [T]
- Profiles or product rules: [General only / custom profile "[name]" for [n] products / rate limited to collection "[name]"]
- Weights to set: [none / list: product, variant, old -> new]
- Default package: [name, outside size, weight]
- Local delivery: [off / area, price, minimum order, location]
- Pickup in store: [off / location, ready time, instructions]
- Delivery dates: [off / manual / automated]

## 5. Dry run and approval

- Shown to merchant: [date]
- How it will be applied: [surface and recipe / Sidekick prompt / admin steps]
- Undo: [old values from section 1 and how to restore them]
- Assumptions the merchant agreed to: [list]
- Merchant's answer: "[exact words]" on [date]

## 6. Read-back and test checkout

| Check | Expected | Seen | Pass |
|---|---|---|---|
| Read-back matches plan | | | yes / no |
| Checkout, zone [name], cart under T | | | |
| Checkout, zone [name], cart at or over T | | | |
| Checkout, cart with a discount code near T | | | |
| Checkout, mixed cart (two profiles) | | | |
| Local delivery or pickup shown for nearby address | | | |

Storefront or policy wording updated after the test: [no / yes, where]

## 7. Review

- Review on: [date, usually 30 days after setup or after the first 30 orders]
- Shipping paid by shoppers vs label or partner cost: [to fill at review]
- Real AOV vs AOV0: [to fill at review]
- One proposed change, if any: [to fill at review]
