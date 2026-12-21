# Reward math: what a loyalty or referral program really costs

These are Seller Starter's planning formulas. They are plain arithmetic about orders, not Shopify rules and not benchmarks. All example numbers are made up to show the method; always use the merchant's own numbers. If a number is missing, wait for it or agree a cautious default with the merchant and write that assumption into the program spec.

## The numbers to ask for (once)

Same letters as `offers-and-discounts` (its margin math), so the two skills agree.

| Letter | Meaning | Example used below |
|---|---|---|
| AOV | Average order value (no orders yet: price of the main product, labelled an assumption) | $50 |
| g | Gross margin: (price - product cost) / price, store average | 0.60 |
| S | Shipping plus packing you pay per order | $8 |
| p | Payment fee percent | 2.9% (0.029) |
| f | Fixed payment fee per order | $0.30 |
| F | Smallest profit per order you will accept | $5 |
| A | Monthly app fee (0 on a free plan) | $15 |
| M | Monthly revenue from orders that earn rewards | $3,000 (60 orders x $50) |

Payment fees: take `p` and `f` from the merchant's own payout statement. The example rate is only an example.

**Profit on one order before rewards (contribution, CM):**

```
CM(order) = order x (1 - p) - order x (1 - g) - S - f
```

Example: 50 x 0.971 - 50 x 0.40 - 8 - 0.30 = 48.55 - 20 - 8.30 = **$20.25**.

With a discount D on the order (revenue drops, product cost does not): `CM = (order - D) x (1 - p) - order x (1 - g) - S - f`.

## 1. Reward rate

```
r = e x V / R
```

- e: points earned per $1 spent
- R: points needed for a reward
- V: what that reward is worth to the shopper in money

Example: 1 point per $1, 100 points = $5 off. r = 1 x 5 / 100 = **5%**. Every $100 spent hands back $5.

Plan as if every point is redeemed. Some points are never used, but a plan that only works because customers forget their points is a weak plan.

Earn on the product subtotal after discounts, not on shipping, tax or gift card purchases, so rewards are not paid on money that is not margin.

## 2. Per-order cap (the minimum order rule)

The safe maximum discount on one order, from `offers-and-discounts`:

```
d_max(order) = 1 - (order x (1 - g) + S + f + F) / (order x (1 - p))
```

A reward of V on an order is a discount of V / order. It must stay under d_max for the smallest order it can be used on, together with anything it can stack with.

Example, $5 reward:
- On a $40 order: 5 / 40 = 12.5%. d_max($40) = 1 - (16 + 8 + 0.30 + 5) / 38.84 = **24.5%**. Pass. Profit after the reward: 35 x 0.971 - 16 - 8.30 = **$9.68**.
- On a $20 order: profit after the reward is 15 x 0.971 - 8 - 8.30 = **-$1.74**, a loss. (At $20 this store is under F even at full price.)

So: "100 points = $5 off orders of $40 or more", and rewards combine with shipping discounts only. If the app cannot set a minimum, pick a reward type that cannot go below cost (a free product, see section 5) or a bigger points threshold.

## 3. Does a points program pay for itself?

The program costs the app fee plus rewards on every member order, including orders that would have happened anyway. It earns the profit on the extra orders it causes. Break-even number of extra orders a month:

```
k = (A + r x M) / (CM - r x AOV)
```

Example: (15 + 0.05 x 3,000) / (20.25 - 2.50) = 165 / 17.75 = 9.3, so **10 extra orders a month** on top of the 60 the store already gets (about 1 in 6 more). On a free plan (A = 0): 150 / 17.75 = 8.5, so 9.

Say this number to the merchant plainly: "For this to pay, it has to bring about 10 extra orders a month that would not have happened otherwise." Then decide together whether that is realistic. If not, start with the no-app recipes (R1, R2), which cost almost nothing.

This is the cautious case (every customer joins, every point is used). The real cost is usually lower, but never plan on that.

## 4. Referral economics

- Rf: what the friend gets on their first order (money off, or a percent)
- Rr: what the referrer gets (code, store credit, points or a product)
- s: any fee per referred sale charged by the referral app (percent of the referred order)

Profit on the friend's first order:

```
Pi = CM(order, discount Rf) - cost(Rr) - s x (order - Rf)
```

cost(Rr): a money-off code or store credit costs its face value (cautious); a free product costs its unit cost; points cost points x V / R.

Examples on the store above (F = $5):

| Offer | Friend's order | Pi | Result |
|---|---|---|---|
| Give $10, get $10, no minimum, free app | $50 | 40 x 0.971 - 20 - 8.30 - 10 = **$0.54** | Fail: below F |
| Same, app with a 10.5% fee per referred sale | $50 | 0.54 - 0.105 x 40 = **-$3.66** | Loss |
| Friend $10 off orders of $60+, referrer $10 | $60 | 50 x 0.971 - 24 - 8.30 - 10 = **$6.25** | Pass, thin |
| Friend 15% off first order, referrer $5 | $50 | 42.50 x 0.971 - 20 - 8.30 - 5 = **$7.97** | Pass |

The 10.5% fee is the rate one app listed for its entry plan on 2026-12-21 (see [apps-and-native.md](apps-and-native.md)); use the real rate of the app the merchant picks.

Second test, against paid ads: the most a new customer may cost is the profit on a full-price first order (here $20.25, the same as the break-even CPA, cost per acquisition, in `first-sales-launch`). Referral cost per new customer = Rf + cost(Rr) + s x order (+ the app fee spread over referrals). "Give $10, get $10" costs about $20 here: the whole first-order profit. It only pays if referred customers buy again, which a new store cannot know yet. Say so, and prefer the passing designs.

Rules that keep referrals profitable:
- Friend offer only for new customers, once, with a minimum order.
- Referrer rewarded only after the friend's order is paid and past the return window.
- No self-referral, no reward if the friend's order is refunded or cancelled.
- Referrer reward as a code with a minimum order, points, or a product, rather than open store credit, unless the merchant prefers credit and accepts it costs face value.

## 5. Reward types do not cost the same

| Reward | Shopper sees | You pay |
|---|---|---|
| $5 off | $5 | $5 of revenue (minus a little payment fee) |
| Free product priced $20, cost $6 | $20 | $6 (plus S if it ships alone) |
| Free shipping | your shipping rate | S |
| $5 store credit | $5 | $5, like cash; for stores created on or after 2025-05-12 Shopify also charges third-party transaction fees on the store credit part of an order ([Shopify Help](https://help.shopify.com/en/manual/customers/store-credit), checked 2026-12-21) |
| Early access to a sale | time | nothing beyond the sale itself |

Free product example: 200 points for a $20 product that costs $6. In cost terms that is 6 / 200 = 3% of spend; to the shopper it is worth 10%. This is honest as long as the product is really sold at $20.

## 6. VIP perk costs

- Early access: no extra margin cost (same offer as the public sale, earlier).
- Free shipping for VIPs: S x VIP orders a month. Example: 15 VIP orders x $8 = $120 a month.
- VIP discount: never deeper than the public sale; check it like any offer in `offers-and-discounts`.
- Birthday reward: reward x birthdays a month among customers who gave their birthday with consent. Plan as if all are used.

## 7. Liability (what you still owe)

```
Outstanding points value = unused points x V / R
```

Example: 40,000 unused points x $5 / 100 = **$2,000** promised. Add any store credit balances (Shopify has store credit reports in Analytics). Read both from the app and the admin every month and write the total in the weekly review. How to record it in the books is a question for the merchant's accountant; this is not accounting advice.

## How to present the result

One or two sentences, then the spec:

"With about 60 orders a month at $50, a 60% margin and $8 shipping, 1 point per $1 with 100 points = $5 off orders of $40 or more costs about $2.50 an order, about $150 a month, plus $15 for the app plan. Each extra order keeps about $17.75 after its reward, so it needs about 10 extra orders a month to pay for itself. For referrals, '15% off the first order, $5 for the referrer' keeps about $8 on a $50 order; 'give $10, get $10' would leave almost nothing."

Source: arithmetic by Seller Starter, building on the margin formulas in the `offers-and-discounts` skill (research R5, 2026-12-20). Store credit fee rule from Shopify Help, checked 2026-12-21.
