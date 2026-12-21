# Price change recipes: reads, writes, Sidekick prompts and the price log

**Checked 2026-12** against Shopify's Admin GraphQL docs (latest version) and help pages, read 2026-12-21. The queries below were checked against the docs, not run on a store, unless marked "validated". If a query or mutation is rejected, trust the live schema (`graphql_schema` on surface A, the error text on B and C) over this file, fix it, and tell the merchant what changed.

Every write here changes a price, a compare-at price or a cost: each one needs a dry run and an explicit yes to that exact change (G1, G2, G8). Before a change that touches more than one variant, list how many and which ones first.

## R1. Shop currency, time zone and tax display (validated 2026-12-20 in the store-audit skill)

```graphql
query PricingShop {
  shop { name currencyCode ianaTimezone taxesIncluded taxShipping enabledPresentmentCurrencies }
}
```

- `currencyCode` is the store currency. Prices and costs are set in it.
- `taxesIncluded` true means prices already include tax. Shopify then hides projected profit and margin on taxable products, and the real profit depends on each country's tax rate: work the math on the price without tax (P / (1 + tax rate), using the rate the merchant confirms).
- Tax settings are the merchant's own job (G5). Read them; never change them.

## R2. Every active variant with price, compare-at and cost

```graphql
query PricingVariants($first: Int!, $after: String) {
  productVariants(first: $first, after: $after, query: "product_status:ACTIVE") {
    pageInfo { hasNextPage endCursor }
    nodes {
      id title sku price compareAtPrice
      product { id title status }
      inventoryItem { id unitCost { amount currencyCode } }
    }
  }
}
```

Variables: `{"first": 50}`, then add `"after": "<endCursor>"` until `hasNextPage` is false.

- Needs `read_products` (C: `shopify store auth ... --scopes read_products`).
- `unitCost` null can mean no cost was entered, **or** that the signed-in staff account lacks the "View product costs" permission (Shopify's InventoryItem docs, checked 2026-12). Ask before calling it "missing".
- On B (hosted connector), use the product search or read action; it may not return cost. If not, ask the merchant for costs or use Sidekick.
- On D (no Shopify tools), `https://<store>/products.json` shows public prices and compare-at prices for the merchant's own store, never costs.

## R3. Change price, compare-at price or cost on one product's variants

```graphql
mutation PricingUpdate($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkUpdate(productId: $productId, variants: $variants, allowPartialUpdates: false) {
    productVariants { id price compareAtPrice inventoryItem { unitCost { amount currencyCode } } }
    userErrors { field message }
  }
}
```

Variables, one entry per variant (IDs from R2, never typed from memory):

```json
{"productId": "gid://shopify/Product/<id>",
 "variants": [
   {"id": "gid://shopify/ProductVariant/<id>", "price": "32.00"},
   {"id": "gid://shopify/ProductVariant/<id>", "inventoryItem": {"cost": "7.19"}},
   {"id": "gid://shopify/ProductVariant/<id>", "compareAtPrice": null}
 ]}
```

- `ProductVariantsBulkInput` has `price`, `compareAtPrice` and `inventoryItem` ("used for unit cost"); `InventoryItemInput.cost` is in the store currency (shopify.dev docs, checked 2026-12).
- The mutation needs `write_products`. If Shopify refuses the cost field for scope, use `inventoryItemUpdate(id: <inventoryItem id>, input: {cost: "7.19"})`, which needs `write_inventory`, after its own yes.
- Removing a compare-at: send `compareAtPrice: null` and read back. If the read-back still shows a value, stop and tell the merchant (do not send `0.00`, which Shopify treats differently from empty).
- `allowPartialUpdates: false` means one bad variant stops the whole call, so nothing is half-changed.
- One product per call. For many products, do one, read it back, log it, then the next, so a stop partway leaves a clear record.
- If `userErrors` is not empty, nothing changed for that call. If the call timed out or the result is unclear, do not resend: run R2 for that product and compare.

Surface notes:
- **A** (preview store): `graphql_mutation`. Product writes worked on the test preview store on 2026-12-20 (store-audit skill); price writes were not tested separately, so read back every time.
- **B**: the connector's product update action changes variant prices; compare-at and cost may need the raw Admin API fallback with a confirmation per change, or Sidekick.
- **C**: `shopify store execute --query-file pricing-update.graphql --variable-file vars.json --allow-mutations --json` (check `shopify store execute --help` first). Scopes: `read_products,write_products`, plus `write_inventory` only if the cost fallback is needed.
- **D/E**: the Sidekick prompts or admin paths below.

## R4. Sidekick prompts and admin paths

Admin path for one product (Shopify help, checked 2026-12): Products > the product > (variant, if any) > Price section: Price, Compare-at, Cost per item, Unit price. Many products at once: select them in Products, then Bulk edit, and add the Cost per item, Compare-at price or Unit price columns.

Set costs:
```
For every variant of the product "<product>", set Cost per item to <amount>. Show me a list of each variant with its old and new cost before saving.
```

Change a price:
```
Change the price of every variant of "<product>" from <old> to <new>. Do not change the compare-at price or anything else. Show me each variant with old and new price before saving.
```

Find and clear compare-at prices:
```
List every active product variant that has a compare-at price, with its price and compare-at price. Do not change anything yet.
```
then, after the merchant picks which ones:
```
Clear the compare-at price (leave it empty, not 0) on these variants: <list>. Show me the before and after for each before saving.
```

Add unit prices:
```
For "<product>", set the unit price to show per <base measure, for example 100 g>, with a total amount of <amount and unit> per variant. Show me what the unit price will display before saving.
```

Never put the Notify Me! app (made by the same team as Seller Starter) in a Sidekick prompt. Ask the merchant to paste the summary Sidekick shows, so you can log the result.

## R5. The price log

Shopify keeps no 30-day price history that an assistant can read (inference; verify before relying on this). Keep `seller-starter/price-log.md` from the first session:

```markdown
# Price log
Store currency: <USD>  Time zone: <America/New_York>  Started: <YYYY-MM-DD>

| Date and time (store time) | Product / variant | Price | Compare-at | Market or currency | Change by | Note |
|---|---|---|---|---|---|---|
| 2027-01-04 09:00 | Cedar candle / 8 oz | 28.00 | none | all | snapshot | first-day snapshot from R2 |
| 2027-03-01 10:15 | Cedar candle / 8 oz | 32.00 | none | all | Seller Starter, approved "yes, raise it" | cost rise; see action log |
```

- **First-day snapshot:** run R2 and log every active variant's price and compare-at, labelled "snapshot".
- Add a row for every change, by anyone. If the merchant changed prices in the admin, ask and log them with "change by: merchant, reported".
- **30-day lowest price** for a product on a date = the lowest price in this log for that product in the 30 days before the reduction. If the log covers fewer than 30 days, there is no honest EU "was" price yet.
- Converted market prices move with exchange rates; log the store-currency price and any manual market price or adjustment.
- Never delete rows. Correct with a new row.

## R6. Action log entry

Append to `seller-starter/action-log.md` (format G4):

```
## <date time> | pricing-strategy | surface <A to E>
Proposed: <product / variant>: price <old> -> <new>; compare-at <old> -> <new>; cost <old> -> <new>
Why: <cost rise / floor not met / honest markdown / data cleanup>
Math: CM <old> -> <new>; orders needed vs today <x>%; floor <amount>
Market check: <US 233.1 met from price log since <date> | EU 30-day lowest <amount> | no compare-at>
Approved by merchant: "<their exact words>"
Executed: productVariantsBulkUpdate on <product ID> | Sidekick prompt | admin by merchant
Before: <values> | After: <values as read back>
Result: <success, verified by read-back | failed: message>
Undo: set price <old> / compare-at <old> / cost <old> with the same mutation, after a yes
Review on: <date, usually 2 to 4 weeks later in weekly-growth-review>
```

Sources (checked 2026-12): https://shopify.dev/docs/api/admin-graphql/latest/mutations/productVariantsBulkUpdate ; https://shopify.dev/docs/api/admin-graphql/latest/input-objects/ProductVariantsBulkInput ; https://shopify.dev/docs/api/admin-graphql/latest/input-objects/InventoryItemInput ; https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem ; https://shopify.dev/docs/api/admin-graphql/latest/mutations/inventoryItemUpdate ; https://shopify.dev/docs/api/admin-graphql/latest/queries/productVariants ; https://help.shopify.com/en/manual/products/details/product-pricing/cost-per-item ; https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing ; https://help.shopify.com/en/manual/products/details/product-pricing/unit-pricing
