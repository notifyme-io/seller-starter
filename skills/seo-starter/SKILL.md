---
name: seo-starter
description: "Shopify SEO basics for a new store, with no ranking promises. Use when a merchant says \"help me with SEO\", \"get found on Google\", \"why is my store not on Google\", \"what keywords should I use\", \"write my SEO titles\", \"set up Google Search Console\", \"submit my sitemap\", \"change a product URL\", \"fix broken links\", \"should I start a blog\" or \"check my structured data\". First checks that search engines can see the store at all, then builds a keyword map from search intent and free tools (Google autocomplete, Trends, Search Console), writes product, collection, page and home SEO titles and meta descriptions from real store facts, cleans URL handles with redirects, walks the merchant through Search Console verification and sitemap submission, tightens menus and internal links, plans a small starter blog saved as unpublished drafts, and checks structured data with Google's own tests. Uses Shopify's free tools first (Sidekick, Grow SEO, Autopilot SEO edits). Every write needs a yes. No invented search volumes."
---

# SEO Starter

Answers "how do people find my store on Google, and what do I set up first?" for a store that is new or about to launch. It covers the basics in a fixed order: make sure search engines can see the store, decide which search each page should answer, fill the SEO fields with true facts, keep URLs clean and redirected, connect Google Search Console, link pages to each other, start a small blog, and check the structured data. It ends with one saved plan and a re-check date.

Shopify already does much of the technical work: every store gets a sitemap and a default `robots.txt`, and many current themes add canonical tags and product structured data. Sidekick and Autopilot can write and apply SEO titles and descriptions, and Grow SEO (early access) suggests them in bulk. This skill uses those first and adds what they leave out: the keyword map, the order of work, the claims checks and the honest timeline.

## Expectations (say this once, early)

- **No ranking promises.** Google's own starter guide says there are "no secrets here that'll automatically rank your site first" and that some changes take hours while others take several months; wait a few weeks before judging a change (https://developers.google.com/search/docs/fundamentals/seo-starter-guide, checked 2026-12). Never promise a position, traffic or sales.
- **New stores start invisible.** Search engines must find, crawl and index pages first, and neither they nor AI search tools guarantee how long it takes (https://help.shopify.com/en/manual/promoting-marketing/seo/troubleshooting-store-not-showing-on-search, checked 2026-12).
- **SEO is the slow channel.** For first sales in the next few weeks, pair it with `first-sales-launch`. Treat SEO as the slower, longer-term channel.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Reading is free; writing needs a yes.** Show old value, new value and the source of every fact before writing (G1).
- **One batch yes with item opt-out** for SEO titles, meta descriptions and image alt text. **A yes per item** for URL handle changes, redirects, hiding a page from search, theme edits, menu changes and anything published. More than one record, or records the merchant did not name: say how many and which first (G2).
- **Blog posts are saved as unpublished drafts.** The merchant reads, edits and publishes each one. No mass-produced posts: Google treats "using generative AI tools ... to generate many pages without adding value for users" as scaled content abuse (https://developers.google.com/search/docs/essentials/spam-policies, checked 2026-12).
- **Never invent** specs, materials, origins, awards, reviews, ratings or search volumes (G7). A keyword without measured data is labelled "idea, not measured". No keyword stuffing.
- **No domain, DNS, plan or payment changes.** Those stay with the merchant (G5). Search Console sign-in is the merchant's own Google account; never ask for its password.
- **Log** every proposed and executed change in `seller-starter/action-log.md` (G4). If a write fails after sending, do not resend: read the record back and report.
- Never show a preview store's `*.myshopify.com` domain to the merchant or put it in a file.

## Step 0: Detect the surface and load the profile

Use [references/surfaces.md](references/surfaces.md), then tell the merchant in one sentence what you can and cannot do.

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read products, collections, pages, blogs and menus; write SEO fields, handles, menus and draft blog posts after a yes (`graphql_mutation`); read the theme with `theme_bash`. The store is password-locked and not indexable, so Search Console, sitemap submission and live structured data tests wait until it is saved and public. Before launch, nobody has the old URLs, so handle changes are cheap now. |
| B. Existing store, hosted connector | Read catalog and theme; edit titles and descriptions with named actions. SEO fields, handles, redirects, pages, blogs and menus go through the raw Admin API fallback, one confirmation each. Theme edits stay pending until the merchant publishes. Public page fetch if you have web access. |
| C. Existing store, Shopify AI Toolkit | `shopify store execute` with only the scopes needed: `read_products` / `write_products` (products, collections), `read_content` / `write_content` (pages, blogs, articles), `read_online_store_navigation` / `write_online_store_navigation` (menus, redirects). Writes with `--allow-mutations`, one approved item per call. |
| D. No Shopify tools | Public fetch of the home, product and collection pages, `/sitemap.xml` and `/robots.txt`. Every change becomes a Sidekick prompt or an admin path. |
| E. Sidekick | Ready-to-paste prompts for SEO fields, alt text and blog drafts, run by the merchant in the admin. |

On A, load Shopify's `admin-graphql` skill (`use_skill`) before writing GraphQL and `editing-themes` before any theme read or edit. If Shopify's skills say something different from this file, follow Shopify.

Load `seller-starter/profile.md` if it exists (what they sell, who buys, countries, hours per week). If `seller-starter/before.json` from `store-audit` exists, reuse its SE checks (SE1 to SE10) instead of re-reading. If the profile is missing, ask at most 3 questions:

1. What do you sell, and how would a shopper describe it in their own words (not your brand name)?
2. Which countries and languages do you sell in?
3. How many hours a week can you give to SEO and writing? (This sizes the blog plan.)

## Step 1: Can search engines see the store?

Nothing else matters until this passes. Check in this order and stop at the first failure:

1. **Store is public.** Online Store access is not Private. Shopify: in private mode, visitors, search engines and AI crawlers cannot view the pages, so nothing gets indexed; most new stores start in private mode, and a store on a free trial must choose a plan before it can launch. On A this is always "not yet": say so and plan the rest for after launch.
2. **Primary domain.** If the primary domain is still the `myshopify.com` address while a custom domain is connected, pages point search engines at the wrong domain. The merchant changes the primary domain in Settings > Domains (G5).
3. **robots.txt.** Open `/robots.txt`. A `Disallow: /` line with nothing after the slash blocks every page for that crawler. Shopify's default file is fine; editing `robots.txt.liquid` is an unsupported customization, so do not suggest it for a new store.
4. **No stray noindex.** Home, product and collection pages carry no `noindex` meta tag (`store-audit` SE6), and no product or page has the `seo.hidden` metafield set by mistake ([references/seo-fields.md](references/seo-fields.md)).
5. **Indexed yet?** A `site:yourdomain.com` search on Google and Bing shows whether anything is indexed. Nothing yet on a store launched recently is normal; Step 5 speeds up discovery.

Sources for this step: https://help.shopify.com/en/manual/promoting-marketing/seo/troubleshooting-store-not-showing-on-search and https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt (both checked 2026-12).

## Step 2: Keyword map (which search each page answers)

Follow [references/keyword-research.md](references/keyword-research.md). In short:

- For each important page (home, each collection, each product, key pages) pick **one primary query** and at most two close variants, written the way shoppers type them.
- Match the page type to the **search intent**: shoppers ready to buy ("linen bed sheets queen") fit a product or collection page; shoppers comparing ("best linen sheets for hot sleepers") fit a collection or a buying guide; shoppers learning ("how to wash linen sheets") fit a blog post. Look at what Google already shows for the query: mostly product grids means a collection page fits; mostly articles means a post fits.
- Use free sources only: Google autocomplete and related searches, Google Trends (relative interest on a 0 to 100 scale, not search counts), the store's own "Searches by search query" and "Searches with no results" reports once there is traffic, and Search Console queries once it is set up. Keyword Planner is optional and needs a Google Ads account with billing details entered.
- Never write a search volume you did not read from a tool. Label everything else "idea, not measured".
- One page per query. Two pages chasing the same query compete with each other: merge or re-aim one.

Save the map in `seller-starter/seo-plan.md` (template: [assets/seo-plan-template.md](assets/seo-plan-template.md)) and show the merchant the top rows for a quick "does this sound like your shoppers?" check.

## Step 3: SEO titles, meta descriptions and alt text

**Shopify-first check.** Before writing anything, tell the merchant what Shopify already offers for free:

- **Sidekick** writes and bulk-edits titles, descriptions and alt text (prompt below).
- **Autopilot** (Growth > Autopilot) can recommend SEO updates that the merchant reviews in Sidekick.
- **Grow SEO** (Apps > Grow SEO; early access for certain merchants only, English only, shows up to 100 suggestions) suggests longer SEO page titles and longer product and collection descriptions (not meta descriptions). Its "Deploy all" button applies every suggestion at once: tell the merchant to read each one for facts first (G7). Source: https://help.shopify.com/en/manual/promoting-marketing/seo/grow-seo (checked 2026-12).

If the merchant prefers those, hand over the keyword map and the writing rules and stop here for this step. Otherwise draft the fields yourself, using the rules and reads in [references/seo-fields.md](references/seo-fields.md):

- **SEO title** (the clickable line in results): unique per page, primary query near the start, plain words, about 60 characters or fewer (Shopify's field allows 70 and suggests 60 to avoid cut-off titles). Brand name at the end only if it fits.
- **Meta description** (the text under it): unique, plain, about 160 characters or fewer, says what the page offers and one true reason to click (free returns, made in a named place) only if the store already states it.
- **Image alt text**: what the image shows plus the product name. No claims, no keyword lists.
- Product and collection **descriptions** that are copied from a supplier, empty or one line: flag them and hand to `product-page-optimizer`, which owns description rewrites.

Show one table: page, field, old value, new value, source of each fact. Ask for one batch yes with item opt-out, apply, read back, log.

Sidekick prompt (E):

```
For these products: [titles], write an SEO title (60 characters or fewer, starting with [primary query for each]) and a meta description (160 characters or fewer). Use only facts already in each product's title, description and options. No claims like "best" or health results. Show me every change before saving.
```

Google may still show different text than the fields: it can rewrite titles and descriptions from page content. If the page source shows the new `<title>` and `<meta name="description">`, the setup is right.

## Step 4: URL handles and redirects

The handle is the end of the URL (`/products/linen-sheet-set-queen`). Rules and mutations in [references/seo-fields.md](references/seo-fields.md).

- Change a handle only when it is clearly bad: random codes, supplier SKUs, typos, a wrong product name or a different language from the store. Good handles are short, lowercase, hyphenated words.
- **A yes per handle.** Show the old URL, the new URL and whether a redirect will be created.
- After launch, always redirect the old handle to the new one (`redirectNewHandle: true`). Before launch (A, or a store that was never public), a redirect is only needed if the old link was shared somewhere (ads, social posts, printed material).
- Deleted or permanently sold-out products: redirect the old URL to the closest product or collection, not the home page (judgment, not a platform rule). Shopify only redirects URLs that return "page not found", so the product must be deleted, set to draft or removed from the online store first.
- Fixed Shopify paths (`/products`, `/collections`, `/collections/all`) and some prefixes (`/apps`, `/cart`, `/orders` and others) cannot be redirected.

## Step 5: Google Search Console and the sitemap

The merchant owns this account; you guide. Full steps in [references/search-console.md](references/search-console.md).

1. Merchant creates or opens Search Console with their own Google account.
2. Add the store's primary domain. Pick the verification route:
   - **Domain property** (covers every subdomain and protocol): needs a DNS record. The merchant adds it where the domain is managed (Shopify Settings > Domains for a domain bought through Shopify, otherwise the registrar). Never edit DNS for them (G5).
   - **URL-prefix property with the HTML tag**: the merchant copies Google's meta tag; you can add it on its own line right below `<head>` in `layout/theme.liquid` as a theme edit after a yes (B, C), or give the exact steps (D, E).
3. Submit `sitemap.xml` under Indexing > Sitemaps. Shopify builds and updates it automatically.
4. Use URL Inspection on the home page and one product to request indexing.
5. Optional: Bing Webmaster Tools can import a site already verified in Search Console (per Shopify's troubleshooting page); submit the same sitemap there.

On A, this whole step waits until the store is saved and public. Put it in the plan with "do after launch".

## Step 6: Menus and internal links

Shopify's own guidance (https://help.shopify.com/en/manual/promoting-marketing/seo/optimize-site, checked 2026-12): menu titles describe their contents, every page has a menu link, pages are no more than 3 clicks from home where possible, and link text describes the page it points to ("our linen care guide", not "click here").

Check and propose, with details in [references/content-plan.md](references/content-plan.md):

- Main menu reaches every collection that matters; footer has policies, contact and about.
- Each collection description links to one or two related collections.
- Each product links to its main collection (breadcrumbs or a text link) and, where useful, to a care or size guide.
- No orphan pages: every published page, collection and product is linked from somewhere.
- Menu changes are a yes per menu (show the old and new menu tree).

## Step 7: Starter blog plan

A blog is optional. Recommend it only if the merchant has time (from the profile) and real knowledge to share. Plan in [references/content-plan.md](references/content-plan.md):

- Start small: about one post every one or two weeks for the first two months, sized to the merchant's hours (judgment, not a platform figure). Quality over count.
- Each post answers one informational or comparison query from the keyword map, uses facts from the merchant (how the product is made, used, cared for, sized), and links to the matching product or collection.
- Write a brief for each post (query, intent, outline, facts needed, links, image ideas). Draft only after the merchant supplies the facts. Save as an **unpublished** article in the store's blog (`isPublished: false`) after a yes, or hand the brief to Sidekick.
- Every new store has a default blog called "News"; rename or add a blog only if the merchant asks.
- The merchant reads, edits, adds their own photos and publishes. You never publish a post.

## Step 8: Structured data check

Structured data tells search engines the product name, price, availability and images in a fixed format. Details in [references/structured-data.md](references/structured-data.md).

- Many current Shopify themes output it with the `structured_data` Liquid filter: a `Product` (no variants) or `ProductGroup` (with variants), and `Article` on blog posts (https://shopify.dev/docs/api/liquid/filters/structured_data, checked 2026-12). Reuse `store-audit` SE9 and SE10 if present.
- On a public store, the merchant runs Google's Rich Results Test (https://search.google.com/test/rich-results) on one product URL, or you read the `application/ld+json` blocks from the page HTML. Check that price, currency and availability match the page.
- Two apps or the theme plus an app both adding product markup with different values: report it; fixing it is a theme or app setting, a yes per change.
- Never add review or rating markup without real reviews from a reviews app (G7). Never mark up content that is not on the page.
- The Google Merchant Center feed is a separate system: hand to `google-shopping-feed`.

## Step 9: Save, log and set the re-check

Fill [assets/seo-plan-template.md](assets/seo-plan-template.md) as `seller-starter/seo-plan.md`: visibility gate result, keyword map, field changes (applied and pending), handle and redirect list, Search Console status, link fixes, blog briefs, structured data result, and what still needs the merchant. Log every applied change (G4).

In chat, summarise in 5 lines or fewer: can search engines see the store, what changed, what the merchant still has to do (with admin paths), and the **one next action**.

Re-check after about 4 weeks once Search Console has data (judgment; Google says to wait a few weeks before judging a change): read Performance (queries, clicks, impressions, average position) and Pages (indexing), compare the store with itself, not with other stores, and pick one next fix. Small numbers on a new store are normal. Hand regular check-ins to `weekly-growth-review`.

## Hand off

- Launch blockers, trust, policies and the full store audit: `store-audit`.
- Product description and page content rewrites: `product-page-optimizer`.
- Photos, image file names and alt text at scale: `product-photos`.
- Slow pages: `store-speed-check`.
- Google Shopping and free listings (Merchant Center feed): `google-shopping-feed`.
- ChatGPT, Copilot, Perplexity and AI search visibility: `ai-shopping-visibility`.
- Several countries or languages: `international-selling` sets up markets, domains and languages. Shopify then adds hreflang tags, canonical URLs and international sitemaps automatically (https://help.shopify.com/en/manual/markets/seo, checked 2026-12); this skill only writes the SEO fields per language.
- Who ranks for the same searches, and how they position: `competitor-research`.
- Turning blog posts into social posts: `social-content-engine`.
- Search Console and analytics tracking setup beyond this skill: `tracking-and-analytics`.
- Weekly check-ins: `weekly-growth-review`.

## Never do

- Never promise rankings, traffic, positions or sales, or name a timeline as certain.
- Never invent search volumes, difficulty scores, competitor numbers, reviews, ratings or product facts.
- Never stuff keywords into titles, alt text, handles or hidden text, and never create near-duplicate pages for small keyword variations (doorway pages).
- Never mass-generate blog posts, or publish any post, page or menu change without a yes.
- Never buy links, join link schemes, or suggest expired-domain tricks.
- Never copy another store's text, descriptions or blog posts (G9).
- Never edit DNS, domains or `robots.txt.liquid`, and never ask for the merchant's Google password.

## References

- [references/keyword-research.md](references/keyword-research.md): search intent, free keyword sources, the keyword map and how to avoid two pages competing.
- [references/seo-fields.md](references/seo-fields.md): field rules, GraphQL reads and writes for SEO fields, handles, redirects, page and article SEO metafields, hiding a page from search.
- [references/search-console.md](references/search-console.md): verification routes, sitemap submission, URL Inspection, Bing, what to read on the re-check, common problems.
- [references/content-plan.md](references/content-plan.md): internal links, menu checks, the starter blog plan and the post brief.
- [references/structured-data.md](references/structured-data.md): what Shopify outputs, how to test it, what to fix and what never to add.
- [assets/seo-plan-template.md](assets/seo-plan-template.md): the saved plan.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.

Sources checked 2026-12-21. GraphQL field names were read from Shopify's Admin API reference (version 2026-10) on 2026-12-21 but not run against a live store: check them with `graphql_schema` (A) or `shopify store execute` (C) before the first write.
