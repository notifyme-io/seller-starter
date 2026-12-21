# Structured data checks

Structured data is a block of code (usually JSON-LD inside `<script type="application/ld+json">`) that tells search engines and shopping tools facts about a page in a fixed format: product name, price, currency, availability, images, and for posts the headline and date. It can make a page eligible for richer results; it does not guarantee them. Checked 2026-12-21.

Sources: https://shopify.dev/docs/api/liquid/filters/structured_data ; https://developers.google.com/search/docs/appearance/structured-data/product ; https://support.google.com/webmasters/answer/7445569 (Rich Results Test) ; https://validator.schema.org (Schema Markup Validator) ; https://help.shopify.com/en/manual/promoting-marketing/seo/frequently-asked-questions

## 1. What Shopify themes already output

- The Liquid filter `structured_data` turns a product into a schema.org `Product` (no variants) or `ProductGroup` (one or more variants), and an article into an `Article`. It takes no settings: its output changes when the product or article is edited in the admin.
- Many current themes place it in the product section or a meta-tags snippet. If `store-audit` ran, SE9 (product) and SE10 (Organization or WebSite on home) already record what was found.
- So for most new stores the job is **checking**, not writing code.

Google has two product result types: **product snippets** (pages about a product, such as reviews) and **merchant listings** (pages where the shopper can buy). A store's product pages are the second kind. Google also says a Merchant Center feed and structured data work together; the feed belongs to `google-shopping-feed`.

## 2. How to check

| Surface | How |
|---|---|
| A | `theme_bash`: `grep -rn "structured_data\|application/ld+json" sections snippets layout templates blocks`. Read each hit in context. The store is locked, so live tests wait until launch |
| B, C | Theme read (B) or `shopify theme pull` into a temporary folder (C), same grep; plus the live test below if the store is public |
| D, E | Fetch a public product page and parse every `application/ld+json` block, or ask the merchant to run the Rich Results Test |

Live test on a public store (no Search Console needed): open https://search.google.com/test/rich-results, paste one product URL and one blog post URL, and read the detected items, errors and warnings. https://validator.schema.org checks general schema.org validity. After Search Console is set up, URL Inspection shows what Google itself rendered.

## 3. What to look for

| Check | Pass | If not |
|---|---|---|
| Product markup present on product pages | `Product` or `ProductGroup` detected | Theme edit to add `{{ product \| structured_data }}` inside a JSON-LD script tag in the product section (a yes, before/after screenshots) |
| Price, currency and availability match the page | Same values a shopper sees | Usually a theme or app outputting stale or hard-coded values: report it and find the source |
| Images present | At least one product image URL | Add product images (`product-photos`) |
| Only one product block, or several that agree | No conflicting prices or availability | Two sources (theme plus an SEO or reviews app) can both add markup. Turn one off in the app or theme settings (a yes per change). Conflicting values are the problem to fix (judgment) |
| Article markup on posts | `Article` detected | Same filter on the article template |
| Organization or WebSite on home | Present | Optional on a new store; a theme edit only if the merchant wants it |
| Errors in the Rich Results Test | None | Fix errors first; warnings for optional fields (for example missing brand or GTIN) are fine to leave if the store does not have that data |

## 4. What never to add

- **Review or rating markup** (`aggregateRating`, `review`) unless real reviews from a reviews app are shown on that page. Never invent ratings (G7). Reviews setup: `reviews-and-social-proof`.
- **Markup for things not on the page** (a price, a sale or a shipping promise the shopper cannot see).
- **Fake identifiers**: a GTIN, MPN or brand the product does not really have.
- **Hand-written JSON-LD copied from another site.**

If a value is missing (brand, GTIN), the fix is the product data in the admin, not a made-up value in the code.

## 5. Theme edits (when a fix is needed)

- Load Shopify's `editing-themes` skill first on A, and follow it.
- Show the exact lines and file, take before screenshots, get a yes, edit, take after screenshots. On a preview store, `theme_commit` goes live at once and has no undo.
- Re-run the Rich Results Test after the change (public store) and log the result (G4).
- If the merchant later switches themes, re-check: markup lives in the theme.
