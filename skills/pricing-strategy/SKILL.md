---
name: pricing-strategy
description: "Set and check prices for a Shopify store from real costs, before any discount or ad spend. Use when a merchant asks what to charge, how to price a product, whether a price is too low or too high, how to work out margin, markup, profit per order, landed cost or break-even, which fees to count (payment, Shopify transaction, currency, app, shipping), whether to offer free shipping or charge it, whether .99 prices or anchoring work, how to show a compare-at or was price, or when and how to raise prices. Builds a cost stack and pricing sheet from the merchant's own numbers (never invented rates), finds the price floor, break-even orders per month and break-even cost per sale, compares real market prices with sources, uses honest anchors only, applies compare-at rules by market (US former-price guides, EU 30-day lowest price, UK and California fee rules), keeps a price log, and changes a price, cost or compare-at only after an explicit yes, with read-back and an action log. Promotions go to offers-and-discounts."
license: MIT
---

# Pricing strategy

This skill helps a merchant set prices that cover every real cost, leave a profit, look honest, and fit the market. It works out the full cost of each sale (not just the supplier price), the lowest price that still meets the merchant's target, how many orders it takes to break even each month, how shipping should be charged, and how to show the price without fake "was" prices. It changes prices only after an explicit yes.

Shopify already helps for free: the **Cost per item** field shows projected profit and margin on each product page, profit reports use it, Shopify's help has a "pricing products for profit" guide, and Sidekick can suggest prices and bulk-edit them. What this skill adds is the full cost stack (freight, duties, fees, returns, fixed costs), the break-even math, the honesty rules by market, and a safe, logged change process.

Plain words used here:
- **Unit cost**: what the supplier charges for one unit.
- **Landed cost**: everything it took to get one sellable unit to you: unit cost plus freight, duties, customs and bank fees, packaging and breakage. This is the real product cost.
- **Contribution (CM)**: what one order leaves after the product, shipping, payment fees and returns. It pays the fixed monthly costs, then becomes profit.
- **Gross margin**: (price - cost) / price. **Markup**: (price - cost) / cost. A 100% markup is a 50% margin, not 100%.
- **Break-even**: the point where you stop losing money: orders per month for fixed costs, or ad cost per sale for one order.
- **Compare-at price**: the struck-through "was" price Shopify shows next to the price.
- **Anchor**: the first number a shopper compares your price with.
- **Price point**: the exact price you pick, including its ending (28.00, 27.95, 27.99).

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). How to connect and what each connection can do: [references/surfaces.md](references/surfaces.md). The rules that matter most here:

1. **Dry run first (G1).** Show the price plan (Step 7) before any change.
2. **Explicit yes per change (G2).** Every price, compare-at price and cost change needs a yes to that exact change. For more than one variant, list how many and which ones first. "Sounds good" on a plan is not a yes.
3. **Honest pricing (G8).** No fake or inflated compare-at prices, no "raise then cut", no permanent sales, no made-up "value" figures, no fake countdowns or stock claims. EU shoppers see the 30-day lowest price on any reduction.
4. **No invented numbers.** Never fill in a fee rate, duty rate, carrier price or competitor price from memory. Ask, read it from the store, or label it "assumed" after the merchant agrees.
5. **Log everything (G4).** Every proposal and change goes to `seller-starter/action-log.md`, and every price change to `seller-starter/price-log.md`.
6. **No money moves or settings (G5).** Never change payment providers, the Shopify plan, tax settings or currencies. Tell the merchant where to do it in the admin.
7. **Not legal advice (G11).** Say so whenever a pricing rule shapes a decision.

**Stop command.** If the merchant says "stop everything": change nothing more, list every price, compare-at and cost changed this session with old and new values, and offer to put each back. Revert only after a yes.

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md) and tell the merchant in one sentence what you can do. For pricing:

| Surface | Read prices and costs | Change price, compare-at, cost | What to do |
|---|---|---|---|
| A. Preview store (Shopify MCP) | Yes (`graphql_query`) | Yes (`graphql_mutation`), read back every time | Recipes R2 and R3 in [references/price-change-recipes.md](references/price-change-recipes.md) |
| B. Existing store, hosted connector | Prices yes; cost may not be returned | Variant prices through the product update action; compare-at and cost through the raw Admin API fallback with a confirmation each, or Sidekick | One product at a time, read back, log |
| C. Existing store, AI Toolkit | Yes, `read_products` | Yes, `write_products` with `--allow-mutations` | Full recipes |
| D. No Shopify tools | Public prices and compare-at prices of the merchant's own store (`/products.json`), never costs | No | Ask for costs; give Sidekick prompts or admin paths |
| E. Sidekick | Yes | Yes, in the admin | Prompts in recipe R4 |

## Step 1: build the cost stack

Ask once, in one message (skip what the profile already has, and offer to read prices and costs from the store first with recipe R2):

1. **Product cost.** What the supplier charges per unit, and for imported or batch stock: freight to you, duties and customs fees, bank or payment fees to the supplier, packaging per unit, expected damaged units. For handmade: materials and packaging, and whether their own time should count.
2. **Shipping.** What shipping and packing cost them per order on average (S), and what the shopper pays (H).
3. **Fees.** Payment fee percent and fixed amount from a real payout or Settings > Payments; whether they use Shopify Payments or another provider (Shopify charges an extra transaction fee with third-party providers, at a rate set by plan and country, see https://www.shopify.com/pricing, checked 2026-12); currency conversion fees if they sell in other currencies; any app or channel fee per order.
4. **Returns.** Roughly how much they lose to refunds, return labels and damaged items per order (or a cautious estimate they agree to).
5. **Fixed monthly costs.** Shopify plan, monthly apps, email tool, domain and other subscriptions.

Work out the **landed cost per unit** (C) with section 1 of [references/price-math.md](references/price-math.md). Show the difference from the supplier price in money; it is often the first surprise.

If a number is missing, do not invent it. Offer either to wait for it, or to use a cautious default the merchant agrees to, labelled "assumed" in every table. If the fee rate is unknown, show the result "before payment fees" as an upper bound.

Save everything to `seller-starter/pricing.md` using [assets/pricing-sheet-template.md](assets/pricing-sheet-template.md), and copy price, cost, shipping and fee into `seller-starter/profile.md` (the router's money section).

**Shopify's Cost per item field.** Offer to record the landed cost there (recipe R3, after a yes per product), so Shopify's profit and margin views are closer to the truth. Say which value is stored (landed cost or supplier price only) and keep it the same for every product.

## Step 2: margin and break-even math

Use [references/price-math.md](references/price-math.md) and show the working in a short table:

- **Contribution per order** (section 2): price plus shopper shipping, minus fees, landed cost, shipping cost and returns.
- **Contribution margin** and **gross margin** side by side (section 3), so the merchant sees why Shopify's product-page margin looks higher than real profit.
- **Break-even orders per month** = fixed monthly costs / contribution (section 5).
- **Break-even cost per sale and ROAS** (section 6), for the `paid-ads-builder` and `first-sales-launch` skills.
- **Largest safe discount** (`d_max`) from the `offers-and-discounts` skill, so promotions later do not break the floor.

Say the result in two or three plain sentences before any table.

## Step 3: find the price window

A good price sits inside a window with three edges. Check all three.

1. **Floor (cost).** The lowest price that meets the merchant's target contribution, from section 4 of the math file. Ask for the target as money per order or as a share of the price. Do not quote a "normal" margin for their industry; there is no sourced one to quote.
2. **Market (what shoppers can compare).** Real prices for the same or a close product, each with the seller, the URL and the date seen. Look at a handful of products by hand (or use the `competitor-research` skill). Never invent a competitor price, never bulk-collect another store's catalog, and note when a price includes shipping or not.
3. **Value (why buy here).** The reason to buy from this store instead of a marketplace (from the profile, or the `brand-and-positioning` skill): materials, made by hand, faster local shipping, a guarantee, a niche fit. A clear reason supports a price at or above the market; no reason means the store competes on price alone.

Then decide:
- **Floor below the market:** there is room. Pick a price point inside the window that the value story supports, rounded up to the store's chosen ending.
- **Floor at or above everything the market charges:** say it plainly and kindly. The options are lower landed cost (supplier, batch size, packaging, freight), sell in packs or bundles that share one shipping cost, a stronger reason to pay more, or a different product (the `niche-and-product-validation` skill). Do not discount or advertise a product that loses money on every order.
- **No market data and no reason to buy here yet:** set the price from the floor, mark it "to test", and review it after real orders in `weekly-growth-review`.

## Step 4: price points and honest anchors

Follow [references/honest-pricing-by-market.md](references/honest-pricing-by-market.md). In short:

- **One price ending across the store** (.00, .95 or .99). It is a style choice. Do not promise that an ending raises sales; no figure from a source we can name exists for that.
- **A real range beats a fake discount.** Good, better, best versions of real products, or a single plus a pack and a gift set, each sold at the shown price. Put the option most people should buy in the middle and say what the extra money buys.
- **Packs and bundles** can show "save $X against buying separately" only when each part really sells alone at that price now (math section 9). Bundle discounts and BXGY offers are built in the `offers-and-discounts` skill.
- **Unit or per-use prices** only when the numbers are true and match the product description. In the EU, unit prices are required for goods sold by weight, volume or length; Shopify shows them on Online Store 2.0 themes once set (recipe R4).
- If the merchant wants a "was" price, go to Step 5 first.

## Step 5: compare-at price rules

The default is **no compare-at price**. A new store rarely has an honest former price. For a promotion, use a time-boxed discount from `offers-and-discounts` instead: it shows the saving at checkout without claiming a former price.

Set a compare-at price only when all of these are true, and say "not legal advice":

1. The product was really offered at the higher price on this store for a real, recent period, and the price log shows it.
2. Every market the store sells to allows it: US former-price guide (16 CFR 233.1), California's 3-month rule (verify), EU lowest price of the previous 30 days, UK and Canada misleading-price rules. Details and sources: [references/honest-pricing-by-market.md](references/honest-pricing-by-market.md).
3. "Compare at" is not used to mean "other shops charge this", unless the merchant has dated evidence from several real sellers of the same item (16 CFR 233.2).
4. The cut has an end, or the merchant can say when and why the price came down. A sale that never ends is the regular price.
5. All variants of the product get consistent compare-at values (empty is not the same as 0.00), so collection pages show the sale correctly.

**Price audit of compare-at prices.** Read every variant (recipe R2) and flag: compare-at equal to or below the price, compare-at set with no price log behind it, mixed compare-at values across variants, and any EU-facing store with less than 30 days of price log. Propose clearing the unsupported ones, one product at a time, each with a yes.

Also check the AI channel setting: an eligible store can choose whether Shopify Catalog sends the price or the compare-at price to AI shopping agents as the list price (Shopify sale-pricing help, checked 2026-12). Without an honest compare-at, it should be the price. The `ai-shopping-visibility` skill covers that channel.

## Step 6: shipping cost strategy

Compare the set-ups with section 7 of the math file and show the contribution for each with the merchant's numbers:

| Set-up | Good when | Watch out for |
|---|---|---|
| Free shipping built into the price | Light, low-variance parcels; a simple "price you see is the price you pay" story | Multi-unit orders pay shipping per unit; raise the price by exactly the shipping you stop charging, or contribution falls |
| Flat rate | Parcels cost about the same everywhere you ship | Heavy or far orders can lose money; check the worst case |
| Calculated rates | Weight or distance varies a lot | A surprise at checkout; show an estimate on the product page. Availability depends on plan and country: check in Settings > Shipping and delivery |
| Free over a threshold | You want bigger baskets | Set it with the `offers-and-discounts` threshold formula, not a round guess |

Rules that apply to every set-up:
- Shipping charges must be clear before checkout. Never add a separate mandatory "handling", "service" or "processing" fee: put it in the price. California's honest pricing law allows only real shipping and government taxes to be added to the listed price, and UK law requires the total price to include every fee the shopper must pay (sources in the market file).
- Rates, zones, carriers and packaging choices are set up in the `shipping-setup` skill. This skill decides only who pays and how much the price must carry.

## Step 7: show the price plan and wait for a yes

Show this block, filled in. Nothing changes until the merchant answers with a clear yes.

```
Price plan: <product / variants, how many>
Current: price <x>, compare-at <x or none>, cost in Shopify <x or empty>
Proposed: price <y>, compare-at <y or none>, cost in Shopify <landed cost y>
Why: <floor not met / cost rose / honest markdown / data cleanup / launch price>
Math: landed cost <C>; contribution per order <old> -> <new>; floor <amount> for target <T>; break-even orders a month <n>; break-even cost per sale <amount>
Orders needed after the change vs today: <x>% (math section 8)
Market check: <range seen, sources and dates | none yet, marked "to test">
Compare-at check: <none | allowed: price log since <date>, markets <list> | not allowed: reason>
Shipping: <set-up and what the price carries>
Assumptions: <every number marked assumed>
How it will be changed: <surface and recipe, or Sidekick prompt>
Undo: <set the old values back with the same recipe>
Reply "yes, change it" to go ahead, or tell me what to change.
```

## Step 8: change, read back, log

1. Make the change with recipe R3 (or the Sidekick prompt in R4), one product per call, using IDs from R2.
2. Read it back (R2 for that product) and compare field by field with the plan. If anything differs, tell the merchant and propose the fix; wait for a yes.
3. Add a row to `seller-starter/price-log.md` and an entry to `seller-starter/action-log.md` (recipes R5 and R6).
4. Remind the merchant of things that follow the price: announcement bar or banner text that names the old price, email templates, ad copy, the Google feed (the `google-shopping-feed` skill), and discount minimums or thresholds set on the old price (`offers-and-discounts`).
5. If the call timed out or the result is unclear, do not resend. Read first.

**First session:** even if nothing changes, take the first-day price snapshot (R5). It is what makes an honest EU "was" price possible 30 days later.

## When to raise (or lower) prices

Review prices when any of these happen, and re-run Steps 1 to 3 with fresh numbers:

- **Costs went up**: supplier price, freight, duties, packaging, carrier rates, fees or apps. Contribution falls even though nothing on the store changed.
- **Contribution is below the floor**, or break-even orders per month are far above what the store sells.
- **Break-even cost per sale is too small** for any paid channel the merchant wants to use.
- **The product keeps selling out** or has a waiting list: demand may support a higher price. (If it sells out often, the `inventory-and-preorders` skill handles stock and preorders.)
- **The store added real value**: better packaging, faster shipping, a guarantee, reviews from real buyers.

How to raise honestly:
- Use math section 8 to show how many orders the store can lose and still earn the same. It is a calculation, not a forecast.
- Raise the regular price. Do not raise it to set up a "sale" later: in the EU the 30-day lowest price would still be the old price, and in the US a price kept only briefly is a fictitious former price.
- Move in one clear step to a price point on the store's ending, rather than many small moves.
- Watch real orders for the next weeks in `weekly-growth-review`. With few orders, the numbers will be noisy; say so rather than calling a result early.
- Lowering a price permanently follows the same steps. A temporary cut is a promotion: send it to `offers-and-discounts`.

## Our own app

Seller Starter is made by the Notify Me! team, and this skill has no Notify Me! product to suggest. If the merchant asks about preorder deposits or back-in-stock waiting lists while pricing a sold-out product, hand over to the `inventory-and-preorders` or `offers-and-discounts` skill, which follow the disclosure policy in [references/guardrails.md](references/guardrails.md).

## Files

- `seller-starter/pricing.md`: the pricing sheet ([assets/pricing-sheet-template.md](assets/pricing-sheet-template.md)).
- `seller-starter/price-log.md`: every price and compare-at change, starting with the first-day snapshot (recipe R5).
- `seller-starter/action-log.md`: every proposal and change (G4).
- `seller-starter/profile.md`: the money section (price, cost, shipping, fees, profit per order, break-even cost per sale).

If you cannot write files, keep these as blocks in the chat and ask the merchant to save them.

## References

- [references/price-math.md](references/price-math.md): landed cost, contribution, margin vs markup, floor, break-even, shipping set-ups, price changes, bundles, with worked examples.
- [references/honest-pricing-by-market.md](references/honest-pricing-by-market.md): compare-at and display rules for the US, California, EU, UK and Canada, anchoring done honestly, price endings.
- [references/price-change-recipes.md](references/price-change-recipes.md): read queries, the update mutation, Sidekick prompts, the price log and the action log entry.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules.
