# Keyword research for a new store

Goal: one primary search query per important page, chosen by what shoppers type and what they want, using free tools only. Checked 2026-12-21.

## 1. Start from the shopper's words

Before any tool, write 10 to 20 seed phrases with the merchant:

- What the product is, in plain words ("linen sheets", not the brand or collection name).
- What it is made of, who it is for, where it is used ("linen sheets for hot sleepers", "dog raincoat small breed").
- Problems it solves, only if the merchant can back them ("sheets that do not pill").
- How customers already describe it: emails, DMs, marketplace questions, reviews (read, do not copy into copy as quotes without permission).

Never take seed phrases from another store's private data. Looking at competitors' public collection names for ideas is fine; copying their text is not (G9). Deeper competitor work: `competitor-research`.

## 2. Search intent (what the shopper wants right now)

| Intent | Example | Best page type |
|---|---|---|
| Buy now (transactional) | "linen sheet set queen", "buy dog raincoat" | Product page |
| Browse a category (commercial) | "linen bedding", "dog raincoats" | Collection page |
| Compare before buying (commercial investigation) | "best linen sheets for summer", "linen vs cotton sheets" | Collection page with a short guide, or a buying-guide post |
| Learn (informational) | "how to wash linen sheets", "how to measure a dog for a coat" | Blog post or help page |
| Find a brand (navigational) | "[store name]", "[store name] returns" | Home page, policy pages |

**Check the results page.** Search the phrase on Google (signed out or in a private window if possible) and look at the first page:

- Mostly product grids and shopping results: a collection or product page fits.
- Mostly articles and videos: a post or guide fits; a product page will struggle.
- Mostly big marketplaces for a very broad phrase: pick a narrower phrase the store can genuinely answer better ("linen sheets made in Portugal" if true).

This is a method, not a measurement. Write what you saw in the map ("results mostly product grids, checked 2026-12-21").

## 3. Free sources (and what each one really tells you)

| Source | What it gives | Limits |
|---|---|---|
| Google autocomplete, "People also ask", related searches | Real phrasings people use | No counts. Personalised and local. Label results "idea, not measured" |
| Google Trends (https://trends.google.com) | Relative interest over time and by region, scaled 0 to 100 | Not search counts; compares terms only with each other (https://support.google.com/trends/answer/4365533, checked 2026-12) |
| Store search reports: "Searches by search query" and "Searches with no results" in Shopify Analytics (behaviour reports) | Words visitors type into the store's own search box, and searches that found nothing | Needs traffic and a theme with a search bar; plan availability: verify before relying on this. Sidekick cannot read search data, per Shopify (https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports, checked 2026-12) |
| Google Search Console, Performance report | Queries that already show the store, with clicks, impressions, CTR and average position | Only after verification and some time indexed (https://support.google.com/webmasters/answer/7576553, checked 2026-12) |
| Google Keyword Planner (optional) | Keyword ideas and search estimates | Needs a Google Ads account with billing information entered before "Get ideas for new keywords" works (https://support.google.com/google-ads/answer/7337243, checked 2026-12). Only suggest it if the merchant already has, or wants, a Google Ads account; never set up billing for them (G5) |

Rules:

- Write a number only if you read it from one of these tools in this session, with the tool name and date. Never estimate volume or difficulty yourself.
- "No results" searches in the store's own search are a gift: they show products or words the store is missing. Fix with a synonym in the product text, a collection, or a product the merchant actually sells.
- Paid keyword tools are not needed for a new store. If the merchant already pays for one, use its numbers with the tool name and date.

## 4. The keyword map

One row per page that matters. Start with home, every collection with products, the top 5 to 10 products, and the about, shipping and returns pages.

| Page | URL | Primary query | Variants (max 2) | Intent | Evidence | Status |
|---|---|---|---|---|---|---|
| Collection: Linen bedding | /collections/linen-bedding | linen bedding | linen bed sets | browse | autocomplete; results mostly product grids (2026-12-21) | idea, not measured |
| Product: Linen sheet set (queen) | /products/linen-sheet-set-queen | linen sheet set queen | queen linen sheets | buy | Trends: rising in the merchant's country (relative) | measured (Trends, relative) |
| Post (planned): washing linen | /blogs/news/how-to-wash-linen-sheets | how to wash linen sheets | linen sheet care | learn | People also ask (2026-12-21) | idea, not measured |

These rows are an invented example to show the format, not data.

## 5. One page per query (avoid pages competing)

- If two pages target the same primary query, keep the stronger one for it and re-aim the other at a different, narrower query.
- Do not create several near-identical pages for small variations ("red linen sheets", "linen sheets red", "linen red sheets"). Google lists doorway pages and keyword stuffing as spam (https://developers.google.com/search/docs/essentials/spam-policies, checked 2026-12). Variants belong on one page, as options or in natural text.
- Product variants (sizes, colours) stay on one product page. Do not split them into separate products for SEO.

## 6. Hand the map on

- SEO fields and handles: Steps 3 and 4 of the skill, using [seo-fields.md](seo-fields.md).
- Informational and comparison queries: the blog plan in [content-plan.md](content-plan.md).
- Queries the store cannot answer with its current products: tell the merchant plainly; do not make a page for a product they do not sell.
