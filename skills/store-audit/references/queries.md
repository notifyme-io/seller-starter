# Audit queries, theme greps and fix mutations

The reads behind [checklist.md](checklist.md). **Checked 2026-12.** Queries marked "validated 2026-12-20" were run against a Shopify MCP preview store and returned data. If a query is rejected, trust the live schema (`graphql_schema` on A, the error text on B and C) over this file, and tell the merchant what you could not read.

## Where each query runs

| Surface | How to run reads | How to run writes |
|---|---|---|
| A. Preview store (Shopify MCP) | `graphql_query` with `store` set to the preview domain (never show that domain to the merchant). Load Shopify's `admin-graphql` skill with `use_skill` first. | `graphql_mutation` after a yes (G1, G2). Load `editing-themes` before any theme change. |
| B. Hosted connector | The connector's named actions first (products, collections, inventory, analytics). Raw Admin API fallback for shop settings, pages, menus and policies, with a confirmation before each call. | One item at a time: write, read back, log (G4). |
| C. Shopify AI Toolkit | `shopify store execute` (check `shopify store execute --help` for how to pass the query and variables). The merchant signs in with `shopify store auth` and only the scopes the audit needs. | `--allow-mutations` only for a write the merchant approved. |
| D. No Shopify tools | Public fetch (Q11) and PSI (Q12). | None: Sidekick prompts or admin paths. |

Scopes an audit usually needs on C (names from Shopify's access scope list; verify before relying on this): `read_products`, `read_online_store_pages`, `read_online_store_navigation`, `read_themes`, `read_legal_policies`, `read_files`. Ask only for what you will use.

## Q1. Shop readiness (validated 2026-12-20)

```graphql
query AuditShop {
  shop {
    name email contactEmail description currencyCode ianaTimezone
    setupRequired checkoutApiSupported
    taxesIncluded taxShipping
    shipsToCountries
    countriesInShippingZones { countryCodes includeRestOfWorld }
    marketingSmsConsentEnabledAtCheckout
    primaryDomain { host url sslEnabled }
    myshopifyDomain
    plan { partnerDevelopment shopifyPlus publicDisplayName }
    paymentSettings { supportedDigitalWallets }
    enabledPresentmentCurrencies
    features { storefront }
    resourceLimits { maxProductVariants }
    alerts { description action { title url } }
    shopAddress { city province countryCodeV2 }
    customerAccountsV2 { customerAccountsVersion loginRequiredAtCheckout }
  }
}
```

Used by TR1, TR2, TR3, PY2, PY3, PY4, SH1, SH2, LG6, SE3, AG3. Notes:
- On a preview store `email` and `contactEmail` are placeholders ending in `@previewstore.invalid` and `setupRequired` is false.
- `myshopifyDomain` is for your own reasoning only. Never print it in a report or chat on surface A (it acts like a password for an unsaved store). Use `name` as the store label.
- `paymentSettings` does not prove a payment provider is active. PY3 needs the merchant to confirm.
- `customerAccountsV2.loginRequiredAtCheckout` true means shoppers must log in to check out: also used by sales-funnel-doctor.
- Shipping system (SH1, AG3): add `features { marketDrivenShipping }` next to `features { storefront }`. It needs API version 2026-07 or later and was not part of the 2026-12-20 validation run (`shipping-setup` ran it on a preview store on 2026-12-21, where it returned true). If it is rejected, remove it, run the rest, and mark the shipping system unknown. When it is true, the store uses shipping options by market and `countriesInShippingZones` may not match what checkout offers: hand off to `shipping-setup`.

## Q2. Active products, paged (validated 2026-12-20)

```graphql
query AuditProducts($first: Int!, $after: String) {
  products(first: $first, after: $after, query: "status:active", sortKey: TITLE) {
    pageInfo { hasNextPage endCursor }
    nodes {
      id handle title status descriptionHtml productType vendor tags
      totalInventory tracksInventory hasOnlyDefaultVariant
      onlineStoreUrl onlineStorePreviewUrl requiresSellingPlan isGiftCard
      category { id fullName }
      seo { title description }
      options { name values }
      mediaCount { count }
      media(first: 10) { nodes { id alt mediaContentType ... on MediaImage { image { url width height } } } }
      variants(first: 50) { nodes { id title sku price compareAtPrice inventoryQuantity inventoryPolicy availableForSale barcodes(first: 5) { nodes { type value } } selectedOptions { name value } } }
      resourcePublicationsV2(first: 10) { nodes { isPublished publication { name } } }
    }
  }
}
```

Variables: `{"first": 25}`, then `{"first": 25, "after": "<endCursor>"}` until `hasNextPage` is false. Keep pages small; nested connections count toward the query cost. Used by every PD, IM, SE1, SE2, TR8, TR11, AG6, MC check.

Field notes (verified 2026-12-20):
- `ProductVariant.barcode` is deprecated and the Shopify MCP refuses any operation that selects it. Use `barcodes(first: 5) { nodes { type value } }`. `BarcodeType` values: ASIN, EAN, GTIN, ISBN, NS_PID, UPC.
- `onlineStoreUrl` is null on a password-locked preview store. Use `onlineStorePreviewUrl` there.
- Sold out (PD9) means `tracksInventory` true AND every variant `availableForSale` false. The filter `inventory_total:<=0` also returns untracked products that are still buyable.
- Description length: strip tags from `descriptionHtml` before counting.

## Q3. Counts (validated 2026-12-20)

```graphql
query AuditCounts {
  active: productsCount(query: "status:active") { count precision }
  draft: productsCount(query: "status:draft") { count precision }
  unpublished: productsCount(query: "published_status:unpublished") { count precision }
}
```

Use counts for the report header and to decide how many pages of Q2 to read. If `precision` is not `EXACT`, say "about".

Search filters seen on the test store (2026-12-20):
- Accepted: `status:active`, `published_status:unpublished`, `inventory_total:>5`.
- `media_type:none` returns an "invalid_field" search warning. Do not use it.
- `product_publication_status:<app id>-rejected` and `-needs_action` were silently ignored: every product came back, even for a made-up app id, with no warning. Do not use them to find rejected products (AG5).

## Q4. Channels and publications (validated 2026-12-20)

```graphql
query AuditChannels {
  publications(first: 20) { nodes { id name autoPublish } }
}
```

`publications` lists the sales channels that are installed (on the test store: Online Store, Point of Sale, Shop). A channel that is not in the list (for example "Google & YouTube" or "Facebook & Instagram") is most likely not installed. Ask the merchant to confirm in Settings > Apps and sales channels before you score it as missing. Used by AG4, MC3, TK1.

Do not use `availableChannelApps`: it does not exist on `QueryRoot` (error on 2026-12-20). `channels` exists but returned an empty list on the preview store, so it cannot tell you what is installed.

Not available: `channelApprovalSignals` does not exist on `Shop`. The real field is `merchantApprovalSignals { identityVerified verifiedByShopify verifiedByShopifyTier }`, which needs the `read_merchant_approval_signals` scope (denied on the preview MCP, 2026-12-20). Skip it unless your surface grants that scope.

## Q5. Pages (validated 2026-12-20)

```graphql
query AuditPages {
  pages(first: 50) { nodes { id title handle isPublished bodySummary } }
}
```

Used by TR2 (contact), TR9 (FAQ or shipping info), TR10 (about), TR11 (claims in page text), PD12.

## Q6. Menus (validated 2026-12-20)

```graphql
query AuditMenus {
  menus(first: 10) {
    nodes { id handle title items { title type url resourceId items { title type url } } }
  }
}
```

The footer menu (often handle `footer`) shows whether policy, contact and about links exist (LG5, TR2, TR10). Items with a `resourceId` are checked against product and page status (PD12).

## Q7. Collections (validated 2026-12-20)

```graphql
query AuditCollections {
  collections(first: 20) {
    nodes { id handle title descriptionHtml seo { title description } productsCount { count } image { altText } }
  }
}
```

Used to pick the collection page for screenshots and PSI, and to flag empty collections linked from menus.

## Q8. Theme (surface A: `theme_bash`, read-only greps)

```graphql
query AuditThemes {
  themes(first: 10, roles: [MAIN]) { nodes { id name role } }
}
```

Then, in one `theme_bash` call (the tool is rate-limited, so batch reads):

```bash
ls && ls blocks snippets templates layout 2>/dev/null | head -80
grep -n "<html" layout/theme.liquid
grep -rn "canonical\|structured_data\|noindex\|ld+json" layout snippets | head -40
grep -rln "payment_button\|dynamic_checkout" . | head -20
grep -rn "font" config/settings_data.json | head -30
grep -rlniE "countdown|timer|people are viewing|only .* left" templates snippets blocks sections 2>/dev/null | head -20
grep -rniwE "reviews?|rating|judgeme|stamped|loox|yotpo|okendo" templates blocks snippets sections 2>/dev/null | head -20
```

Read each hit in context before you score it. The countdown grep is limited to theme template folders because `assets/` and `locales/` hold library code and translation strings that match without showing anything to shoppers. The review grep uses whole words (`-w`) because a plain `review` also matches `preview_image`, which every theme has.

Seen on the test store theme (2026-12-20): it uses `blocks/` and has no `sections/` folder; `layout/theme.liquid` sets `<html lang="{{ request.locale.iso_code }}">`; `snippets/meta-tags.liquid` holds the canonical tag and `{{ product | structured_data }}`; the theme ships `AGENTS.md` and `DESIGN.md`, which describe how it wants to be edited. Other themes differ: grep, do not assume.

On C: `shopify theme pull` into a temporary folder, then run the same greps locally. On B: the connector can read theme files; on D: read the page HTML instead.

Screenshots on A: `theme_screenshot` with `viewport: "both"` for `/`, `/products/<handle>` and `/collections/all`.

## Q9. Legal policies (surfaces B and C)

```graphql
query AuditPolicies {
  shop { shopPolicies { type title body url updatedAt } }
}
```

Needs `read_legal_policies`. On the Shopify MCP preview store this scope was denied (2026-12-20): on A, ask the merchant or have them open Settings > Policies. `ShopPolicyType` values: CONTACT_INFORMATION, LEGAL_NOTICE, PRIVACY_POLICY, REFUND_POLICY, SHIPPING_POLICY, SUBSCRIPTION_POLICY, TERMS_OF_SALE, TERMS_OF_SERVICE. Strip tags from `body` before counting length.

Also scope-blocked on the preview MCP (2026-12-20), so do not plan on them there:
- `locations` (needs `read_locations` or `read_markets_home`).
- `webPixel` (needs `read_pixels`, and returns only the calling app's own pixel anyway).
- `shopifyqlQuery` (needs `read_reports` plus protected customer data access; used by sales-funnel-doctor on C).

## Q10. Redirects (validated 2026-12-20)

```graphql
query AuditRedirects {
  urlRedirects(first: 5) { nodes { id path target } }
}
```

Context only (for example after products were deleted or renamed). Not scored.

## Q11. Public fetch (surface D, or any surface with web access on a public store)

Only the merchant's own store, lightly, with pauses between requests:

- `https://<store>/` (password redirect, meta description, H1, canonical, JSON-LD, html lang, scripts, footer links)
- `https://<store>/products.json?limit=250&page=1` (max 250 per page; may be disabled)
- `https://<store>/products/<handle>` and `/products/<handle>.js` (variant availability, `?variant=` behaviour)
- `https://<store>/collections/all`
- `/policies/refund-policy`, `/policies/privacy-policy`, `/policies/terms-of-service`, `/policies/shipping-policy`
- `/pages/about`, `/pages/contact` (handles vary: follow footer links instead of guessing)
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/agents.md`

A password-protected store returns the password page for all of these.

## Q12. PageSpeed Insights

```
GET https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<page>&strategy=mobile&category=performance&category=accessibility
```

Repeat with `strategy=desktop`. 3 runs per URL and strategy, keep every run and the median. Read `lighthouseResult.categories.performance.score` and `accessibility.score` (0 to 1, multiply by 100), `lighthouseResult.audits["largest-contentful-paint"].numericValue` (ms), and `loadingExperience` (CrUX field data; often missing for new stores). A key is optional for a few calls and needed for volume. Source: https://developers.google.com/speed/docs/insights/v5/get-started (checked 2026-12). If you cannot call it, ask the merchant to run https://pagespeed.web.dev/ three times and share the scores.

## Fix mutations (looked up 2026-12-20, not run)

Always: dry run with old value, new value and source (G1), a yes (G2), then write, read back, log (G4). If a write fails after sending, do not resend: read the record and report.

**Product fields** (PD4, PD5, PD2, PD3, SE1, SE2):

```graphql
mutation FixProduct($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id title productType vendor seo { title description } category { id fullName } }
    userErrors { field message }
  }
}
```

`ProductUpdateInput` takes `id` plus only the fields you change: `category`, `descriptionHtml`, `productType`, `vendor`, `tags`, `seo { title description }`, `metafields`, `status`. Traps:
- `tags` replaces the whole list.
- `seo` replaces both fields: sending `seo: { title }` alone cleared an existing meta description (found by `product-page-optimizer`, 2026-12-21). Always send both `title` and `description`, using the current value for the one you are not changing.
- Description rewrites (PD2, PD3) belong to `product-page-optimizer`; the audit writes `descriptionHtml` only when that skill is not in use and the merchant approved the exact text.

**Image alt text** (IM3), with the MediaImage id from Q2:

```graphql
mutation FixAlt($files: [FileUpdateInput!]!) {
  fileUpdate(files: $files) {
    files { id alt }
    userErrors { field message }
  }
}
```

Variables: `{"files": [{"id": "gid://shopify/MediaImage/...", "alt": "..."}]}`.

**Variants** (PD6 barcodes the merchant supplied):

```graphql
mutation FixVariants($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkUpdate(productId: $productId, variants: $variants, allowPartialUpdates: false) {
    productVariants { id price compareAtPrice barcodes(first: 5) { nodes { type value } } }
    userErrors { field message }
  }
}
```

Barcodes are written as `barcodes: [{type: GTIN, value: "..."}]` (`BarcodeInput`). Price and compare-at changes (PD1, PD11) go to `pricing-strategy`, which uses the same mutation with a yes per item (G8).

**Policies** (LG1 to LG4, B and C only): `shopPolicyUpdate(shopPolicy: {type, body})`. Per-item yes, "not legal advice". On A it may be scope-blocked like the read.

**Option renames** (PD7): `productOptionUpdate(productId, option: {id, name}, optionValuesToUpdate: [{id, name}])`, with `variantStrategy` left unset so no variants are created or deleted. It needs the option and value ids, so read `options { id name optionValues { id name } }` first (Q2 reads only names). Validated by `product-page-optimizer` on 2026-12-21 (its `references/queries.md`, W2).

**Pages, menus, collections:** look the mutation up with `graphql_schema` (A) or the docs (C) right before use; this file does not pin them.

**Theme edits** (TR5, TR6, PY4, SE4 to SE10, CV1): A only, through `theme_bash` then `theme_commit` after before/after screenshots and a yes. A preview store commit changes its live theme at once and has no undo.
