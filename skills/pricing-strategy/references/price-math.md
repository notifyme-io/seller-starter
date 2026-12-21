# Price math: cost stack, margin, break-even and price changes

These are Seller Starter's planning formulas. They are plain arithmetic about one product and one order, not Shopify rules and not benchmarks. **Every number in the worked examples is made up** to show the method. Always use the merchant's own numbers, and never fill in a fee rate, duty rate or carrier price from memory.

## The letters

| Letter | Meaning | Where the number comes from | Example used below (made up) |
|---|---|---|---|
| P | Selling price of one unit | The merchant, or the store (`price`) | $28.00 |
| H | Shipping the shopper pays at checkout for a one-unit order | The merchant's shipping rates (0 when shipping is free) | $0 |
| C | Landed cost of one sellable unit (section 1) | Supplier invoices, freight and customs bills | $7.19 |
| S | Shipping and packing the merchant pays per order (label, mailer, filler) | Carrier receipts, or the merchant's average | $6.00 |
| p | Payment fee as a share of what the shopper pays | The merchant's payout report or Settings > Payments | 2.9% (0.029), assumed |
| f | Fixed payment fee per order | Same | $0.30, assumed |
| t | Extra Shopify transaction fee when a third-party payment provider is used instead of Shopify Payments | The merchant's plan page or bill | 0 (example uses Shopify Payments) |
| x | Currency conversion fee on orders paid in another currency | Payout report | 0 (example sells in its own currency) |
| a | App or channel fees charged per order or as a share of sales | Each app's billing page or invoice | 0 |
| R | Returns and damage allowance per order: average money lost on refunds, return labels and items that cannot be resold | Past orders, or a cautious estimate the merchant agrees to | $0.50, assumed |
| M | Fixed monthly costs: Shopify plan, monthly apps, email tool, domain, other subscriptions | The merchant's bills | $120 a month |

If a number is unknown, do not invent it. Either wait for it, or agree a cautious default with the merchant and label it "assumed" everywhere it appears. If the payment fee is unknown, show the result with `p`, `f` and `t` at 0 and label it "upper bound before payment fees".

Fees are usually charged on what the shopper pays in total, which can include shipping and tax. Check one real payout to see what the fee was charged on, and adjust the formulas if it differs.

## 1. Landed cost per unit (C)

Landed cost is everything it took to get one sellable unit onto your shelf, not just the supplier price.

```
C = (supplier price for the batch + inbound freight + duties, import taxes you cannot reclaim and customs fees
     + supplier payment and bank fees + per-unit packaging + any inspection or prep cost)
    / units you can actually sell from that batch
```

Worked example (made up): 400 units at $5.00 = $2,000. Freight to you $360. Duties and customs fees $180. Bank and payment fees to the supplier $40. Branded box per unit $0.60 x 400 = $240. Total $2,820. You expect 8 units to arrive damaged, so 392 are sellable. **C = 2,820 / 392 = $7.19**, not $5.00.

- Made to order or print on demand: C is the price the supplier or print partner charges per unit, plus anything you pay per unit on top (branding inserts, packaging upgrades). If the supplier also ships the order, their shipping charge goes into S, not C.
- Handmade: C is materials per unit plus packaging. Say plainly whether the merchant's own time is in C. A price that only works because the maker's time is free is a hobby price; let the merchant decide that knowingly.
- Import taxes that the merchant can reclaim (for example VAT for a VAT-registered business in many countries) do not belong in C. Whether they can be reclaimed is a question for their accountant: verify before relying on this.
- Duty rates and import rules change and depend on the product's customs code and both countries. Never quote a duty rate from memory. Take it from the customs broker, the carrier's duty estimate, or the official tariff lookup of the importing country.

**What to put in Shopify's "Cost per item" field.** Shopify's help gives the price paid to the manufacturer as its example (excluding shipping and other costs), and uses the field for projected profit and margin on the product page and in profit reports. Seller Starter recommends entering the landed cost C, because the profit Shopify shows is then closer to the real one. Either way, write down which one was used in `seller-starter/pricing.md`, and keep it the same across products. A changed cost applies only to orders created after the change. (Source: https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item, checked 2026-12.)

## 2. Contribution per order (profit before fixed costs)

```
fees = (P + H) x (p + t + x + a) + f
CM   = P + H - fees - C - S - R
```

CM (contribution margin) is what one order leaves to pay the fixed monthly costs and then become profit.

Worked example: fees = 28 x 0.029 + 0.30 = $1.11. CM = 28 + 0 - 1.11 - 7.19 - 6.00 - 0.50 = **$13.20** per one-unit order. Contribution margin as a share of the price: 13.20 / 28 = **47%**.

For an order with several units, use the real basket: the sum of prices, the sum of landed costs, one S for the parcel (heavier parcels often cost more, so use the real rate), and one `f`.

## 3. Three "margins" that get mixed up

| Name | Formula | Example | What it tells you |
|---|---|---|---|
| Gross margin (what Shopify shows on the product page) | (P - C) / P | With C = 7.19: 74%. With only the supplier price 5.00 in the cost field: 82% | How much of the price is left after the product itself. Ignores shipping, fees and returns |
| Contribution margin | CM / P | 47% | What one order really leaves. Use this for discounts and ad budgets |
| Markup | (P - C) / C | (28 - 7.19) / 7.19 = 289% | Supplier and wholesale talk. Not a margin |

Converting: margin = markup / (1 + markup), and markup = margin / (1 - margin). A 100% markup is a 50% gross margin, not 100%. When a merchant says "I mark up 2x", ask whether that means price = 2 x cost (100% markup, 50% gross margin) and confirm before using it.

Shopify's product-page margin is ([price - cost] / price) x 100, and it is hidden when prices include tax and the product is taxable (same help page as above). Do not quote it as profit.

## 4. Price floor from a target

Two ways to set the lowest acceptable price. Use the one the merchant thinks in.

Target contribution in money (T per order):

```
P_floor = (C + S + R + f + T - H x (1 - p - t - x - a)) / (1 - p - t - x - a)
```

With H = 0 this is simply `(C + S + R + f + T) / (1 - p - t - x - a)`. Example with T = $12: (7.19 + 6 + 0.50 + 0.30 + 12) / 0.971 = **$26.77**.

Target contribution margin as a share of the price (m), with H = 0:

```
P_floor = (C + S + R + f) / (1 - p - t - x - a - m)
```

Example with m = 40%: 13.99 / (0.971 - 0.40) = **$24.50**.

How to pick T or m: the floor must leave room for (1) the fixed monthly costs at a realistic number of orders (section 5), (2) the biggest discount the merchant plans to run (`d_max` in the `offers-and-discounts` skill), and (3) what it costs to win a customer if they will pay for ads (section 6). There is no universal "right" margin; do not quote one.

## 5. Break-even orders per month

```
break-even orders per month = M / CM
```

Example: 120 / 13.20 = 9.1, so **10 orders a month** before the store makes any money at all. Show this early. If the merchant expects 3 orders in the first month, say plainly that the first months will run at a loss and by roughly how much (M - orders x CM).

## 6. Break-even cost per sale and ROAS

```
break-even CPA  = CM                     (the most one sale can cost in ads before that order loses money)
break-even ROAS = (P + H) / CM           (ad revenue per $1 of spend needed to break even on the first order)
```

Example: break-even CPA **$13.20**, break-even ROAS 28 / 13.20 = **2.12**. Spending $15 in ads to win a $28 order loses $1.80 on that order, before fixed costs. Repeat purchases can justify more, but only when the merchant has real repeat data; never assume it. The `paid-ads-builder` and `first-sales-launch` skills use these numbers for caps.

## 7. Who pays for shipping

The four common set-ups give the same contribution when they are priced to match:

| Set-up | How to keep the same CM | Example |
|---|---|---|
| Shopper pays the real rate (calculated) | P stays; H = real rate; S = real rate | $28 + carrier rate |
| Flat rate | H = average S across the orders you expect (check heavy and far parcels separately) | $28 + $6 flat |
| Free shipping, built into the price | Raise P by the shipping you stop charging: P_new = P_old + H_old | $23 + $5 shipping and $28 with free shipping both leave $13.20 |
| Free over a threshold | Orders below the line pay H; orders above it get free shipping. Threshold formula: `offers-and-discounts` (`T >= AOV0 + S / g`) | Free over $50 |

Points to say out loud:
- Built-in shipping is charged once per unit, but a multi-unit order ships in one parcel. Either the multi-unit order earns more (fine), or offer a threshold or bundle so multi-unit buyers are not overcharged against what you would show them separately.
- Fees apply to shipping the shopper pays, so H is not pure profit.
- A surprise shipping charge at checkout is one of the steps the `sales-funnel-doctor` skill checks for drop-off. Whatever the set-up, show shipping cost clearly on the product page or in an announcement before checkout.
- Shipping zones, rates and carrier set-up live in the `shipping-setup` skill.

## 8. Will a price change pay?

Price changes move both the profit per order and the number of orders. You cannot know the second in advance, so compute how many orders you can lose (or must gain) to stand still.

```
orders needed after the change / orders before = CM_old / CM_new
```

| New price (made-up product, CM at $28 = $13.20) | CM_new | Orders needed vs today | In words |
|---|---|---|---|
| $24 (cut) | $9.31 | 142% | Needs 42% more orders just to earn the same |
| $26 (cut) | $11.26 | 117% | Needs 17% more orders |
| $30 (raise) | $15.14 | 87% | Can lose up to 13% of orders and earn the same |
| $32 (raise) | $17.08 | 77% | Can lose up to 23% of orders and earn the same |

This is why cuts are expensive and why small raises on a product people already buy are often worth testing. It says nothing about how shoppers will actually react; only real sales after the change can tell, and only if there are enough orders to see a difference (see `weekly-growth-review`).

## 9. Bundles, packs and price ladders

A pack or bundle priced B, with parts whose current prices add up to sumP and landed costs add up to sumC:

```
CM_bundle = B + H - (B + H) x (p + t + x + a) - f - sumC - S - R
shown saving = sumP - B   (only true if every part is really sold alone at that price right now)
```

Example: 3 candles at $28 each (sumP $84), sold as a 3-pack at B = $72. CM = 72 - (72 x 0.029 + 0.30) - 3 x 7.19 - 6.00 - 0.50 = **$41.54**, against $13.20 for one candle. "Save $12 against buying 3 separately" is honest because the single price is real and current. The same pack also checks the multi-unit shipping point in section 7.

## 10. Rounding and price endings

After the math gives a floor, round **up** to the price ending the store uses (for example .00, .95 or .99). Rounding down below the floor is a decision to accept less than the target, and must be said.

## How to present the result

Two or three sentences with the merchant's numbers, then the table. Example:

"Each candle really costs you $7.19 once freight, duty, boxes and breakage are counted, not $5. At $28 with free shipping you keep about $13.20 per order after fees and returns, so 10 orders a month cover your $120 of fixed costs, and an ad can cost at most $13.20 per sale before that order loses money. Your floor for a $12 profit per order is $26.77, so $28 works; going down to $24 would need 42% more orders just to earn the same."

Sources: formulas are Seller Starter arithmetic (no external benchmark). The Shopify cost field behaviour is from https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item, checked 2026-12. Shipping threshold and `d_max` formulas are shared with the `offers-and-discounts` skill.
