# SEO fields, handles and redirects

Rules for writing the fields, then the reads and writes per surface. Field names were read from the Shopify Admin GraphQL reference (version 2026-10) on 2026-12-21 and not run against a live store: on A, check a field with `graphql_schema` before first use; on C, run the read first and look at the result.

## 1. Where each field lives

| What | Admin path (labels can move; search the admin if it does not match) | API field |
|---|---|---|
| Product SEO title and meta description | Products > [product] > Search engine listing | `Product.seo { title description }`; write with `productUpdate` `seo` |
| Product URL handle | Same section | `Product.handle`; write with `productUpdate` `handle` + `redirectNewHandle` |
| Collection SEO title, description, handle | Products > Collections > [collection] > Search engine listing | `Collection.seo`, `Collection.handle`; write with `collectionUpdate` |
| Page (about, shipping, FAQ) SEO title and description | Online Store > Pages > [page] > Search engine listing | Metafields `global.title_tag` and `global.description_tag` (type `single_line_text_field`) |
| Blog post SEO title and description | Online Store > Blog posts > [post] > Search engine listing | Same `global` metafields on the article |
| Home page title and meta description | Online Store > Preferences (title and meta description section) | Merchant or Sidekick (no write here) |
| Image alt text | Products > [product] > click the image | `MediaImage.alt`; write with `fileUpdate` (see `store-audit` queries.md) |

Leaving the SEO title empty is fine: the theme then uses the product or page title (Shopify: https://help.shopify.com/en/manual/promoting-marketing/seo/adding-keywords, checked 2026-12). Fill it when the page title alone does not say what shoppers search for.

The `global.title_tag` / `global.description_tag` metafields and the `seo.hidden` metafield are documented at https://shopify.dev/docs/apps/build/marketing-analytics/optimize-storefront-seo (checked 2026-12-21).

## 2. Writing rules

- **SEO title.** Unique per page. Primary query near the start. About 60 characters or fewer: Shopify's field takes up to 70, and Shopify suggests 60 so results do not cut it off. Readable, not a list of keywords. Brand name last, only if room.
- **Meta description.** Unique per page. Plain, direct, about 160 characters or fewer (Shopify's suggestion). What the page offers plus one true reason to click that the store already states (shipping time, returns, where it is made). No "best", no health or results claims (G7), no prices that can go stale unless the merchant wants them.
- **Facts only from the store or the merchant.** Title, options, description, metafields, policies, or the merchant's answers. If a fact is missing, ask.
- **Alt text.** What the image shows plus the product name ("Natural linen sheet set on an unmade bed, queen size"). Not "image of", not a keyword list.
- **Image file names** cannot be renamed in Shopify. Descriptive names matter only for new uploads: rename the file on the computer before uploading (https://help.shopify.com/en/manual/promoting-marketing/seo/optimize-site, checked 2026-12). Do not re-upload existing photos just for this.
- **Text length.** Shopify's help suggests at least 250 words of descriptive text on every page and 500 on informational pages and blog posts; Google says there is no magic minimum or maximum word count. Write as much as the shopper needs, and never pad. Rewrites belong to `product-page-optimizer`.
- Google may show different titles and descriptions than the fields. If the page source shows the new `<title>` and `<meta name="description">`, the fields are working.

## 3. Handles

- Shopify builds the handle from the title when the product is created. Letters, numbers and hyphens, no spaces.
- Good: `linen-sheet-set-queen`. Change when: random codes (`copy-of-item-3`, `1005003`), supplier SKUs, typos, the wrong product name, or a language that does not match the store.
- Do not change a handle that is fine just to add a keyword. Every change after launch breaks old links unless redirected.
- Keep it short; drop filler words ("the", "best", "new", years).

## 4. Redirects (Shopify rules, checked 2026-12)

From https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect:

- A redirect works only from a URL that is broken ("page not found"). If the old URL still loads a page, the redirect does nothing.
- Cannot redirect the fixed paths `/products`, `/collections`, `/collections/all`, or URLs starting with `/apps`, `/application`, `/cart`, `/carts`, `/orders`, `/services` or `/shop`.
- A product or collection must be deleted, set to draft or hidden from the online store before its URL can redirect. If it is made visible again, Shopify deletes the redirect automatically.
- One redirect applies to all language and market subfolders.
- 301 redirects are cached by browsers and search engines, so removing one later may not take effect for everyone at once.
- Up to 100,000 redirects (more on Plus). Many redirects at once: the CSV import on the admin's URL redirects page, or a third-party app.

Which target to pick (judgment, not a platform rule): the closest replacement product; otherwise the collection it belonged to; the home page only as a last resort.

## 5. Reads

All products with SEO fields (same as `store-audit` Q2; reuse its results if present):

```graphql
query SeoProducts($first: Int!, $after: String) {
  products(first: $first, after: $after, query: "status:active", sortKey: TITLE) {
    pageInfo { hasNextPage endCursor }
    nodes {
      id handle title productType
      seo { title description }
      hidden: metafield(namespace: "seo", key: "hidden") { value }
      media(first: 10) { nodes { id alt mediaContentType } }
    }
  }
}
```

Collections:

```graphql
query SeoCollections {
  collections(first: 50) {
    nodes { id handle title descriptionHtml seo { title description } productsCount { count } }
  }
}
```

Pages and blog posts (pages and articles have no `seo` field; read the metafields):

```graphql
query SeoContent {
  pages(first: 50) {
    nodes {
      id handle title isPublished
      titleTag: metafield(namespace: "global", key: "title_tag") { value }
      descriptionTag: metafield(namespace: "global", key: "description_tag") { value }
    }
  }
  blogs(first: 10) {
    nodes {
      id handle title
      articles(first: 50) {
        nodes {
          id handle title isPublished
          titleTag: metafield(namespace: "global", key: "title_tag") { value }
          descriptionTag: metafield(namespace: "global", key: "description_tag") { value }
        }
      }
    }
  }
}
```

Existing redirects (to avoid duplicates and chains):

```graphql
query SeoRedirects { urlRedirects(first: 100) { nodes { id path target } } }
```

On D (no tools), read the same facts from the public page HTML: `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<meta name="robots">`, image `alt` attributes.

## 6. Writes (each only after the yes from the skill's Step 3 or 4)

Product SEO fields (batch yes with item opt-out; one product per call):

```graphql
mutation SeoProduct($product: ProductUpdateInput!) {
  productUpdate(product: $product) {
    product { id handle seo { title description } }
    userErrors { field message }
  }
}
```

Variables: `{"product": {"id": "gid://shopify/Product/...", "seo": {"title": "...", "description": "..."}}}`

Product handle with redirect (a yes per product): `{"product": {"id": "...", "handle": "linen-sheet-set-queen", "redirectNewHandle": true}}`. `redirectNewHandle: true` redirects the old handle to the new one automatically.

Collection (SEO fields or handle; `collectionUpdate` takes `collection: CollectionUpdateInput!` in 2026-10):

```graphql
mutation SeoCollection($collection: CollectionUpdateInput!) {
  collectionUpdate(collection: $collection) {
    collection { id handle seo { title description } }
    userErrors { field message }
  }
}
```

Variables: `{"collection": {"id": "gid://shopify/Collection/...", "seo": {"title": "...", "description": "..."}}}`; for a handle change add `"handle": "...", "redirectNewHandle": true`.

Page SEO title and description:

```graphql
mutation SeoPage($id: ID!, $page: PageUpdateInput!) {
  pageUpdate(id: $id, page: $page) {
    page { id handle }
    userErrors { code field message }
  }
}
```

Variables: `{"id": "gid://shopify/Page/...", "page": {"metafields": [{"namespace": "global", "key": "title_tag", "type": "single_line_text_field", "value": "..."}, {"namespace": "global", "key": "description_tag", "type": "single_line_text_field", "value": "..."}]}}`. Articles work the same way through `articleUpdate(id: $id, article: ArticleUpdateInput!)`.

Manual redirect (a yes per redirect):

```graphql
mutation SeoRedirect($urlRedirect: UrlRedirectInput!) {
  urlRedirectCreate(urlRedirect: $urlRedirect) {
    urlRedirect { id path target }
    userErrors { code field message }
  }
}
```

Variables: `{"urlRedirect": {"path": "/products/old-handle", "target": "/products/new-handle"}}`. Use a relative target for pages on the store. Needs the `write_online_store_navigation` scope on C.

Hide a page from search engines and the sitemap (a yes per item; rarely needed on a new store, for example a thank-you or test page): add the metafield `{"namespace": "seo", "key": "hidden", "type": "number_integer", "value": "1"}` to that product, page, collection or article. Shopify notes this also hides it from the store's own search. Removing the metafield removes the `noindex`. A product or page with this set by mistake is a Step 1 failure.

After every write: read the record back, compare with the approved value, log it (G4). If the result is unclear, do not resend.

## 7. Sidekick prompts (E)

Collections:

```
For my collections [names], write an SEO title (60 characters or fewer, starting with [primary query]) and a meta description (160 characters or fewer) using only what is in each collection's title and description. Show me every change before saving.
```

Handle change:

```
Change the URL handle of the product "[title]" to "[new-handle]" and create a URL redirect from the old URL to the new one. Show me the old and new URL before saving.
```
