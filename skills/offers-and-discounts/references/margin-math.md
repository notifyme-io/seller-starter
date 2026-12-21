# Margin math: how big can the discount be?

These are Seller Starter's planning formulas. They are plain arithmetic about one order, not Shopify rules and not benchmarks. All example numbers below are made up to show the method; always use the merchant's own numbers.

## The numbers to ask for (once)

| Letter | Meaning | Example used below |
|---|---|---|
| P | Selling price of the product | $40 |
| C | What one unit costs you (product cost, also called COGS) | $12 |
| S | Shipping plus packing you pay per order, on average (your cost, not what the shopper pays) | $8 |
| p | Payment fee as a percent of the order | 2.9% (0.029) |
| f | Fixed payment fee per order | $0.30 |
| F | The smallest profit per order you will accept | $5 |
| g | Gross margin: (P - C) / P | (40 - 12) / 40 = 0.70 |
| AOV0 | Your current average order value. No orders yet: use the price of your main product and label it an assumption | $45 |

Payment fees depend on the plan, country and payment method. Take `p` and `f` from the merchant's own payment provider statement or payout report. The 2.9% plus $0.30 here is only an example.

If a number is unknown, do not invent it. Either wait for it, or agree a cautious default with the merchant and write that assumption into the offer summary. If the fee rate is unknown, also show d_max with `p` and `f` at 0 and label it "upper bound before payment fees".

**Who pays shipping.** d_max below is the cautious case: you pay all of S and the shopper pays nothing for shipping (as on a free-shipping order). If the shopper pays shipping on this order, use S minus what they pay instead, which gives a higher d_max. The free shipping threshold in section 3 assumes the opposite: orders below T pay their own shipping. Ask which is true for the store (onboarding Q4) and say which case you used.

## 1. The safe maximum percent off (d_max)

```
d_max = 1 - (C + S + f + F) / (P x (1 - p))
```

In words: after the discount and the payment fee, the order must still pay for the product, the shipping, the fixed fee and your minimum profit.

Worked example: C + S + f + F = 12 + 8 + 0.30 + 5 = 25.30. P x (1 - p) = 40 x 0.971 = 38.84. 25.30 / 38.84 = 0.651. So d_max = 1 - 0.651 = 0.349, about 34.9%. **Never go above 34%** on this product. A 15% offer passes easily.

Use the lowest-margin product the offer covers. If one product fails, leave it out of the offer (target a collection instead of the whole store).

## 2. Stacking: the total of everything that can combine

Shopify applies product discounts first, then order discounts, then shipping discounts. Two percentage order discounts are both worked out on the same subtotal, so they add up: 10% plus 20% is 30% off (Shopify discount combinations page, see [discount-limits.md](discount-limits.md)).

Worked example: WELCOME10 (order, 10%) can combine with a 20% automatic order discount, so a shopper gets 30% off. That is under the 34% above, but only just. Add a 15% product discount that applies first and the total becomes 1 - 0.85 x (1 - 0.30) = 40.5% off: over the limit. (This assumes order discounts are worked out on the subtotal after product discounts, which is our reading of "product, then order"; verify before relying on this in a test cart.)

Rule: add up every discount the new offer may combine with. The worst-case total must stay under d_max. This is why every recipe defaults to combining with shipping discounts only.

## 3. Free shipping threshold

```
T >= AOV0 + S / g
```

In words: each extra $1 a shopper adds to reach the threshold earns you about $g of gross profit. The extra spend must pay for the shipping you give away.

Worked example: AOV0 $45, S $7, g 0.60 (store-wide average margin). 7 / 0.60 = 11.67. T >= 45 + 11.67 = 56.67. **Round up to $60.**

Also cap the free rate (`maximumShippingPrice`) at your standard rate so express shipping is not free. Re-check T once you have real orders.

Two ways to give free shipping over T, and they behave differently:

- **A price-based shipping rate** (a free rate with a minimum order price in the shipping profile). Shopify compares the cart value **after discounts and before taxes** against the rate's price range, so a 15% code can drop a cart below T and onto the paid rate (Shopify, Troubleshooting shipping rates, https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting, checked 2026-12-21). Set T with that in mind, and make sure every cart value has a rate.
- **A free shipping discount** with a minimum purchase amount. Not verified: whether that minimum is checked before or after product and order discounts. If it is checked after, a shopper with a 15% code needs a bigger cart to reach T. Test it in a cart before you advertise the threshold, and write the result in the action log.

## 4. Buy one, get one at x% off (BOGO)

The effective discount across the two units is e = x / 2. Check:

```
2 x P x (1 - e) x (1 - p) - 2 x C - S - f >= F
```

Worked example, second unit 50% off (e = 25%): 2 x 40 x 0.75 x 0.971 = 58.26. Minus 24 (two units), 8 (shipping), 0.30 = **$25.96 profit**, above $5. Pass.

Buy one get one free (e = 50%): 2 x 40 x 0.50 x 0.971 = 38.84. Minus 32.30 = **$6.54**. It barely passes, and only because this product's margin is 70%. BOGO free needs a margin well above 50% plus shipping.

## 5. Volume tiers (n units at d_n off)

Check every tier:

```
n x P x (1 - d_n) x (1 - p) - n x C - S - f >= F
```

and each tier must earn more than a single unit at full price.

Worked example:
- Single unit, full price: 38.84 - 12 - 8.30 = **$18.54**.
- 2 units at 10%: 2 x 40 x 0.90 x 0.971 = 69.91, minus 24 and 8.30 = **$37.61**.
- 3 units at 15%: 3 x 40 x 0.85 x 0.971 = 99.04, minus 36 and 8.30 = **$54.74**.
- 4 units at 20%: 4 x 40 x 0.80 x 0.971 = 124.29, minus 48 and 8.30 = **$67.99**.

All pass and all beat the single unit.

## 6. Bundle price

For a bundle priced B, with components whose list prices add up to sumP and costs add up to sumC:

```
B x (1 - p) - sumC - S - f >= F
discount shown to the shopper = 1 - B / sumP
```

Worked example: a $40 candle (cost $12) plus an $8 mini (cost $2), sold together for B = $42. 42 x 0.971 = 40.78, minus 14 and 8.30 = **$18.48**. Pass. The shopper sees 1 - 42 / 48 = **12.5% off**.

## 7. Gift with purchase

```
G <= g x (T - AOV0)
```

G is what the gift costs you, T the spend threshold.

Worked example: threshold $75, AOV0 $45, g 0.60. 0.60 x (75 - 45) = **$18** is the most the gift may cost. A mini that costs $2 is fine.

## 8. Capped offers ("first 100 orders")

Worst-case cost = usage limit x AOV x discount.

Worked example: 100 uses x $50 x 20% = **$1,000** of discounts at most. Ask the merchant whether that budget is acceptable before proposing it.

## 9. Abandoned checkout code

Use a code only if what it costs on all recovered orders is less than the profit from the extra orders it brings:

```
d x (r0 + dr) x AOV <= dr x CM
```

- r0: share of abandoned checkouts that come back without a code.
- dr: extra share the code brings back.
- CM: profit on the order before the discount (contribution margin).

Worked example with assumed values: d 0.10, AOV $50, r0 0.05, dr 0.02, CM $20. Left side 0.10 x 0.07 x 50 = **0.35**. Right side 0.02 x 20 = **0.40**. 0.35 <= 0.40, so the code just pays.

New stores do not know r0 or dr, so the default is: no code in the first reminder, a small single-use code in the second.

## 10. Preorder deposit

If deposits pay for stock:

```
D >= C / P
```

Worked example: 12 / 40 = **30% deposit** at least. The rest is charged later and that charge can fail; plan for it.

## 11. Win-back with a fixed amount

A fixed amount off with a minimum order is a percentage that shrinks as the cart grows. $10 off a $50 minimum is 20% at the minimum, 10% at $100. Check the 20% (the worst case) against d_max: 20% is under 34%, so it passes for the example product.

## 12. First-order offers and ad costs

If the merchant pays for ads, the first order's profit after the discount, plus the profit expected from repeat orders, should cover what it costs to get that customer. Ask for the ad cost per purchase (see the first-sales-launch skill) before giving a big first-order discount.

## How to present the result

One or two sentences, plain numbers, then the offer:

"At $40 with a $12 cost, $8 shipping and your card fees, you can take up to 34% off one candle and still keep $5. Free shipping should start at $60, not lower. I suggest 15% off for launch week, shipping-only stacking."

Source: formulas from Seller Starter research R5 section 4.1 (2026-12-20). They are arithmetic, not platform facts. The combination order (product, order, shipping) and the "two order percentages on the same subtotal" rule come from Shopify's discount combinations page, checked 2026-12 (link in [discount-limits.md](discount-limits.md)).
