# AI shopping visibility checks (AV1 to AV22)

Each check lists why it matters, how to detect it per surface, the pass rule, who fixes it and the source. Surfaces: A preview store, B hosted connector, C AI Toolkit, D public fetch only, E Sidekick. "H" means the merchant looks in the admin and tells you. "G" means the product read below.

Shopify's own Agentic channel is the authority. These checks only mirror it so you can find and fix problems across the whole catalog. When the admin disagrees with this file, follow the admin.

Overlap with `store-audit` (its `references/checklist.md`): reuse PD4 (category), PD6 (barcodes), PD7 (option names), IM1 to IM3 (images), SE9 (product JSON-LD), AG1 to AG7 and MC1 to MC3 if it already ran. Its AG notes now match the facts below; this file has the fuller per-product detail.

Run order: AV1 to AV6 (blockers), then AV7 to AV16 per product, then AV17 to AV22.

## The product read (G)

Assembled from store-audit's Q2 (validated against a live preview store 2026-12-20). The `seoHidden` and `rating` metafield lines were added here and were not live-tested: on A, check them with `graphql_schema` first, and drop them if rejected.

```graphql
query AVProducts($first: Int!, $after: String) {
  products(first: $first, after: $after, query: "status:active") {
    pageInfo { hasNextPage endCursor }
    nodes {
      id title handle status productType vendor tags
      descriptionHtml
      category { id fullName }
      options { name values }
      mediaCount { count }
      media(first: 10) { nodes { id alt mediaContentType } }
      variants(first: 50) { nodes { id title price compareAtPrice requiresComponents barcodes(first: 5) { nodes { type value } } selectedOptions { name value } } }
      requiresSellingPlan
      seo { title description }
      seoHidden: metafield(namespace: "seo", key: "hidden") { value }
      rating: metafield(namespace: "reviews", key: "rating") { value }
      ratingCount: metafield(namespace: "reviews", key: "rating_count") { value }
      resourcePublicationsV2(first: 10) { nodes { isPublished publication { name } } }
    }
  }
}
```

Variables `{"first": 25}`, then page with `after` until `hasNextPage` is false. Field notes from store-audit (2026-12-20): `ProductVariant.barcode` is deprecated and refused by the Shopify MCP, use `barcodes`; strip tags from `descriptionHtml` before counting words. `requiresComponents` (bundle parent) is from the Admin schema and was not live-tested here.

On D, read the same facts from the public product page and its JSON-LD; mark anything not visible as `unknown`.

## Blockers (AV1 to AV6)

### AV1. Plan and password
- Why: Shopify Catalog needs the Starter plan or higher and a store that is not password protected.
- Detect: A: always fails (preview stores are password-locked), mark `na (preview)` and plan for launch. B, C: shop plan from the connector if available, else H. D: a password page at `/`.
- Pass: ok = eligible plan and no password. bad = either fails.
- Fix: merchant (G5).
- Source: https://help.shopify.com/en/manual/shopify-catalog/requirements (checked 2026-12).

### AV2. Required policies
- Why: every agentic storefront channel needs the Terms of service, Privacy policy and Return and refund policy completed in Settings > Policies.
- Detect: B, C: policy read if the scope allows; A: scope denied, ask; D: fetch `/policies/refund-policy`, `/policies/privacy-policy`, `/policies/terms-of-service`.
- Pass: ok = all 3 present and filled in. bad = any missing.
- Fix: draft with a yes per policy, "not legal advice" (G11), or the merchant uses Shopify's templates. Route to `policies-and-compliance`.
- Source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts (checked 2026-12).

### AV3. Agentic channel and Catalog status
- Why: the merchant must agree to the Agentic Storefronts Supplemental Terms (https://shopify.com/legal/terms-agentic-storefronts), and Catalog can show a store-level ineligibility message.
- Detect: H: Sales channels > Agentic (admin.shopify.com/apps/agentic; it is not in the Settings > Sales channels list). Read the message next to Sources > Shopify Catalog. Messages cover: plan, requirements not met, account standing ("strong history of legitimate orders"), password protected, B2B only, locked, restricted, development mode, opted out.
- Pass: ok = terms accepted and no message. bad = a message (quote it).
- Fix: merchant. Account standing improves with genuine orders, prompt fulfilment, low chargebacks, paid invoices, verified email, two-step authentication and identity verification. Never suggest fake orders.
- Source: requirements page above; https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home (checked 2026-12).

### AV4. Excluded categories and channel prohibited products
- Why: Shopify classifies each product from its information (this can differ from the category set in the admin) and leaves some categories out of Catalog entirely: alcohol; tobacco and vaping; CBD and smoking accessories; prescription and medical; weapons and ammunition; recreational and imitation weapons; explosives; science, laboratory and hazardous materials; adult content; sexual health and wellness; bullion, collectible coins and virtual currency; prop money; product add-ons (extended warranties, installation, shipping insurance); finance and insurance; event tickets; live animals; and products classified as Uncategorized. Sensitive images or text can exclude a product too. Each channel can hide more (OpenAI's commerce policy, for example).
- Detect: G `category.fullName` and `productType`, titles; H for the per-product status in the Agentic channel.
- Pass: ok = none affected. warn = products with no category or a vague title and description (at risk of Uncategorized). bad = products in an excluded category (report, cannot be fixed by data).
- Fix: set a standard category and a clear title and description (batch yes). Excluded goods: tell the merchant plainly they will not appear through Catalog.
- Source: requirements page above; https://openai.com/policies/commerce-policies (checked 2026-12).

### AV5. Product basics
- Why: Catalog needs a title, at least 1 image, a price above 0, a product URL, publication to Online Store, Hydrogen or Headless, and a product that is not Unlisted or hidden from search engines. B2B-only products are excluded.
- Detect: G: `status`, `mediaCount`, variant `price`, `resourcePublicationsV2`, `seoHidden`. D: product page loads and is not `noindex`.
- Pass: ok = all active products meet it. bad = any fail (count them).
- Fix: data after a yes; publishing and status changes after a yes per batch. Note: Unlisted status or `seo.hidden` is the only way to hide a product from every channel including Shop, and it also hides it from Google and the sitemap. Only use it when the merchant asks.
- Source: requirements page and agentic-home page above (checked 2026-12).

### AV6. Selling countries
- Why: ChatGPT and Microsoft Copilot need the store to sell to US customers (the store can be based anywhere). Google AI Mode and Gemini agentic checkout needs the US, Canada or Australia (outside them, Google can still refer shoppers to the store through Merchant Center). Meta needs a country where Muse is available.
- Detect: B, C: Markets and shipping zones if readable; else H.
- Pass: ok = matches the channels the merchant wants. na = the merchant does not want those channels.
- Fix: merchant; route to `international-selling` and `shipping-setup`.
- Source: [channel-requirements.md](channel-requirements.md).

## Listing completeness, per product (AV7 to AV12)

These mirror the checklist on each product card in the Catalog search preview. Shopify does not publish pass thresholds for description length, image count or reviews, so report counts and compare products with each other; never state a target as if it came from Shopify.

### AV7. Description
- Detect: G: word count of `descriptionHtml` with tags stripped. Also check that legal disclosures, if any, sit in the first 6,000 characters.
- Pass: ok = a real description with the facts shoppers ask about. warn = short compared with the store's other products, or a copy of supplier text. bad = empty.
- Fix: add missing facts from confirmed facts only, yes per item (G7); full rewrites go to `product-page-optimizer`. If the mapping page sends a metafield as the description, edit that source.
- Source: agentic-home page; https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt (checked 2026-12).

### AV8. Images and media
- Detect: G `mediaCount`, `media.alt`.
- Pass: ok = several images with alt text. warn = 1 image, or no alt text. bad = none (also fails AV5).
- Fix: alt text batch yes; real photos are the merchant's (`product-photos`). Never generate fake product photos.
- Source: agentic-home page (checked 2026-12).

### AV9. Variant and option values
- Detect: G `options`, only for products with more than 1 option. Flag values of up to 3 uppercase letters, digits or hyphens (regex `^[A-Z0-9-]{1,3}$`) on options that are not measurements (size, weight and similar are exempt).
- Pass: ok = descriptive values. warn = coded values (list them).
- Fix: rename values after a batch yes, using names the merchant confirms ("MB" to "Midnight blue"). Do not touch size values.
- Source: agentic-home page (checked 2026-12).

### AV10. Product reviews
- Detect: G `rating` and `ratingCount` metafields if a reviews app writes them (not every app does; the Shopify page does not say where Catalog reads ratings from). H: the checklist in the preview.
- Pass: report-only. ok = reviews present. warn = none.
- Fix: collect real reviews from buyers (`reviews-and-social-proof`). Never write, buy or import fake reviews (G7).
- Source: agentic-home page (checked 2026-12).

### AV11. Price competitiveness and honest list price
- Detect: H: the preview compares the price with the lowest Catalog price for the same product in the same currency; it passes when no more than 15% higher. G: `compareAtPrice` on variants.
- Pass: report-only for price. warn = a compare-at price the merchant cannot show was a real past price.
- Fix: price decisions go to `pricing-strategy`. Compare-at prices are sent to Catalog as `list_price` when chosen on the mapping page and may show struck through, so they must be honest (G8, yes per item).
- Source: agentic-home page; https://help.shopify.com/en/manual/shopify-catalog/mapping (checked 2026-12).

### AV12. Shop policies (all 4)
- Detect: as AV2, plus the shipping policy.
- Pass: ok = refund, shipping, privacy and terms present. warn = shipping policy missing (allowed to join, but the checklist marks it).
- Fix: as AV2.
- Source: agentic-home page (checked 2026-12).

## Catalog data quality (AV13 to AV16)

Shopify lists the fields Catalog considers: title, description, images, product type, vendor, collections, tags, barcode (ISBN, UPC, GTIN), variants and option names, plus complete policies and the knowledge base. Source: https://help.shopify.com/en/manual/shopify-catalog/optimizing-products (checked 2026-12).

### AV13. Category, type, vendor, tags
- Detect: G `category`, `productType`, `vendor`, `tags`. Category cannot be remapped on the Catalog mapping page, so it must be right on the product.
- Pass: ok = category set and specific, vendor is the real brand. warn = category missing or too broad, vendor is the store name on resold brands.
- Fix: batch yes (store-audit PD4 query and mutation).

### AV14. Barcodes (GTIN, UPC, EAN, ISBN)
- Detect: G variant `barcodes`. Ask whether the products have manufacturer barcodes.
- Pass: ok = real barcodes on branded goods. na = handmade or own-make goods with no barcode (say so; do not buy or invent one for this skill). warn = branded goods without barcodes.
- Fix: the merchant supplies values from packaging or the manufacturer; write with a yes per item (store-audit `productVariantsBulkUpdate`). Never generate a barcode.

### AV15. Shipping Catalog can share
- Why: Catalog shares flat, price-based and weight-based rates (at most 2 per variant, cheapest and fastest), and delivery dates when automated delivery dates are on. Carrier-calculated and app rates, local pickup and local delivery are not shared.
- Detect: H: Settings > Shipping and delivery.
- Pass: report-only. warn = only carrier-calculated or app rates.
- Fix: merchant decision; route to `shipping-setup`.
- Source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products (checked 2026-12).

### AV16. Direct-checkout limits known
- Why: Google, Copilot and Meta agentic checkout do not support subscription-only products, bundles, customizable products (line item properties), B2B-only products, local delivery or pickup, required customer sign-in, or client-side pixels. These products can still be found; the buyer finishes on the store.
- Detect: G `requiresSellingPlan`, `requiresComponents`; H for customisable products and sign-in settings.
- Pass: report-only, list them so the merchant is not surprised.
- Source: [channel-requirements.md](channel-requirements.md).

## Discovery layer and measurement (AV17 to AV22)

### AV17. agents.md and llms.txt
- Detect: D, B: fetch `/agents.md` and `/llms.txt` on the primary domain (not a locale folder). A: `theme_bash` `ls templates | grep -E 'agents.md|llms'` to see if a custom template overrides the default.
- Pass: ok = served (Shopify serves them by default). warn = a custom template exists and is out of date, or contains contact emails or phone numbers.
- Fix: usually none. See [knowledge-base-and-discovery-files.md](knowledge-base-and-discovery-files.md).
- Source: products page above; https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid (checked 2026-12).

### AV18. Product structured data
- Detect: as store-audit SE9: `{{ product | structured_data }}` in the theme, or JSON-LD `Product` or `ProductGroup` on the public page with price and availability.
- Pass: ok = present and matches the page. bad = none.
- Fix: theme edit after a yes (A); Sidekick or theme developer otherwise.
- Source: https://shopify.dev/docs/api/liquid/filters/structured_data (checked 2026-12).

### AV19. robots.txt
- Detect: D: fetch `/robots.txt`; A: `templates/robots.txt.liquid` if present.
- Pass: report-only. warn = rules that block major search or AI crawlers that the merchant did not choose.
- Fix: merchant decision; changes go through `robots.txt.liquid` after a yes. Rules are advisory and do not affect Catalog syndication.
- Source: https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt (checked 2026-12).

### AV20. Knowledge base reviewed
- Detect: H: Sales channels > Agentic > Sources > Knowledge base.
- Pass: ok = facts checked and the correct ones published. warn = unpublished or wrong facts.
- Fix: see [knowledge-base-and-discovery-files.md](knowledge-base-and-discovery-files.md).

### AV21. Merchant Center path for Google
- Detect: as store-audit MC3, plus H: in the Google & YouTube channel, "Automatically sync products" and "Automatically sync shipping information" are on; or a feed provider or manual upload is used.
- Pass: ok = linked and syncing. na = Google is not a target. warn = not set up.
- Fix: merchant (account creation is a human step); route to `google-shopping-feed`.
- Source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google (checked 2026-12).

### AV22. Search preview baseline saved
- Detect: does `seller-starter/ai-visibility-baseline.md` exist with dated queries?
- Pass: ok = saved and re-run on schedule. warn = none yet.
- Fix: run the measurement step in SKILL.md.

## Baseline file format

```markdown
# AI visibility baseline
Store: <store name, never the myshopify domain>
| Date | Country | Query | In the top 10 (count, products) | Closest matches | Failing checklist items |
|---|---|---|---|---|---|
```

Keep the same queries and countries every time so changes are comparable. The preview is directional only.
