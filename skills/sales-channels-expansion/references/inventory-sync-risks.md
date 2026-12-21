# Inventory sync risks across channels

Every connected channel sells from the same Shopify stock. These are the ways that goes wrong, and what to do. Platform facts from Shopify's Help Center, checked 2026-12 (read 2026-12-21); the prevention advice is a judgment, labelled as such.

| Risk | What happens | Prevention |
|---|---|---|
| Inventory not tracked | Shopify does not count stock down, so every channel keeps selling | Turn tracking on for every listed variant (`inventoryItem.tracked`). Read first, list the products, one yes for the batch |
| "Continue selling when out of stock" left on | Channels can take orders at zero stock | Set `inventoryPolicy` to `DENY` unless the product is a real preorder with a ship date (`inventory-and-preorders`) |
| Two connectors for the same marketplace | Listings, stock and orders conflict | Shopify: use only one marketplace connector at a time. Remove the old one before switching (merchant does it) |
| Sync delay on the last units | Two channels sell the last unit before either updates | Judgment: hold a small buffer back from marketplaces for low-stock items, or unpublish an item from marketplaces when stock is very low |
| Sales outside Shopify | A stall sale, a wholesale email order or a gift is invisible to channels | Record every sale in Shopify (POS or a draft order) the same day |
| Pop-up stock in the same location as online stock | Online shoppers buy units that are on the pop-up table | Create a separate location for the pop-up and transfer the units there (POS Pro is needed to track and adjust inventory in POS) |
| TikTok Shop at zero stock | TikTok checks Shopify inventory when an order is placed; if nothing is available, no order is created | Keep stock accurate; this protects you, but a LIVE can sell out fast, so plan stock before going live |
| Refunds and cancels in the channel's seller center | TikTok Shop refunds, returns and cancels are done in TikTok Seller Center; marketplaces handle their own returns (Target Plus handles free returns itself) | Check restocked items are back in Shopify stock after a channel return |
| Bundles and kits | A bundle may show available when one component has run out | Check how each channel reads bundle stock; start with single products on new channels |
| Variants missing on a channel | A channel rejects some variants, so stock and orders differ between channels | Check the channel's rejected items list after publishing |
| Product edits not reaching the channel | Price or title changes show late or not at all | Re-check the channel's product status after big edits; never change prices on traffic channels separately (channel markets rule) |

Sources: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/tiktok/orders ; https://help.shopify.com/en/manual/online-sales-channels/channel-markets ; https://help.shopify.com/en/manual/sell-in-person/getting-started/identify-your-pos-needs

## Read queries (A, B, C)

Variants at risk:

```graphql
query { productVariants(first: 100, query: "inventory_quantity:<3") { nodes { id sku inventoryQuantity inventoryPolicy product { title } inventoryItem { tracked } } } }
```

If the search filter is rejected or seems ignored, read without it and filter the results yourself; never trust a filter that returns every product.

Locations (for pop-ups):

```graphql
query { locations(first: 20) { nodes { id name isActive } } }
```

## Weekly check (add to `weekly-growth-review`)

- Oversells this week, by channel.
- Orders cancelled for stock reasons, by channel.
- Items under the buffer level that are still published on marketplaces.
- Channel returns not yet back in Shopify stock.
