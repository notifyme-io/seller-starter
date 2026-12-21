---
name: ai-shopping-visibility
description: "Get a Shopify store's products found and recommended by AI shopping assistants: ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, Meta and Shop through Shopify's Agentic channel and Shopify Catalog, plus Perplexity and other AI search that reads the open web. Use when a merchant says \"get my products in ChatGPT\", \"show up in AI shopping\", \"why doesn't ChatGPT recommend my products\", \"AI visibility\", \"Perplexity, Gemini or Copilot shopping\", \"Agentic channel\", \"Shopify Catalog\", \"Catalog search preview\", \"listing completeness\", \"knowledge base\", \"llms.txt\" or \"agents.md\". Checks eligibility (plan, password, policies, channel terms, excluded categories, selling countries), mirrors Shopify's listing completeness checks per product (description, images, reviews, price, option names, policies), finds missing categories, barcodes and structured data, drafts knowledge base facts, and fixes what the merchant approves. Never invents GTINs, specs or reviews, and never promises that a product will be recommended."
---

# AI Shopping Visibility

Answers "how do I get my products into ChatGPT and other AI shopping assistants, and why are they not showing up?" It checks whether the store is allowed in, then whether each product gives an AI assistant enough to match and trust it, fixes what is safe after a yes, and sets up a simple way to watch progress.

Shopify gives most of this free and turns it on by default. For eligible stores, the Agentic channel (Sales channels > Agentic) syndicates products through Shopify Catalog to ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, Meta and Shop, with no app and no fee beyond normal payment processing. Its Catalog search preview, listing completeness checklist and knowledge base are the authority. This skill adds the store-wide view, the order of work, honest copy rules and the weekly check.

Say this early and plainly: being listed is not being recommended. Each channel chooses and ranks products with its own logic, and Shopify calls its own preview "a directional signal, not an exact prediction". Listing completeness is the part the merchant can improve; popularity, engagement and brand recognition build over time.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Reading is free; writing needs a yes.** Show every change as old value, new value and source before writing (G1).
- **One batch yes with item opt-out** for alt text, SEO fields, categories, product type and option value renames. **A yes per item** for descriptions that state specs, legal disclosures, prices and compare-at ("was") prices (G2, G8). More than one record, or records the merchant did not name: list how many and which first.
- **Never invent** specs, materials, certifications, reviews, ratings or barcodes (G7). A GTIN comes from the product's packaging, the manufacturer or the merchant's GS1 account, or it stays empty.
- **No money moves and no blocked settings:** the plan, removing the password, accepting channel terms, payments and theme publishing stay with the merchant (G5).
- **Log** every proposed and executed change in `seller-starter/action-log.md` (G4). If a write fails after sending, do not resend: read the record back and report.
- **No made-up numbers.** No promised ranking, traffic or sales. Shopify publishes no word or image targets, so do not invent one. Dated sources only (G11).
- Never show a preview store's `*.myshopify.com` domain to the merchant or put it in a file.

## Step 0: Detect the surface

Use [references/surfaces.md](references/surfaces.md), then tell the merchant in one sentence what you can and cannot do.

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read and fix product data with `graphql_query` and `graphql_mutation` after a yes; check the theme for `structured_data` and any `agents.md.liquid` with `theme_bash`. The store is password-locked, so it is **not Catalog-eligible yet** and nothing reaches AI channels: prepare the data now, run the eligibility gate again after launch. Policies cannot be read (scope denied): ask. |
| B. Existing store, hosted connector | Read products, collections and theme; fix products one at a time; fetch `/agents.md`, `/llms.txt`, `/robots.txt` and product pages if you have web access. |
| C. Existing store, Shopify AI Toolkit | Read with `shopify store execute` (read scopes only); writes with `--allow-mutations` per approved item; theme checks on a pulled copy. |
| D. No Shopify tools | Public fetch only: product pages, JSON-LD, `/agents.md`, `/llms.txt`, `/robots.txt`, `/policies/...`. Every fix becomes a Sidekick prompt or admin path. |
| E. Sidekick | Ready-to-paste prompts for fixes the merchant runs in the admin. |

On every surface, the Agentic channel pages (status, search preview, mapping, knowledge base, reports) are admin-only: the merchant reads them and tells you what they see, or shares a screenshot.

Load `seller-starter/profile.md` if it exists. If missing, ask at most 3 questions:

1. What do you sell, and is it your own make or other brands (this decides whether real barcodes exist)?
2. Which countries do you sell to? (ChatGPT and Copilot need US customers; Google AI Mode and Gemini agentic checkout needs the US, Canada or Australia; elsewhere products can still be found through Merchant Center.)
3. Do you already use the Google & YouTube channel or Merchant Center?

On A, load Shopify's skills first: `use_skill` `admin-graphql` before GraphQL, and `editing-themes` before any theme read. If Shopify's skills or help pages say something different from this file, follow Shopify.

## Step 1: Eligibility gate (blockers first)

Nothing else matters until these pass. Run checks AV1 to AV6 in [references/listing-checks.md](references/listing-checks.md):

| Check | Passes when | Who fixes |
|---|---|---|
| AV1 Plan and password | Starter plan or higher, and no password page | Merchant |
| AV2 Required policies | Refund and returns, privacy and terms of service completed in Settings > Policies | Draft for per-item yes, or merchant |
| AV3 Channel status | Agentic channel terms accepted; Sources > Shopify Catalog shows no ineligibility message | Merchant |
| AV4 Excluded categories | No products in Catalog's excluded categories or a channel's prohibited list, and none classified Uncategorized | Category and clearer product info after a yes (Shopify classifies from product information, so the admin category alone may not change it); excluded goods cannot be fixed |
| AV5 Product basics | Active, published to Online Store (or Hydrogen or Headless), a title, 1 or more images, price above 0, not Unlisted, not hidden from search | Batch yes for data; merchant for publishing |
| AV6 Selling countries | Matches the channels the merchant wants (see Step 2) | Merchant, Markets and Settings > Shipping and delivery |

If Catalog shows an account standing message (for example about order history), say what Shopify says and that it builds with genuine sales and prompt fulfilment. Do not suggest workarounds.

Tell the merchant: blockers in one line each, with who fixes them. Do not call the store "ready for AI shopping" while one is open.

## Step 2: Channel map

Show only the channels that match the merchant's countries. Full requirements, checkout limits and sources: [references/channel-requirements.md](references/channel-requirements.md).

| Channel | How products get there | Country rule | Extra step |
|---|---|---|---|
| ChatGPT | Agentic channel, automatic for eligible stores | Sells to US customers | None; OpenAI's prohibited products are hidden |
| Google AI Mode and Gemini | Agentic channel plus Merchant Center (discovery comes from Merchant Center) | Agentic checkout: US, Canada or Australia; elsewhere the status is "Referring customers to your store" | Merchant Center in good standing with approved free listings, a return policy and support contact; products synced (Google & YouTube channel, sync products and shipping on) |
| Microsoft Copilot | Agentic channel | US (direct checkout for US customers) | None |
| Meta (including Muse) | Agentic channel | Where Muse is available | Shoppable ads need the Facebook & Instagram channel with sync on |
| Shop | Agentic channel and the Shop app | Not stated on the Agentic pages | Cannot be turned off in Agentic settings |
| Perplexity and other AI search | Not in Shopify's agentic storefront list (checked 2026-12) | Unknown | Open-web layer (Step 7); no Perplexity merchant program could be confirmed from a primary source, so do not describe one |

If the merchant asks "what about checkout inside the chat": most purchases finish on the store's own checkout (in-app browser or new tab). OpenAI says it is moving away from a standalone Instant Checkout, while Shopify's page says agentic checkout in ChatGPT is on by default for eligible stores. Quote both with their dates; do not pick one.

## Step 3: Listing completeness, per product

Mirror Shopify's own checklist so your findings match what the merchant sees in the search preview. Reads and pass rules are AV7 to AV16 in [references/listing-checks.md](references/listing-checks.md).

| Shopify's check | What you look at | Your rule |
|---|---|---|
| Description | Plain-text word count of `descriptionHtml` | Report counts; flag empty and very short ones relative to the store's own products. Shopify gives no target |
| Images | Media count | Flag products with 1 image; never generate or fake product photos |
| Product reviews | Rating and review count, if the store has a reviews app | Report only; reviews come from real buyers |
| Price competitiveness | Shopify compares against the lowest Catalog price for the same product; passes when no more than 15% higher | Merchant reads it in the preview; pricing decisions go to `pricing-strategy` |
| Variant and options | Option values on products with more than 1 option | Flag codes of up to 3 uppercase letters, digits or hyphens on non-measurement options (for example "XL" on a Style option) |
| Shop policies | Refund, shipping, privacy, terms | All 4 present (shipping counts here even though only 3 are required to join) |

Then the data Catalog uses beyond the checklist: standard category (not Uncategorized), product type, vendor or brand, real barcodes (GTIN, UPC, ISBN), tags and collections, shipping rates Catalog can share (flat, price-based or weight-based; carrier-calculated and app rates are not shared), and products that cannot use direct checkout (subscription-only, bundles, customisable, B2B-only).

Count, do not dump: "9 of 30 products have one image", then name the worst few. Mark each check `ok`, `warn`, `bad`, `na` or `unknown` (say what blocked it). Never guess.

If `store-audit` already ran, reuse its PD, IM, AG and MC results instead of re-reading, and only add what it does not cover.

## Step 4: Fix plan (dry run, nothing changes yet)

One table: check id, product, field, old value, new value, source of the new value, route.

| Route | Examples | How |
|---|---|---|
| Agent applies after a batch yes | Category, product type, vendor, image alt text, SEO title and description, descriptive option value names (for example "Midnight blue" for "MB") | Item opt-out allowed |
| Agent applies after a yes per item | Description rewrites that add facts the merchant gave you, barcodes the merchant supplied, compare-at prices | Show each in full |
| Merchant only, in the admin | Plan, password, policies (or approve drafts), channel terms, Merchant Center, shipping rates, real photos, reviews app, Agentic settings | Exact admin path; labels can move, so search the admin if a path does not match |
| Sidekick prompt | Anything the surface cannot write (D), or bulk description work | One prompt per code block, with what the merchant should see |

Descriptions: full rewrites belong to `product-page-optimizer`. This skill only adds the AI-specific needs:
- The facts a shopper would ask an assistant about (material, size and fit, compatibility, care, what is in the box), only from the store or the merchant; ask for missing ones. No unproven claims (G7).
- Required legal disclosures (for example warnings a product legally needs) inside the first 6,000 characters: Shopify's ChatGPT and Google pages both say so.
- If Catalog reads the title or description from a metafield (Sources > Shopify Catalog > Review product data mapping), edit that source, not the visible description.

Compare-at prices: on the Catalog mapping page the merchant chooses whether the list price comes from Price or Compare-at price (compare-at is used only when it is higher), and it may show struck through. Only a price the product really sold at counts (G8); otherwise propose removing it, with a yes per item.

Sold-out products that still get visits: offer the neutral options first (set to draft until restocked; a back-in-stock signup from any app in the Shopify App Store; preorders only with a real ship date). If you mention Notify Me!, include "Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! app." and keep the neutral alternative next to it. Never put it in a Sidekick prompt. If the merchant says no, drop it.

Ask for the yes. Log the proposal (G4) before anything is applied.

## Step 5: Apply what was approved

- **A:** `graphql_mutation` with the mutations in store-audit's `references/queries.md` (product fields, alt text, variants with `barcodes`). Read back and log each.
- **B:** connector product actions, one item at a time: write, read back, log.
- **C:** `shopify store execute --allow-mutations`, one approved item per call, read back, log.
- **D and E:** Sidekick prompts and admin paths, grouped by admin page.

If a write returns an error or an unclear result, stop, read the record, tell the merchant and log it. Do not resend.

## Step 6: Knowledge base (merchant reviews, you draft)

Sales channels > Agentic > Sources > Knowledge base holds up to 1,000 public facts that AI agents can read: About, Brand and identity, Company policies, Contact, Gift services, Payment, Returns and warranty, Second hand, Fulfillment, and Additional facts. Facts found by scanning the storefront stay unpublished until the merchant publishes them; policy and contact facts from the admin publish automatically.

1. Ask the merchant to open it and tell you which facts are unpublished or wrong.
2. Draft corrections and missing facts from the worksheet in [references/knowledge-base-and-discovery-files.md](references/knowledge-base-and-discovery-files.md), only from facts the merchant confirms.
3. The merchant publishes each one. A rescan takes up to 48 hours.

If they used the older Shopify Knowledge Base app: it is deprecated on January 15, 2027, and facts move to the Agentic knowledge base (details in the reference file).

## Step 7: Open-web layer (Perplexity and every AI that browses)

Some assistants read the store's public pages instead of Catalog, so the storefront itself must be readable.

- **agents.md and llms.txt:** Shopify serves `/agents.md`, `/llms.txt` and `/llms-full.txt` for every store automatically, with the same content. Shopify says no third-party app is needed. Do not sell an app or a custom file for this. Only add an `agents.md.liquid` template for an advanced need (see the reference file), and say that the merchant then has to keep it current.
- **Structured data:** product pages should output JSON-LD, which many current themes do with `{{ product | structured_data }}` (Product, or ProductGroup when there are variants). Check with store-audit SE9; fixing it is a theme edit after a yes.
- **robots.txt:** rules for AI crawlers are advisory and do not stop Catalog syndication. Leave AI crawlers allowed unless the merchant has a reason; any change goes through `robots.txt.liquid` and a yes.
- **Pages people and agents ask about:** a clear About page, contact details, shipping times and returns in plain words. Route content work to `seo-starter`.

## Step 8: Measure (no promises)

1. In Sales channels > Agentic, the merchant runs the **Catalog search preview** for 5 to 10 real queries a shopper would type (product type plus use, for example "waterproof hiking socks for winter"), in each country that matters. Record which products appear "In the top 10" or "Your closest matches", and which checklist items fail. Save them in `seller-starter/ai-visibility-baseline.md` with the date.
2. Re-run the same queries, same countries, after fixes and then weekly. Report changes, not predictions.
3. Agentic reports show sales, orders, online store sessions and conversion per AI channel (not on headless stores or the Agentic plan). Orders carry channel attribution.
4. Optional manual spot check: ask each assistant the same queries and note whether the store appears. Results vary by user, session and location, so treat them as anecdotes.

Hand the weekly re-check to `weekly-growth-review`.

## Sidekick prompts

Fill the brackets with real values from the checks.

```
For these products: [titles], rename option values that are short codes into clear names a shopper would understand, for example [old] to [new]. Do not change sizes or measurements. Show me every change before saving.
```

```
For [product title], rewrite the description using only these facts: [facts the merchant confirmed]. Start with what it is and who it is for, then material, size and care. No claims I have not listed. Show me before saving.
```

```
List my active products that have no product category, only one image, or no barcode on any variant. Do not change anything.
```

## Never do

- Promise that a product will be recommended, ranked or shown by any assistant.
- Invent barcodes, specs, reviews or ratings, or copy a competitor's description.
- Hide or remove products from Catalog, turn off channels, or change Agentic settings for the merchant.
- Recommend a paid app for llms.txt, agents.md or "AI SEO" files that Shopify already serves.
- Claim a Shopify integration with Perplexity or any channel not on Shopify's list.

## Hand off

- Store-wide trust, policies and launch readiness: `store-audit` (checks AG1 to AG7 and MC1 to MC3 overlap with this skill).
- Merchant Center, Google & YouTube channel, feed errors: `google-shopping-feed`.
- Description and product title rewrites: `product-page-optimizer`. SEO titles, meta descriptions, structured data and content pages: `seo-starter`.
- Too few or weak images: `product-photos`.
- Policy drafts: `policies-and-compliance`. Shipping rates Catalog cannot share: `shipping-setup`.
- No reviews yet: `reviews-and-social-proof`. Price competitiveness: `pricing-strategy`.
- AI-channel attribution and reports: `tracking-and-analytics`. Selling outside the US: `international-selling`.
- Weekly re-check of the same queries: `weekly-growth-review`.

End with one next action for the merchant, in one sentence.

## References

- [references/listing-checks.md](references/listing-checks.md): checks AV1 to AV22, detection per surface, the GraphQL read, pass rules and fix routes.
- [references/channel-requirements.md](references/channel-requirements.md): every channel's requirements, countries, direct-checkout limits and sources.
- [references/knowledge-base-and-discovery-files.md](references/knowledge-base-and-discovery-files.md): knowledge base categories and worksheet, agents.md and llms.txt, robots.txt, structured data.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.

Sources checked 2026-12 (Shopify Help Center agentic storefronts and Shopify Catalog pages, shopify.dev, OpenAI and Google merchant pages; full list in the reference files). Agentic features are changing fast: if the admin says something different, follow the admin.
