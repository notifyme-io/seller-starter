# Internal links, menus and the starter blog

Checked 2026-12-21. Main sources: https://help.shopify.com/en/manual/promoting-marketing/seo/optimize-site ; https://developers.google.com/search/docs/fundamentals/seo-starter-guide ; https://developers.google.com/search/docs/essentials/spam-policies ; https://help.shopify.com/en/manual/online-store/blogs/adding-a-blog

## 1. Why links matter

Links are how shoppers and search engines move from page to page, and Google says links help pages be discovered and shown in results. Link text (the words you click) tells both what the next page is about. Shopify's guidance: menu titles describe their contents, items are in a logical order, link text matches the page it opens, every page has a menu link, and pages are no more than 3 clicks from home where possible.

## 2. Menu check

Read the menus (same query as `store-audit` Q6):

```graphql
query SeoMenus {
  menus(first: 10) {
    nodes { id handle title items { id title type url resourceId items { id title type url resourceId } } }
  }
}
```

Check and report:

| Check | Pass |
|---|---|
| Main menu reaches every collection with products | Each such collection is in the main menu, directly or one level down |
| Labels describe the destination | "Linen bedding", not "Shop" twice or "Collection 2" |
| Footer has policies, contact, about, shipping and returns | All present |
| No dead links | Every `resourceId` points to a published product, collection or page; no links to drafts or deleted items |
| Depth | Products reachable in about 3 clicks from home |
| Not too many top items | A short main menu a shopper can scan (judgment, not a platform rule) |

**Changing a menu** (a yes per menu): show the current tree and the proposed tree side by side. `menuUpdate(id, title, handle, items)` takes the full list of items; read the menu first and send every item you want to keep, with its `id`. Our reading of the reference is that an item left out is removed: check on the first use, and on B confirm each change. Needs `write_online_store_navigation` on C. Default menus cannot change their handle. Sidekick or Content > Menus are the fallback.

## 3. Links inside the content

Propose these as small, separate changes (they edit descriptions, so a yes per page; text rewrites beyond adding a link go to `product-page-optimizer`):

- **Collection to collection.** Each collection description links to one or two related collections ("Pair with our [linen pillowcases]").
- **Product to collection and guides.** Each product reaches its main collection (theme breadcrumbs, or one text link) and, where it helps the buyer, a size, care or how-to page.
- **Post to product.** Every blog post links to the product or collection it is about, with descriptive link text, plus one or two other posts on related questions.
- **No orphans.** Every published product, collection, page and post is linked from at least one other page or menu.
- **Link text.** Describe the destination ("our linen care guide"), never "click here" or a bare URL. Do not repeat the same keyword link many times on one page.

Theme sections (related products, featured collection) also create links; check that they are switched on for the product template before adding manual links (theme changes: a yes and before/after screenshots).

## 4. Starter blog: is it worth it?

Recommend a blog when at least two are true (judgment, not a platform rule):

- The merchant has a few hours a week for writing or editing (profile).
- Shoppers have real questions before buying (sizing, care, how to use, which one to pick).
- The keyword map has informational or comparison queries a product page cannot answer well.

If not, skip the blog and put the effort into collection descriptions and product pages. Say so plainly.

Every new store has a default blog called "News". Use it, or rename it with the merchant's yes; a second blog is rarely needed at the start.

## 5. The first 8 posts (pattern, not a quota)

Pick from these types, one primary query each from the keyword map, in this order of usefulness for a new store (judgment):

1. **Buying guide** for the main collection ("How to choose linen sheets: weave, weight and size").
2. **Care or how-to** ("How to wash and dry linen sheets so they last").
3. **Size or fit guide** (only with real measurements from the merchant).
4. **Comparison of the store's own options** ("Stonewashed vs classic linen: which one is for you"). Comparisons with other brands only on verifiable facts, never disparaging.
5. **Answers to real customer questions** collected from emails or DMs (no personal data).
6. **How it is made or sourced** (only true, specific facts the merchant gives: place, process, materials).
7. **Use cases or styling** with the merchant's own photos.
8. **Seasonal or gift guide** tied to a real date, built from products in stock.

Pace (judgment, not a platform figure): about one post every one or two weeks for the first two months, fitted to the merchant's hours. Stop or slow down if the merchant cannot review posts properly; a few good posts beat many thin ones.

Word count: Shopify's help suggests at least 500 words for posts; Google says there is no magic minimum or maximum. Answer the question fully, then stop.

## 6. Post brief (write this first, draft second)

```
Post: [working title]
Primary query: [from the keyword map] | Intent: learn / compare
Who is asking: [the shopper and their situation]
What they need to know: [3 to 6 points]
Outline: H2s that answer those points in order
Facts needed from the merchant: [list; the draft waits for these]
Links: product/collection [URL] with link text "[...]", related post [URL]
Images: merchant's own photos [which ones], alt text plan
SEO title (60 chars or fewer): [...]
Meta description (160 chars or fewer): [...]
Handle: /blogs/news/[short-handle]
Claims check: no health or results claims, no "best", no invented numbers (G7)
Status: brief / waiting for facts / draft saved unpublished / published by merchant on [date]
```

## 7. Drafting rules

- Draft only from the brief's facts and the merchant's answers. If a fact is missing, leave a visible `[MERCHANT: add ...]` note rather than guessing.
- Plain language, short paragraphs, the answer early. One H1 (the post title, set by Shopify), H2s for sections.
- No fake experience ("we tested 50 sheets") unless the merchant actually did it and says so.
- No copying or close paraphrasing of other sites (G9). Quote sources only with a link, briefly.
- The merchant adds what only they know: their own photos, one or two lines of real experience. That is what makes the post worth reading.
- Never generate many posts at once. Google's spam policies name "using generative AI tools ... to generate many pages without adding value for users" as scaled content abuse.

## 8. Saving a draft (after a yes)

On A, B (raw Admin API fallback, one confirmation) or C (`write_content` scope), save each approved draft unpublished:

```graphql
mutation SeoDraftPost($article: ArticleCreateInput!) {
  articleCreate(article: $article) {
    article { id handle title isPublished }
    userErrors { code field message }
  }
}
```

Variables: `{"article": {"blogId": "gid://shopify/Blog/...", "title": "...", "author": {"name": "[merchant's chosen name]"}, "body": "<p>...</p>", "summary": "<p>...</p>", "handle": "...", "isPublished": false, "metafields": [{"namespace": "global", "key": "title_tag", "type": "single_line_text_field", "value": "..."}, {"namespace": "global", "key": "description_tag", "type": "single_line_text_field", "value": "..."}]}}`

Field names are from the 2026-10 Admin API reference (`ArticleCreateInput`: `author` and `title` required, `isPublished`, `blogId`, `body`, `summary`, `handle`, `metafields`), not run on a live store: check before first use. Read the article back, confirm `isPublished` is false, log it (G4), and tell the merchant where to find it: Online Store > Blog posts.

On D or E, give the brief and this Sidekick prompt:

```
Create a blog post draft in my "News" blog, not published. Title: [title]. Use only these facts: [facts]. Structure: [H2 outline]. Link "[link text]" to [product or collection URL]. Set the SEO title to "[...]" and the meta description to "[...]". Do not add claims, statistics or testimonials. Show me the draft before saving.
```

Publishing is the merchant's click, after they have read and edited the post. If they ask you to publish, it is a separate yes for that one post, and the claims check (G7) must pass first.

## 9. After publishing

- Request indexing for the post in Search Console (URL Inspection).
- Add a link to the post from the related collection or product.
- Social reuse of the post: `social-content-engine`.
