# Margin feasibility

Does the product make money at a price shoppers will pay? Use the merchant's own numbers and show the working so they can check it. These formulas extend the router's money math (profit per order, break-even cost per sale) with the costs that matter before a product is chosen.

**Never fill in** a payment fee rate, duty rate, freight cost, POD base price or shipping rate from memory. Ask for a supplier quote, the provider's price page, the carrier's rate or the merchant's payment settings. Mark anything guessed as "estimate", and never set a budget cap from an estimate.

## 1. Landed cost (stocked products)

For own-brand, wholesale and handmade products, where the merchant buys or makes stock first:

```
landed cost per unit = unit cost
                     + freight to you per unit      (shipment cost / units in the shipment)
                     + duties and import fees per unit
                     + packaging and inserts per unit
                     + testing or certification per unit  (one-off cost / units in the first batch)
```

For **print on demand** and **dropshipping**, there is no landed cost; use the provider's or supplier's **base price per item**, plus their fulfilment or handling fee if any, plus any monthly app fee spread over expected orders (label it as an estimate).

For **Shopify Collective**, use the supplier's cost price from their price list, and their shipping rate if you pass it on.

Import duties and fees depend on the product, its origin and the destination. They changed recently for low-value parcels into the US (see [sourcing-options.md](sourcing-options.md), "Import and duties"). Ask the supplier or a customs broker; do not guess.

## 2. Profit per order

```
order revenue       = price + shipping the shopper pays
payment fees        = order revenue x fee rate + fixed fee per order
returns allowance   = return rate (estimate) x cost of one return
                      (cost of one return = return shipping you pay + any unit you cannot resell)
profit per order    = order revenue
                      - landed cost (or base price) x units per order
                      - shipping you pay to the customer
                      - payment fees
                      - returns allowance
                      - other per-order costs (app fees per order, gift wrap, inserts)
break-even cost per sale = profit per order
margin              = profit per order / order revenue
```

If the return rate is unknown, show the result with no returns and with an estimate the merchant chooses, and label both.

## 3. The three feasibility questions

Answer each in one plain sentence.

**Q1. Is there profit at a realistic price?** Use a price inside the competitor range from Step 4: start with the middle, not the top. If profit per order is negative or tiny at the middle price, the product only works as a premium item, and the merchant must be able to say why shoppers would pay more.

**Q2. Is there room to pay for a sale?** New stores usually pay something for each early sale: ads, creator gifts, a launch discount. Ask the merchant for the smallest profit per order they want to keep (F). Then:

```
room to win a sale = profit per order - F
```

If the room is very small (for example less than the cost of a few ad clicks in the merchant's own account, if they have one), say plainly that paid growth will be hard at this price, and the plan should lean on free channels, a higher price with a clear reason, bundles or a cheaper source. Do not quote typical cost-per-click or cost-per-sale figures; they vary too much and we have no primary source for a "typical" number.

**Q3. Does it survive a bad month?** Our stress test (a design choice, not a benchmark): recompute with all costs 20% higher, then with the price at the low end of the competitor range. If profit per order turns negative in either case, flag it as fragile.

## 4. Upfront cash and payback (stocked products only)

```
upfront cash        = first batch (MOQ x landed cost) + samples + one-off setup (moulds, labels, testing, photos)
orders to pay back  = upfront cash / profit per order      (round up)
```

Compare upfront cash with the money the merchant said they can afford to lose. If upfront cash is bigger, recommend a test that needs less cash first (waitlist, preorder, smaller batch, samples only), or a lower-MOQ supplier.

Say this once: unsold stock is the most common way a product idea turns into a loss. A smaller first batch at a higher unit cost is often the safer test, even if the margin looks worse on paper.

## 5. Worked example (made-up numbers, label them as such)

A merchant in the US wants to sell a cork yoga mat. All numbers below are invented for illustration.

| Item | Value |
|---|---|
| Price | 58 |
| Shopper pays for shipping | 0 (free shipping) |
| Unit cost from supplier quote | 14 |
| Freight to merchant: 400 for 200 mats | 2 per unit |
| Duties and fees (from the broker) | 3 per unit |
| Packaging | 1.50 |
| Landed cost | 20.50 |
| Shipping to customer | 9 |
| Payment fee (merchant's rate, invented here as 2.9% + 0.30) | 1.98 |
| Returns allowance (estimate: 5% x 20 per return) | 1 |
| **Profit per order** | 58 - 20.50 - 9 - 1.98 - 1 = **25.52** |
| Break-even cost per sale | 25.52 |
| Margin | 44% |

Competitor range from Step 4 (invented): 39 low, 55 middle, 89 high.

- **Q1:** at the middle price of 55, profit is about 22.6 (payment fee recalculated). Positive with room.
- **Q2:** merchant wants to keep 10 per order, so room to win a sale is about 12.6 at 55.
- **Q3:** with costs up 20% and price at 39: landed 24.60, shipping 10.80, fee 1.43, returns 1.20, profit about 0.97. Fragile at the low end: this mat cannot compete on price and must sell on a clear reason (material, thickness, grip).
- **Upfront:** 200 mats x 20.50 = 4,100 plus 150 samples and photos = 4,250. Orders to pay back at 58: 167. If the merchant can afford to lose 1,000, start with a waitlist or preorder test, or a 30-unit batch at a higher unit cost.

## 6. What to tell the merchant

One short block, for example:

> At 55, each order leaves about 22.60 after all costs, so you could spend up to about 12.60 to win a sale and still keep your 10. If costs rise and you are forced down to 39, you make almost nothing, so do not compete on price. Your first batch would tie up about 4,250, more than the 1,000 you can afford to lose, so let's start with a waitlist test.

Save the numbers in the validation scorecard and, once a product is chosen, in `seller-starter/profile.md` under "Money".
