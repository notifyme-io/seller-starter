# Discount limits, scopes and API facts

**Checked 2026-12** (sources read 2026-12-20). Shopify changes these often. If something here does not match what the merchant sees in admin or what the live tools say, trust Shopify.

## Platform limits

| Limit | Value | Source |
|---|---|---|
| Active automatic discounts | At most 25 active or scheduled in the same period, including app discounts | [1], [2] |
| Discount codes on one order | At most 5 product or order codes plus 1 shipping code | [1] |
| Two product discounts on the same cart line | Shopify Plus only. On other plans, BXGY items cannot take other product discounts and the best deal wins | [1] |
| Where combinations work | Online Store, Storefront API and Point of Sale. Not on Facebook, Instagram, Google or other external checkouts | [1] |
| Order of application | Product discounts, then order discounts, then shipping discounts | [1] |
| Two percentage order discounts | Both worked out on the same subtotal (10% plus 20% is 30%) | [1] |
| Changing type or method later | Not possible (for example code to automatic). Create a new discount | [1] |
| $0 or 0% discounts | May not work; use at least 1% or $0.01 | [1] |
| Custom discounts on draft orders | Ignore the combination settings (for example a 100% creator gift draft order). Check the draft order total by eye before the merchant completes it | [1] |
| Specific customers, products and variants per code | At most 100 ("Item entitlements exceeded max number") | [3] |
| Codes per store | 20,000,000 | [3] |
| Discount times | Use the store's time zone set in admin | [3] |
| Deleting and recreating a once-per-customer code | Resets it: past users can use it again | [3] |
| Post-purchase offers | Discount codes do not apply | [3] |
| Gift with purchase (automatic) | The shopper must add every eligible item, including the gift, to the cart | [2] |
| Bulk unique codes | At most 250 per `discountRedeemCodeBulkAdd` call; runs in the background, poll until done | [4] |
| Custom discount logic (Shopify Functions) | Custom apps with Functions run only on Shopify Plus; public apps work on all plans; an app can only use its own Functions | [5] |

## Access scopes

| Task | Scope needed |
|---|---|
| Read discounts (audit, read-back, duplicate check) | `read_discounts` |
| Create, change, switch off, delete discounts | `write_discounts` |
| Look up products, variants, collections for targeting | `read_products` |
| Customer segments for targeting | `read_customers`, `write_customers` (to create segments) |
| Preorder selling plans | `write_products` plus `write_purchase_options` (or `write_own_subscription_contracts`), and a staff account with permission to manage order information |
| Gift cards | Blocked by the Shopify tools (G5). Merchant only, in admin |

Sources: [4], [6], and the access-denied messages observed below.

## What each surface can do (observed and documented)

- **Preview store, Shopify MCP (observed 2026-12-20):** `read_products` and `write_products` worked (products and a collection were created on a throwaway preview test store). Every discount read and write was refused: "Access denied for <field>. Required access: Apps must have `write_discounts` access scope" (or `read_discounts`), and "Nothing was changed". `segmentCreate` needs `write_customers`. `sellingPlanGroupCreate` needs `write_products` plus `write_purchase_options` or `write_own_subscription_contracts`, and the user needs `manage_orders_information`. This may change; try once, and if refused, do not retry.
- **Hosted connector (Claude, documented):** a dedicated action "creates discount codes" for the whole store, some products or a collection, with a minimum purchase, a start date and who can use it. No end date, automatic, BXGY or free shipping action is listed. The raw Admin API fallback officially lists pages, blogs, menus, metafields, markets and translations, so for other discount types it may or may not work: confirm each change and say "results vary" [7]. Other AI apps' connectors differ; check their tool lists.
- **AI Toolkit (documented):** `shopify store auth --store <store>.myshopify.com --scopes read_discounts,write_discounts` (add others as needed), then `shopify store execute --store <store>.myshopify.com --query-file offer.graphql --variable-file vars.json --allow-mutations --json`. Short forms `-q/--query` and `-v/--variables` and a `--version` flag exist [8].
- **Sidekick:** creates discounts from a prompt inside the merchant's admin. Free on every plan (see [surfaces.md](surfaces.md)).

## API facts (Admin GraphQL 2026-10)

Looked up with the schema tool on 2026-12-20. Verify against the live schema before relying on this if the API version has moved on.

| Mutation | Argument name | Input type |
|---|---|---|
| `discountCodeBasicCreate` | `basicCodeDiscount` | `DiscountCodeBasicInput` |
| `discountAutomaticBasicCreate` | `automaticBasicDiscount` | `DiscountAutomaticBasicInput` |
| `discountCodeBxgyCreate` | `bxgyCodeDiscount` | `DiscountCodeBxgyInput` |
| `discountAutomaticBxgyCreate` | `automaticBxgyDiscount` | `DiscountAutomaticBxgyInput` |
| `discountCodeFreeShippingCreate` | `freeShippingCodeDiscount` | `DiscountCodeFreeShippingInput` |
| `discountAutomaticFreeShippingCreate` | `freeShippingAutomaticDiscount` | `DiscountAutomaticFreeShippingInput` |
| `discountRedeemCodeBulkAdd` | `discountId`, `codes` | `[DiscountRedeemCodeInput!]!` (`{code}`) |
| `sellingPlanGroupCreate` | `input`, `resources` | `SellingPlanGroupInput`, `SellingPlanGroupResourceInput` |
| `segmentCreate` | `name`, `query` | strings |

Details that trip agents up:
- `context` (who can use it) replaced `customerSelection`. It takes exactly one of `all` (the only value is `"ALL"`), `customers`, `customerSegments` or `markets`. Automatic discounts accept `context` too.
- Code basic discounts take `appliesOncePerCustomer`, `code`, `combinesWith`, `context`, `customerGets`, `endsAt`, `minimumRequirement`, `recurringCycleLimit`, `startsAt`, `tags`, `title`, `usageLimit`. Automatic basic takes the same minus `code`, `usageLimit` and `appliesOncePerCustomer`.
- Discount percentages are 0 to 1. Money is a decimal string. Minimum quantities and BXGY quantities are UnsignedInt64 strings.
- `usesPerOrderLimit` is a string on automatic BXGY and a number on code BXGY.
- `combinesWith` has `productDiscounts`, `orderDiscounts`, `shippingDiscounts`, plus a Plus-only setting for same-line product stacking.
- Selling plan deposit percentages appear to be 0 to 100 (Shopify's pricing-policy examples use 25 for 25%). Verify before relying on this.
- Create results: code mutations return `codeDiscountNode { id }`, automatic ones `automaticDiscountNode { id }`, both with `userErrors { field message code }`.
- Read: `codeDiscountNodeByCode(code:)`, `discountNode(id:)`, `discountNodes(first:, after:, query:)` with filters such as `status:active,scheduled`, `method:automatic`, `type:bxgy`, `type:free_shipping`, `tag:<tag>`, `ends_at`; `discountNodesCount(query:) { count precision }`; `discountRedeemCodeBulkCreation(id:)`.
- Bundles: the Shopify MCP refuses `productBundleCreate`, and Shopify's agent guidance says never to create bundle products (the creating app becomes the owner and the merchant can lose edit access). Route to the Shopify Bundles app.

## Sources

1. Discount combinations: https://help.shopify.com/en/manual/discounts/discount-combinations (checked 2026-12)
2. Automatic discounts: https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts (checked 2026-12)
3. Discount codes: https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes (checked 2026-12)
4. `discountRedeemCodeBulkAdd`: https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd (checked 2026-12)
5. Shopify Functions: https://shopify.dev/docs/api/functions (checked 2026-12)
6. Admin GraphQL reference (mutation and input type pages): https://shopify.dev/docs/api/admin-graphql/latest (checked 2026-12), plus live schema lookups on a preview store, 2026-12-20
7. Shopify connector for Claude: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude (checked 2026-12)
8. Shopify CLI `store execute`: https://shopify.dev/docs/api/shopify-cli/store/store-execute (checked 2026-12)
