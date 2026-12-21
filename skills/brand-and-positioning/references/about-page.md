# About page and founder story

Used by Step 7 of the brand-and-positioning skill. The store audit checks for an About page (TR10 in `store-audit`) because a short, true story of who runs the store is a trust cue for a new brand. This file is how to write one without inventing anything.

**The rule:** every sentence traces to something the merchant told you in this conversation, or to something already on the store (a policy, a product spec, the shipping settings). If a fact is missing, the draft shows a visible gap, never filler.

## 1. Questions (at most 3 at a time)

Start with the format, then the facts. Skip anything already in `seller-starter/profile.md` or `seller-starter/brand.md`.

Format:

- "Do you want a personal story (you, in your own words) or a short company-voice page ('we')? Both work."
- "How much do you want to share: first name, a photo, where you are based? Anything you want to keep private?"

Facts:

1. "Who runs the store? Just you, you and a partner, a small team?"
2. "Why did you start it? What happened that made you want to sell this?"
3. "How is the product made, chosen or sourced? Who makes it, and where?"
4. "Where do orders ship from, and roughly how long do they take?"
5. "What do you promise every buyer? (Only things you already do: returns, replacements, answering within a day.)"
6. "Is there anything you care about that shapes the business, and that you can back up? (For example a material you refuse to use, a cause you give to, with the details.)"
7. "Anything a buyer often asks before they buy?"

If the merchant does not want to share a personal story, write a company-voice page from the product, sourcing, shipping and promise facts. That is a complete About page.

## 2. Structures

Pick one with the merchant. Keep it short: most About pages for a new store fit in 150 to 350 words.

**A. Founder story**

1. Headline: who we are in one line (from the positioning statement).
2. The moment: why the founder started (their words, lightly edited).
3. What we make or choose, and how.
4. Who it is for (the buyer, in one sentence).
5. Our promise: the real policies (returns, shipping, support).
6. A sign-off with first name, if they want it, and a link to the products or contact page.

**B. Company voice**

1. Headline: what we sell and for whom.
2. Why it exists: the one problem.
3. How it is made or chosen; where it ships from.
4. Our promise: the real policies.
5. How to reach us.

**C. Short "who we are"** (for a footer block or the home page): two or three sentences from A or B.

## 3. Drafting rules

- **Use their words.** Keep the merchant's own phrases where they are clear; fix grammar and length, not meaning.
- **Gaps stay visible.** Write `[ask: where do you ship from?]` in the draft and list it under "Still needed". Never fill it with a likely answer.
- **No invented people.** No team members, co-founders, experts, designers, "our chemist" or "our master craftsman" unless the merchant named them and agreed to mention them.
- **No invented history or numbers.** No "since 2015", "thousands of happy customers", "5-star rated", "featured in", "award-winning", years of experience or batch counts unless the merchant gave them and they are true.
- **No made-up photos.** Do not suggest AI-generated or stock photos presented as the founder, the team or the workshop. Real photos, or none.
- **Sourced or dropshipped products.** Say what is true: "we choose", "we test" (only if they do), "shipped from our partner's warehouse in <country>" if the merchant confirms it. Never "we make each one by hand" for a product they do not make.
- **Match the policies.** Any promise (returns, shipping time, guarantee) must match the store's policy pages and settings. If they differ, ask which is right and flag the other for `store-audit` or `policies-and-compliance`.
- **Voice.** Follow the voice guide in the brand file.
- **No copying.** Never base the text on another store's About page (G9).

Before showing the draft, add a fact table under it:

| Sentence or claim | Source |
|---|---|
| "Poured in our garage in Dayton" | merchant, this chat |
| "30-day returns" | refund policy page |
| `[ask: ship time]` | still needed |

## 4. Claims check (before showing and before publishing)

Hold any of these until the merchant confirms the fact and has proof they could show. Not legal advice; rules checked 2026-12.

| Claim type | Examples | Rule of thumb | Source |
|---|---|---|---|
| General green claims | "eco-friendly", "green", "sustainable", "planet-friendly" | In the US, unqualified general environmental benefit claims should not be made; qualify them with the specific, provable benefit ("made with 100% recycled glass" only if true). The FTC even gives a brand name "Eco-friendly" as a deceptive example | 16 CFR 260.4, https://www.law.cornell.edu/cfr/text/16/260.4 |
| Green claims, EU | same words | EU Directive 2024/825 restricts generic environmental claims that cannot be backed by recognised excellent environmental performance; member states apply it from 27 September 2026 (verify before relying on this: the primary text could not be read when checked) | https://eur-lex.europa.eu/eli/dir/2024/825/oj/eng |
| Origin | "Made in USA", "made locally" | In the US, "Made in USA" on a product label needs final assembly or processing in the US, all significant processing in the US, and all or virtually all components made and sourced in the US. Treat the same words on an About page with the same care | 16 CFR 323.2, https://www.law.cornell.edu/cfr/text/16/323.2 |
| Health and body | "heals", "detox", "relieves anxiety", "safe for babies" | Hold for human review (G7). Do not publish | guardrails G7 |
| Reviews and social proof | "customers love us", quotes, star counts | Only real reviews, never written or "improved" by AI, never invented reviewers | 16 CFR 465 (guardrails G7) |
| Identity and status | "family-owned", "woman-owned", "veteran-owned", "small business", "handmade", "artisan", "local" | Only if true and the merchant confirms it in this chat | G7 |
| Press and awards | "as seen in", "award-winning" | Only with the name of the outlet or award and a link the merchant provides | G7 |
| Superlatives | "best", "#1", "the only" | Avoid unless the merchant has proof; rewrite as a specific fact | G7 |
| "Free" | "free shipping", "free gift" | Only if it matches the store's actual settings and offer terms | G7, `offers-and-discounts` |

If a claim fails, rewrite it as the specific fact behind it, or remove it.

## 5. Putting the page on the store

Show the exact change first: title (usually "About" or "Our story"), handle (`about` or `our-story`; check it is not taken), full body, and "hidden until you say publish". Each of these needs its own yes: create, publish, add to menu.

### A. Preview store (Shopify MCP) and C. AI Toolkit

Load Shopify's `admin-graphql` skill first on A. Check existing pages:

```graphql
query BrandPages { pages(first: 50) { nodes { id title handle isPublished } } }
```

Create, hidden (needs `write_online_store_pages` or `write_content`; pageCreate docs on shopify.dev, read 2026-12):

```graphql
mutation CreateAboutPage($page: PageCreateInput!) {
  pageCreate(page: $page) {
    page { id title handle isPublished }
    userErrors { code field message }
  }
}
```

```json
{ "page": { "title": "Our story", "handle": "our-story", "body": "<p>...</p>", "isPublished": false } }
```

A `TAKEN` error on `handle` means a page with that handle already exists: nothing was created. Pick another handle or update the existing page instead.

Read it back, log it (G4), and on A share the preview link from `store_info` (never the store domain).

Publish, after a separate yes:

```graphql
mutation PublishAboutPage($id: ID!, $page: PageUpdateInput!) {
  pageUpdate(id: $id, page: $page) {
    page { id handle isPublished }
    userErrors { code field message }
  }
}
```

Variables: `{ "id": "<page id>", "page": { "isPublished": true } }`. To hide it again, send `false`; the content stays.

Add to the footer menu, after a separate yes. `menuUpdate` replaces the whole menu: items you send without an `id` are created and **existing items you leave out are deleted** (shopify.dev, menuUpdate, read 2026-12). So:

1. Read the menu with every item id: `menus(first: 10) { nodes { id handle title items { id title type url resourceId items { id title type url resourceId } } } }`.
2. Look up `menuUpdate` and `MenuItemUpdateInput` with `graphql_schema` (A) before writing.
3. Send back every existing item with its `id`, unchanged, plus one new item (title "About" or "Our story", type `PAGE`, `resourceId` the page id).
4. Read the menu back and compare item counts before and after. If any item is missing, tell the merchant at once and log it.

If any of this is unclear, hand the menu step to the merchant: Content > Menus, open the footer menu and add the page (Shopify Help, Menus and links, checked 2026-12).

On C, run the same operations with `shopify store execute` and `--allow-mutations`, one approved change per call.

### B. Hosted connector

Pages and menus go through the raw Admin API fallback, with a confirmation before each call. If the fallback is not available or fails, use E.

### D and E. Sidekick and the admin

Give the approved text and this prompt (never the Notify Me! app in Sidekick prompts):

```text
Create a new page called "<title>" with the text below, exactly as written.
Keep it hidden for now and show me a preview before you publish it.
After I approve, add it to my footer menu without changing the other menu items.

<approved page text>
```

Manual path: Online Store > Pages > Add page; paste the text; set Visibility to hidden; save; preview; then set it visible and add it to a menu in Content > Menus (Shopify Help, Creating and editing pages and Menus and links, read 2026-12). Sidekick can also generate page text, but use the approved text so no invented facts slip in.

Ask the merchant to tell you when it is done so you can log it.

## 6. Updating an existing About page

Read it first. Show old text and new text side by side, keep every true thing the merchant wrote, and mark what you would remove (invented, unbackable or outdated claims) with the reason. Update with `pageUpdate` (`body`) after a yes. Never delete a page; hiding it is enough and can be undone.

## Sources (read 2026-12)

- pageCreate: https://shopify.dev/docs/api/admin-graphql/latest/mutations/pageCreate
- pageUpdate: https://shopify.dev/docs/api/admin-graphql/latest/mutations/pageUpdate
- menuUpdate: https://shopify.dev/docs/api/admin-graphql/latest/mutations/menuUpdate
- Shopify Help, Creating and editing pages: https://help.shopify.com/en/manual/online-store/themes/theme-structure/pages
- FTC Green Guides, general environmental benefit claims: https://www.law.cornell.edu/cfr/text/16/260.4
- FTC Made in USA labeling rule: https://www.law.cornell.edu/cfr/text/16/323.2
- EU Directive 2024/825 (empowering consumers for the green transition): https://eur-lex.europa.eu/eli/dir/2024/825/oj/eng (not readable by automated fetch on 2026-12-21; verify)
- Seller Starter guardrails G7 (reviews, claims) in [guardrails.md](guardrails.md)
