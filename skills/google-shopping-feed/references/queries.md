# Feed queries and fix mutations

**Checked 2026-12.** Queries marked "validated 2026-12-20" come from the `store-audit` skill's query file, where they were run against a Shopify MCP preview store and returned data. The others were not run; check them with `graphql_schema` (surface A) or the error text (B, C) before relying on them. If a query is rejected, trust the live schema over this file and tell the merchant what you could not read.

How each surface runs reads and writes is in [surfaces.md](surfaces.md). On A, load Shopify's `admin-graphql` skill with `use_skill` before the first query, and never print the store's domain.

**What no Shopify read can tell you:** which products Google approved or rejected, Merchant Center account status, shipping profiles on the preview MCP, and whether the channel's contact-info box was ticked. Ask the merchant for a screenshot or a paste of the channel and Merchant Center issue lists.

## F1. Store readiness (subset of store-audit Q1, validated 2026-12-20)

```graphql
query FeedShop {
  shop {
    name currencyCode
    shipsToCountries
    countriesInShippingZones { countryCodes includeRestOfWorld }
    primaryDomain { host url sslEnabled }
    enabledPresentmentCurrencies
    shopAddress { countryCodeV2 }
    alerts { description action { title url } }
  }
}
```

Use it for: target country has a shipping zone, store currency matches the target country, the domain Google will claim. `paymentSettings` does not prove a payment provider is active, so ask the merchant. Password protection (private mode) is not readable here: on A the preview store is always locked; on B, C and D try to open the public product page.

## F2. Products for the feed (subset of store-audit Q2, validated 2026-12-20)

```graphql
query FeedProducts($first: Int!, $after: String) {
  products(first: $first, after: $after, query: "status:active", sortKey: TITLE) {
    pageInfo { hasNextPage endCursor }
    nodes {
      id handle title descriptionHtml productType vendor
      tracksInventory hasOnlyDefaultVariant requiresSellingPlan
      onlineStoreUrl onlineStorePreviewUrl
      category { id fullName }
      options { name values }
      media(first: 5) { nodes { id alt mediaContentType ... on MediaImage { image { url width height } } } }
      variants(first: 50) { nodes { id title sku price compareAtPrice inventoryPolicy availableForSale barcodes(first: 5) { nodes { type value } } selectedOptions { name value } } }
      resourcePublicationsV2(first: 10) { nodes { isPublished publication { name } } }
    }
  }
}
```

Variables `{"first": 25}`, then pass `after` until `hasNextPage` is false. Field notes (from store-audit, 2026-12-20):

- `ProductVariant.barcode` is deprecated and the Shopify MCP refuses any query that selects it. Use `barcodes(first: 5) { nodes { type value } }`. `BarcodeType` values: ASIN, EAN, GTIN, ISBN, NS_PID, UPC.
- `onlineStoreUrl` is null on a password-locked preview store. Use `onlineStorePreviewUrl` there.
- Sold out means `tracksInventory` true and every variant `availableForSale` false. The search filter `inventory_total:<=0` also returns untracked products that can still be bought.
- `resourcePublicationsV2` shows whether a product is published to "Online Store" and to "Google & YouTube" (only if the channel is installed).
- Strip tags from `descriptionHtml` before judging length.

What to compute per product: the checks in Step 3 of the skill (description present, first image size, image count, vendor present, category is set, option names in English, barcode format and check digit, published to both channels, availability, preorder).

## F3. Category search (store-audit, validated 2026-12-20)

```graphql
query FindCategory($search: String!) {
  taxonomy { categories(first: 10, search: $search) { nodes { id fullName isLeaf } } }
}
```

Variables: `{"search": "candles"}` (use the merchant's own word for the product). Offer the leaf categories (`isLeaf: true`) that fit, with their full names, and let the merchant choose.

## F4. Google fields stored by the channel (not validated)

```graphql
query GoogleFields($id: ID!) {
  product(id: $id) {
    metafields(first: 20, namespace: "mm-google-shopping") { nodes { key type value } }
    variants(first: 10) { nodes { id title metafields(first: 20, namespace: "mm-google-shopping") { nodes { key type value } } } }
  }
}
```

Shopify says Google data entered in the channel (age group, gender and similar) is stored in this namespace ([channel mapping](https://help.shopify.com/en/manual/online-sales-channels/channel-mapping), checked 2026-12). The key names are not documented on that page. Read them from a product the merchant already filled in, and prefer the channel's bulk editor for writes. Do not create new keys in this namespace by guessing.

## F5. Is the channel installed? (store-audit Q4, validated 2026-12-20)

```graphql
query FeedChannels {
  publications(first: 20) { nodes { id name autoPublish } }
}
```

If no publication is named like "Google & YouTube", the channel is most likely not installed. Ask the merchant to confirm in Settings > Apps and sales channels. Do not use `availableChannelApps` (does not exist) or `channels` (empty on the preview store).

## F6. Policies in the footer and contact (store-audit Q5 and Q6, validated 2026-12-20)

```graphql
query FeedFooterAndPages {
  menus(first: 10) { nodes { handle title items { title type url resourceId } } }
  pages(first: 50) { nodes { title handle isPublished } }
}
```

Google & YouTube needs the refund policy and terms of service linked in the footer menu with the **Policies** link type, not as custom page links ([requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements), checked 2026-12). In the menu items look at `type` for the policy entries (the exact enum value for a policy link is not pinned here: read it, do not assume). A published contact page or a visible email or phone covers the contact requirement. Legal policy bodies (`shop { shopPolicies { ... } }`) are scope-blocked on the preview MCP; on B and C they can be read.

## Fix mutations (looked up 2026-12-20 in store-audit, not run here)

Always: dry run with old value, new value and the source of the new value (G1), a yes that names the products (G2), then write one product at a time, read it back, log (G4). If a write fails after sending, do not resend: read the record and report.

**Vendor (brand), category, product type, description:**

```graphql
mutation FixProduct($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id vendor productType category { id fullName } }
    userErrors { field message }
  }
}
```

Variables example: `{"product": {"id": "gid://shopify/Product/...", "category": "<taxonomy category id from F3>"}}`. Send only the fields you change. `tags` replaces the whole list, so leave it out.

**Barcodes the merchant supplied:**

```graphql
mutation FixBarcodes($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkUpdate(productId: $productId, variants: $variants, allowPartialUpdates: false) {
    productVariants { id barcodes(first: 5) { nodes { type value } } }
    userErrors { field message }
  }
}
```

Variables example: `{"productId": "gid://shopify/Product/...", "variants": [{"id": "gid://shopify/ProductVariant/...", "barcodes": [{"type": "GTIN", "value": "<number the merchant gave>"}]}]}`. Check the check digit first (see [feed-attributes.md](feed-attributes.md)). Never write a number the merchant did not supply.

**Publishing a product to Online Store or Google & YouTube, renaming options to English:** look the mutation up with `graphql_schema` (A) or the docs (C) right before use (for example `publishablePublish`, `productOptionUpdate`); this file does not pin them. Publishing is a change to a record the merchant must name (G2).

**Not done by the agent:** Merchant Center settings, MPN, `identifier_exists`, apparel fields and channel mapping changes go through the channel UI or bulk editor by the merchant, or a Sidekick prompt.
