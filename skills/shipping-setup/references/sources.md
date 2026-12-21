# Sources

Every source this skill relies on, with its check date and status. **Re-check due 2027-06.** If today is later, tell the merchant the rules may be out of date (G11 in [guardrails.md](guardrails.md)). Shipping options by market is early access and the switch-back window ends July 1, 2027, so re-check that part first.

Status:
- **Verified**: the page was read and the point used here was found on it.
- **Shape checked**: the field, argument or input name was found in Shopify's Admin GraphQL reference (API version 2026-10). The operation was not run against a store.
- **Observed**: seen in a live tool call on a Shopify MCP preview store.
- **Not checked**: no source was read for it. Points that rely on it are marked "verify before relying on this" where used.

## Shopify help center

All pages checked 2026-12-21. Base: `https://help.shopify.com/en/manual/fulfillment/`.

| Source | Used for | Status |
|---|---|---|
| [Setting up shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates) | Flat, price-based and weight-based rates, "Offer free shipping" minimum, transit time and delivery details on a rate | Verified |
| [Carrier-calculated shipping](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/third-party-carrier-calculated-shipping) | Third-party carrier rates on Advanced and Plus; Grow needs a fee or annual billing | Verified (fee amount not quoted) |
| [Backup rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/backup-rates) | What shoppers see when calculated rates fail | Verified |
| [Troubleshooting shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting) | Price-based rates use the cart after discounts and before taxes; missing rate causes | Verified |
| [Packages and weights](https://help.shopify.com/en/manual/fulfillment/setup/packaging/packages-and-weights) | Default package weight added to order weight, product weights | Verified |
| [Setting up packages](https://help.shopify.com/en/manual/fulfillment/setup/packaging/setting-up-packages) | Default package, outside size and weight | Verified |
| [Delivery expectations overview](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview) | What the shopper is told at checkout | Verified |
| [Manual delivery dates](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/manual-delivery-dates) | Business days Monday to Friday, 12 pm cutoff, no app rates or dropshipping apps | Verified (country list not copied) |
| [Understanding fulfillment time](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/understanding-fulfillment-time) | Fulfillment time plus transit time | Verified |
| [Shipping carriers for labels](https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/shipping-carriers) | Which carriers sell labels in which countries | Verified (label discount amounts not quoted) |
| [Shopify Shipping](https://help.shopify.com/en/manual/fulfillment/shopify-shipping) | Labels bought in the admin | Verified |
| [Shipping profiles](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles) | General and custom profiles, rates add up across profiles | Verified |
| [Local delivery](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/local-delivery) | Local delivery settings per location | Verified |
| [Pickup in store](https://help.shopify.com/en/manual/fulfillment/setup/delivery-methods/pickup-in-store) | Pickup settings per location | Verified |
| [Shop Promise](https://help.shopify.com/en/manual/fulfillment/setup/shop-promise) | Automated delivery dates eligibility | Verified (eligibility rules not copied; link only) |
| [Shipping options](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options) | Shipping options by market is early access | Verified |
| [What's changing with shipping](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/whats-changing-with-shipping) | Switch back to profiles until July 1, 2027; "[Shipping]" collections; Markets permission; only the highest rate in an option is charged | Verified |
| [Setting up shipping options](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/setting-up-shipping-options) | Admin path Markets > market > Shipping; "Applies to" and "Ships from" | Verified |

## Shopify Admin GraphQL reference (API version 2026-10)

All checked 2026-12-21. Base: `https://shopify.dev/docs/api/admin-graphql/latest/`.

| Source | Used for | Status |
|---|---|---|
| [deliveryProfiles](https://shopify.dev/docs/api/admin-graphql/latest/queries/deliveryProfiles) | R0 read, `merchantOwnedOnly` | Shape checked, and run (see below) |
| [deliveryProfileCreate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/deliveryProfileCreate) | R4 custom profile | Shape checked |
| [deliveryProfileUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/deliveryProfileUpdate) | R1 to R4, R9; needs `write_shipping` or the `manage_delivery_settings` permission; note that profile zones and rates are ignored on market-driven stores | Shape checked |
| `DeliveryProfileInput`, `DeliveryLocationGroupZoneInput`, `DeliveryMethodDefinitionInput`, `DeliveryCountryInput`, `DeliveryPriceConditionInput`, `DeliveryWeightConditionInput`, enum `DeliveryConditionOperator` | Input shapes for R1 to R4 and R9 | Shape checked |
| [ShopFeatures](https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopFeatures) `marketDrivenShipping` | Which shipping system the store uses | Shape checked, and run |
| [marketUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/marketUpdate) (`delivery.shipping`, `freeDeliveryMinimumValue`) | M1 | Shape checked |
| [productVariantsBulkUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/productVariantsBulkUpdate) and `InventoryItemMeasurementInput` | R5 weights; needs `write_products` | Shape checked |
| [Access scopes](https://shopify.dev/docs/api/usage/access-scopes) | `read_shipping`, `write_shipping`, `read_locations`, `read_markets`, `write_markets`, `write_products` | Verified |

## Live tests on a Shopify MCP preview store (2026-12-21)

Reads only. No write was attempted.

| Test | Result |
|---|---|
| First R0 draft | Refused: query cost 1040, over the 1000 limit. Page sizes cut to profiles 5, zones 10, methods 10; the current R0 passes. |
| R0 with location names | Refused: location `name` needs `read_locations` (or `read_markets_home`). R0 now reads locations separately (R0b). |
| R0 without locations | Worked. Store showed `marketDrivenShipping: true`, one General profile, one US zone with a Standard rate, an Express rate and a synthetic $0 Standard rate with a `TOTAL_PRICE` condition whose IDs end in `?source=RateRangeCondition` (this is how the admin's "Offer free shipping" box appears in the API). |
| Weights query | Worked. All variants had weight 0, which is why Step 1 checks weights. |
| M0 market read | Passed schema validation; refused at run time because the preview store lacks `read_markets`. The carrier-calculated option type has no `name` field. |

## Shopify App Store (checked 2026-12-21)

Each listing returned HTTP 200: [Printful](https://apps.shopify.com/printful), [Printify](https://apps.shopify.com/printify), [DSers](https://apps.shopify.com/dsers), [AutoDS](https://apps.shopify.com/autods), [Zendrop](https://apps.shopify.com/zendrop), [Spocket](https://apps.shopify.com/spocket). Named as examples only; no ranking or endorsement, and prices or shipping charges are not quoted.

## Verify before relying on this

- **Writes.** R1 to R5, R9 and M1 were never run on a store. Run R0 (or M0) first and read back after every write.
- **`freeDeliveryMinimumValue` and discounts.** Assumed to compare the cart after discounts, like price-based rates. Not checked; confirm with a test checkout.
- **Free-shipping discounts.** Whether a free-shipping discount's minimum uses the cart before or after other discounts was not checked here (that is `offers-and-discounts` territory).
- **Transit time in seconds** (`transitTimeMinSeconds`, `transitTimeMaxSeconds`) and how it maps to business days: not checked. Set transit times in the admin.
- **Local delivery and pickup through the API:** not checked. Admin or Sidekick only (R6).
- **Carrier-calculated setup and delivery estimates through the API:** not checked. Admin only (R7, R8).
- **Plan prices, carrier fees and label discounts:** not quoted. Send the merchant to the linked pages.
