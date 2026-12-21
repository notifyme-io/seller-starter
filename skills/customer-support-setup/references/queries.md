# Support queries and page and menu writes

**Checked 2026-12.** Items marked "validated 2026-12-21" were run against a Shopify MCP preview store and returned data or made the change. Q4 was checked against the schema but refused on the preview store for lack of scope, so it is untested on a live store. If a query is rejected, trust the live schema over this file and tell the merchant what you could not read.

How each surface runs reads and writes is in [surfaces.md](surfaces.md). On A, load Shopify's `admin-graphql` skill with `use_skill` before the first query, and never print the store's domain. On B, these go through the raw Admin API fallback, one call at a time, confirmed. On C, reads need `read_online_store_pages`, `read_online_store_navigation` and `read_legal_policies`; writes need the matching write scopes (`write_online_store_pages` or `write_content` for pages, `write_online_store_navigation` for menus). Verify the scope names in the toolkit before asking the merchant to grant them.

**What no query here can tell you:** Shopify Inbox settings, instant answers, quick replies, availability hours, notification templates, return rules, self-serve return settings, and the sender email. There is no Admin API for these that this skill uses. Ask the merchant, or use a test order and a test chat.

Every write follows G1 and G2 in [guardrails.md](guardrails.md): show the change, get a yes for that exact change, run it, read it back (Q2 or Q3), log it.

## Q1. Shop basics (validated 2026-12-21)

```graphql
query SupportShop {
  shop {
    name
    contactEmail
    customerAccountsV2 { customerAccountsVersion }
  }
}
```

- `contactEmail` on a preview store is a placeholder ending in `@previewstore.invalid`. That is a fail in the inventory: the merchant sets the real address in Settings > Store details.
- `customerAccountsVersion` must be `NEW_CUSTOMER_ACCOUNTS` for self-serve returns and the Inbox agent. A preview store returned `NEW_CUSTOMER_ACCOUNTS`.

## Q2. Pages (validated 2026-12-21)

```graphql
query SupportPages {
  pages(first: 50) {
    nodes { id title handle isPublished templateSuffix bodySummary }
  }
}
```

- The Contact page is the one with `templateSuffix: "contact"`. A new preview store returned a published page titled "Contact" with that suffix.
- Look for an FAQ by title or handle (`faq`, `frequently-asked-questions`, `help`). Read its full `body` with `page(id:) { body }` before rewriting it.
- More than 50 pages: add `pageInfo { hasNextPage endCursor }` and page with `after`.

## Q3. Menus (validated 2026-12-21)

```graphql
query SupportMenus {
  menus(first: 10) {
    nodes {
      id handle title
      items { id title type url resourceId }
    }
  }
}
```

A new preview store returned: `main-menu` (Home, Catalog, Contact), `footer` (Search, Your Privacy Choices) and `customer-account-main-menu` (Orders, type `CUSTOMER_ACCOUNT_PAGE`). Nested items: add `items { id title type url resourceId }` inside `items` if the store has dropdowns.

## Q4. Policies (schema checked 2026-12-21, not run)

```graphql
query SupportPolicies {
  shop {
    shopPolicies { id type title url updatedAt body }
  }
}
```

Needs `read_legal_policies`. The preview store MCP refused it ("Access denied ... Required access: `read_legal_policies`"), so on A ask the merchant to paste the policies or read them after the store is saved. On D, open `/policies/refund-policy`, `/policies/shipping-policy`, `/policies/privacy-policy`, `/policies/terms-of-service` and `/policies/contact-information` on the public store.

Check each policy against the promise sheet. Policy text is edited by the merchant in Settings > Policies (or with `policies-and-compliance`), not here.

## W1. Create a draft page (validated 2026-12-21)

```graphql
mutation CreateDraftPage($page: PageCreateInput!) {
  pageCreate(page: $page) {
    page { id title handle isPublished templateSuffix }
    userErrors { field message code }
  }
}
```

Variables for an FAQ:

```json
{ "page": { "title": "FAQ", "handle": "faq", "isPublished": false, "body": "<p>...</p>" } }
```

- Always `isPublished: false` on create. Share the preview and get a yes before W2 publishes it.
- For a missing Contact page add `"templateSuffix": "contact"` so the theme shows the form.
- Other input fields: `metafields`, `publishDate`. Do not set `publishDate` to schedule publishing without a yes for that date.

## W2. Update or publish a page (validated 2026-12-21)

```graphql
mutation UpdatePage($id: ID!, $page: PageUpdateInput!) {
  pageUpdate(id: $id, page: $page) {
    page { id title handle isPublished templateSuffix }
    userErrors { field message code }
  }
}
```

- It is a partial update: fields you leave out stay as they are. Changing the Contact page `body` kept its `templateSuffix: "contact"` in the test.
- Publish an approved draft with `{ "isPublished": true }` only.
- Before changing `body`, save the old body in the action log so it can be put back.
- Changing `handle` breaks old links; if you must, add `"redirectNewHandle": true`.

## W3. Add links to a menu (validated 2026-12-21)

```graphql
mutation UpdateMenu($id: ID!, $title: String!, $handle: String, $items: [MenuItemUpdateInput!]!) {
  menuUpdate(id: $id, title: $title, handle: $handle, items: $items) {
    menu { id handle items { id title type url resourceId } }
    userErrors { field message code }
  }
}
```

**`menuUpdate` replaces the whole item list.** Read the menu with Q3 first, pass every existing item back with its `id`, `title`, `type`, and `resourceId` or `url`, and add the new items at the end. Leaving an item out deletes it.

Example `items` for a footer that keeps its two existing links and adds FAQ, Contact and the customer account orders link:

```json
[
  { "id": "[existing item id]", "title": "Search", "type": "SEARCH", "url": "/search" },
  { "id": "[existing item id]", "title": "Your Privacy Choices", "type": "[type from Q3]", "url": "[url from Q3]" },
  { "title": "FAQ", "type": "PAGE", "resourceId": "[FAQ page id]" },
  { "title": "Contact", "type": "PAGE", "resourceId": "[Contact page id]" },
  { "title": "Your orders", "type": "CUSTOMER_ACCOUNT_PAGE", "resourceId": "[resourceId of Orders in customer-account-main-menu]" }
]
```

- Copy each existing item exactly as Q3 returned it; the values above in brackets are placeholders.
- `MenuItemType` values: ARTICLE, BLOG, CATALOG, COLLECTION, COLLECTIONS, CUSTOMER_ACCOUNT_PAGE, FRONTPAGE, HTTP, METAOBJECT, PAGE, PRODUCT, SEARCH, SHOP_POLICY.
- The API accepted a link to an unpublished page in the test. Publish the page (W2) first, so the link never leads shoppers to a missing page.
- Read back with Q3 and log the old and new item lists.

## Undo

- Unpublish a page: W2 with `{ "isPublished": false }`.
- Put old page text back: W2 with the `body` saved in the action log.
- Remove a menu link: W3 with the old item list from the action log.
- Delete a page this skill created: `pageDelete(id: ID!)` returns `deletedPageId` and `userErrors`. Deletion is permanent, so it needs its own yes. Never delete a page the merchant created.
