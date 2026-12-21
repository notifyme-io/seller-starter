# Shipping math

Every number in the examples below is an example, not a benchmark. Use the merchant's own carrier receipts, partner bills and order data. If a number is missing, ask for it or agree a cautious value with the merchant and write it into the plan as an assumption.

Symbols:
- **S**: what one shipment really costs the merchant (label or partner shipping charge, plus packing material if they want it covered).
- **R**: what the shopper pays for shipping.
- **AOV0**: average order value today (total sales divided by orders, before shipping).
- **g**: gross margin share, (price minus product cost) divided by price, as a store-wide average.
- **T**: free shipping threshold.

## 1. Shipping is two numbers

S and R are different numbers. Every plan states both, per zone or market:

```
Shipping gap per order = S - R
```

A positive gap is a cost the product margin must cover. Free shipping means R = 0, so the whole S comes out of margin. Say this in plain words, for example: "Each US order costs you about $7 to send and the shopper pays $6, so you cover $1."

## 2. One flat rate for parcels that cost different amounts

When S varies (different sizes or destinations inside one zone), a flat rate that covers the average is:

```
R_flat = sum over parcel types of (share of orders x S of that type)
```

Example: 70% of orders are small parcels costing $5 and 30% are large ones costing $9. R_flat = 0.70 x 5 + 0.30 x 9 = 3.50 + 2.70 = $6.20. Round to a clean price ($6.00 if the merchant accepts covering a small gap, $6.50 if not).

If one product type costs far more than the rest, give it its own profile or rate (SKILL Step 4) instead of raising everyone's flat rate.

## 3. Free shipping threshold

Same formula as the `offers-and-discounts` skill (its margin-math reference, section 3):

```
T >= AOV0 + S / g
```

Each extra $1 a shopper adds to reach T earns about $g of gross profit, so the extra spend must pay for the S you give away.

Worked example: AOV0 $45, S $7, g 0.60. 7 / 0.60 = 11.67. T >= 45 + 11.67 = 56.67. **Round up to $60.**

Notes:
- No sales yet: use the price of one typical order for AOV0 and label it an assumption. Re-run with real numbers after about 30 orders.
- A shipping rate with an order amount condition compares the cart total **after discounts and before taxes** (Shopify help, checked 2026-12-21). A shopper using a 15% code needs a bigger cart to reach T. Say this when a discount and a free shipping rate run together.
- If T sits below the price of the most common single item, almost every order ships free: then you are really choosing "free shipping always" and the full S comes out of every order. Say so.
- Offer free shipping on the standard rate only. Keep express as a paid rate so free shipping does not cover the expensive service. (With a free shipping discount instead, the `offers-and-discounts` skill caps it with `maximumShippingPrice`.)

## 4. Putting shipping into the price instead

Some merchants prefer "free shipping on everything" and raise the product price to cover it:

```
New price P' >= P + S / (1 - p)
```

where p is the payment fee percent (from the merchant's own payment statement). Example: P $28, S $6, p 0.03: 6 / 0.97 = 6.19, so P' >= $34.19. Round to a price point the merchant is comfortable with.

A price change needs its own yes and follows the honest pricing rules (G8): do not show the old price as a "was" price.

## 5. Weight tiers

Build tiers from the carrier's own price list for the merchant's ship-from country, not from guesses:
1. Find the weight bands where the carrier's price steps up.
2. Use one tier per band, with R at or above S for the heaviest parcel in that band.
3. Start the first tier at 0 and leave no maximum on the last tier (an order above the last tier gets a shipping error).
4. Remember the store default package weight is added to the product weights before the tier is chosen.

Shopify's own example: default package 0.1825 kg; tiers 0 to 4.99 kg ($3), 5 to 9.99 kg ($5). Products weighing 4.9 kg become 5.0825 kg with the package, so the shopper pays the $5 tier.

## 6. Handling fee on carrier-calculated rates

Shopify applies the percent first, then adds the fixed amount:

```
R = carrier rate x (1 + percent) + fixed amount
```

Shopify's example: a $5.00 rate with 50% and $1.00 gives 5.00 x 1.5 + 1.00 = $8.50, not $9.00.

To cover packing material that costs K per order, use a fixed fee of K. To make shipping cheaper for the shopper, use a negative value (for example -10% or -$2.00), and count the difference as a shipping gap (section 1).

## 7. Box size and dimensional weight

Carriers charge some services by size (dimensional weight) when it is larger than the real weight. Shopify's help says this applies to some services once length x width x height passes 1 cubic foot (1,728 cubic inches). The formula and divisor are the carrier's own: look them up on the carrier's site for the service used, do not assume one.

Practical rules: measure the outside of the box, use the smallest box that protects the product, and set it as the store default package so checkout rates match the labels.

## 8. Print on demand and dropshipping

The partner's shipping charge to the merchant is S, and it often differs per country and per extra item.
- Charge R >= the partner's charge for that country, or add the gap to the product cost when checking discounts and thresholds.
- Fulfillment time = the partner's production time plus their handling time. Use the partner's published times for the products sold, not a hope.
- If the partner bills per extra item but the store charges one flat rate per order, multi-item orders lose money: check the partner's price for 2 and 3 items before choosing a flat rate.

## 9. Local delivery price

Only the merchant knows the true cost of a drop:

```
Cost per drop = (minutes per drop / 60) x hourly value of the driver's time + fuel or transport cost per drop
```

Set the local delivery price at or above that, or set a minimum order that makes it worth it. Price 0 means free in Shopify's settings.
