# Knowledge base, agents.md, llms.txt, robots.txt and structured data

All facts checked 2026-12 on the linked pages.

## Knowledge base

Source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/knowledge-base (checked 2026-12)

What it is: a set of public facts about the store that AI agents query (through Shopify's Ask MCP) when a shopper asks things like "do they ship to Canada" or "is gift wrapping available". It is used by Shop and third-party AI platforms.

- Admin path: Sales channels > Agentic > Sources > Knowledge base.
- Holds up to 1,000 facts, generated and added together.
- Facts scanned from the storefront stay **unpublished** until the merchant publishes them. Facts linked to the admin (policies, contact details) are published when created.
- Shopify rescans regularly and offers suggested updates to approve or reject; it never changes content without approval. A requested rescan can take up to 48 hours. A scan can miss changes, so add important facts directly.
- A password-protected store only shows admin data (no storefront scan). On a preview store, plan the facts now and publish after launch.
- Facts are stored as metaobject entries; staff need Content permissions to edit or publish.
- The older Shopify Knowledge Base app is deprecated on January 15, 2027. Stores with 1,000 or fewer facts there were moved automatically; stores with more must add them by hand before that date. The legacy Storefront MCP policy tool is also removed on 2027-01-15, replaced by Ask MCP.

Categories: About, Brand and identity, Company policies, Contact, Gift services, Payment, Returns and warranty, Second hand, Fulfillment, and Additional facts. Additional facts take one of 3 types:
- Paragraph: something that needs explaining, such as what the products are made from.
- Yes/No: a two-answer question, such as "Do you offer gift wrapping?".
- Tags: a set of short values, such as materials or certifications held.

Everything published is public. Never add private data, unconfirmed claims or anything the merchant has not approved (G7, G10).

### Facts worksheet (fill only with what the merchant confirms)

Ask these as a short list, then draft facts the merchant copies in or approves. Leave a line empty rather than guess.

| Category | Question to ask the merchant | Fact type |
|---|---|---|
| About | In one or two sentences, what do you sell and who is it for? | Paragraph |
| Brand and identity | Who makes the products: you, by hand, or other brands you resell? | Paragraph |
| Fulfillment | Where do orders ship from, and how long do they usually take to arrive per region? | Paragraph |
| Fulfillment | Which countries do you ship to? | Tags |
| Returns and warranty | Return window, who pays return shipping, any warranty? (must match the refund policy) | Paragraph |
| Payment | Which payment methods do you accept? (Read from checkout if you can; ask otherwise) | Tags |
| Gift services | Gift wrapping? Gift messages? Gift cards? | Yes/No each |
| Second hand | Are any items used or refurbished? | Yes/No |
| Additional facts | Materials used | Tags |
| Additional facts | Certifications the business actually holds (with proof on file) | Tags |
| Additional facts | Sizing or fit advice shoppers often ask about | Paragraph |
| Contact | Best way to reach you and typical reply time | Paragraph |

Check every fact against the policies and product pages. If they disagree, fix the source first, then the fact.

Sidekick prompt (only if the merchant wants Sidekick to help):

```
Open my Agentic knowledge base and list every unpublished fact and every fact that disagrees with my refund policy or shipping settings. Do not publish or change anything yet.
```

## agents.md, llms.txt and llms-full.txt

Sources: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products and https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid (checked 2026-12)

- Shopify serves `/agents.md` for every store by default. It is the canonical, agent-facing description of the store: store name and URL, sitemap, published policies, UCP discovery and MCP endpoints, and read-only browsing URLs.
- `/llms.txt` and `/llms-full.txt` mirror the same content by default, for crawlers that look for those names. They are served at the bare primary domain, with no locale or Markets subfolder.
- Shopify's help page says no third-party app is needed to generate these files. They do not replace Shopify Catalog.
- llms.txt itself is a proposal (version 2.1 at https://llmstxt.org/, checked 2026-12), not a formal standard; whether a given AI tool reads it is up to that tool. Do not tell a merchant it will raise rankings.

Customising (only for an advanced need the default file does not cover):
- Add `templates/agents.md.liquid` (Online Store > Themes > ... > Edit code > Templates > New file). It then drives all 3 URLs. A dedicated `llms.txt.liquid` or `llms-full.txt.liquid` overrides only its own URL.
- The template renders with a restricted Liquid context: only `request` and the `agents` object (`agents.store_name`, `store_url`, `ucp_discovery_url`, `mcp_endpoint_url`, `ucp_versions`, `currency`, `sitemap_url`). `shop`, `collections`, `pages` and other usual objects render blank, so other facts must be typed in by hand and kept current.
- Do not put contact emails or phone numbers in it: the file is cached and served to every agent, and Shopify's default deliberately leaves them out.
- Once a custom template exists, the merchant owns keeping it in sync. Suggest removing it if it falls out of date.
- Any theme change is a G1 dry run plus a yes; on a preview store, a commit is live at once.

Do not confuse it with a theme-root `AGENTS.md` file, which is for coding agents working on the theme and is not served on the storefront.

## Product structured data (JSON-LD)

Source: https://shopify.dev/docs/api/liquid/filters/structured_data (checked 2026-12)

- `{{ product | structured_data }}` inside a `<script type="application/ld+json">` tag outputs schema.org `Product` (no variants) or `ProductGroup` (with variants), filled from the product in the admin. It takes no parameters: change the output by fixing the product data.
- Many current themes already include it (the docs name Horizon's `sections/product-information.liquid`). Check with store-audit SE9 before adding anything, and never output a second, conflicting Product block.
- Custom JSON-LD is only for a developer with a specific need; it must match what the page shows (price, availability, reviews). Never mark up reviews or ratings that are not on the page.

## robots.txt and AI crawlers

Sources: https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt and the products page above (checked 2026-12)

- The store's `/robots.txt` can be customised through `templates/robots.txt.liquid`.
- Rules for AI crawlers are advisory; not all crawlers follow them.
- Blocking AI crawlers does not stop Shopify Catalog from sharing products with agentic channels. To stop that, the merchant uses the Agentic settings (and it can take up to 7 days).
- Default advice: leave crawlers allowed. A merchant who wants to block some AI crawlers for their own reasons can, after a dry run and a yes; explain that it may reduce how often open-web assistants such as Perplexity can read the store.
