---
name: product-page-optimizer
description: "Rewrite one Shopify product page at a time from real facts and show a before/after for every change: title, description, variant and option names, image alt text, SEO title and meta description, product category and category metafields, size chart, FAQ and a trust block near the buy button. Use when a merchant says \"improve my product page\", \"rewrite my product description\", \"fix my product titles\", \"my product page is not converting\", \"add a size chart\", \"add an FAQ to my product\", \"write alt text\", \"fix my SEO title and meta description\", \"set my product category\", \"my variants just say Default Title\" or \"make this listing better\". Builds a fact sheet first and asks the merchant for anything missing instead of filling the gap. Applies approved changes on a preview store, one item at a time on a connected store, or as ready-to-paste Sidekick prompts, then reads each change back. Never invents specs, materials, origin, results, reviews, stock levels or badges."
---

# Product Page Optimizer

Answers "make this product page better" for one product at a time. It reads the product, builds a fact sheet from what is really in the store plus the merchant's answers, drafts every field from those facts only, shows a before/after table, applies what the merchant approves, reads it back and saves the before/after file. Then it offers the next product.

Shopify-first: Shopify Magic and Sidekick can already draft descriptions and make single edits in the admin, and Shopify suggests a product category and category metafields with AI. Point to them when they do the job. This skill adds the fact sheet, the claims check, the order of work and the proof. One product per pass keeps every change reviewable.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Reading is free; writing needs a yes.** Say what you are about to read. Show every change as field, old value, new value and source before writing (G1).
- **Batch yes with item opt-out** for alt text, SEO fields and restructuring an existing description without new facts. **A yes per item** for anything that states a new fact (specs, materials, origin, care, sizes), the category, option renames, the size chart, FAQ answers, the trust block, prices and "was" prices (G2, G8).
- **Never invent** specs, materials, measurements, origin, results, reviews, ratings, sales counts, stock levels, badges or a founder story (G7). A missing fact becomes a question, never a guess.
- **No money moves and no blocked settings.** Prices and "was" prices go to `pricing-strategy`; taxes, payments and theme publishing stay with the merchant (G5, G8).
- **Log** every proposed and executed change in `seller-starter/action-log.md` (G4). If a write fails after sending, do not resend: read the record back and report.
- **No made-up numbers.** Do not promise more sales, a ranking or a rich result. Claims and policy text are "not legal advice" (G11).
- Never show a preview store's `*.myshopify.com` domain to the merchant or put it in a file.

## Step 0: Detect the surface

Use [references/surfaces.md](references/surfaces.md), then tell the merchant in one sentence what you can and cannot do.

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Full read with `graphql_query` and `theme_bash`; writes with `graphql_mutation` after a yes; theme blocks for the size chart, FAQ and trust block with `theme_bash`, checked with `theme_screenshot` before `theme_commit`. Policies cannot be read (scope denied): ask the merchant for the return window and shipping times. |
| B. Existing store, hosted connector | Read the product; write title, description, images, options and SEO one item at a time; other writes through the raw Admin API fallback, one confirmation each. |
| C. Existing store, Shopify AI Toolkit | Read with `shopify store execute`; writes with `--allow-mutations`, one approved item per call; theme blocks on a pulled copy. |
| D. No Shopify tools | Read the public product page (or the `.json` view of it if it loads). Every change becomes a Sidekick prompt or an admin path. |
| E. Sidekick | Ready-to-paste prompts for each approved change. |

On A, load Shopify's skills first: `use_skill` `admin-graphql` before GraphQL, and `editing-themes` before any theme read or edit. If Shopify's skills say something different from this file, follow Shopify.

Load `seller-starter/profile.md` if it exists (what they sell, who makes it, where they sell, target channels, autonomy setting). If it is missing, ask at most 2 questions: what you sell and who makes it, and which countries you sell to. Also load `seller-starter/brand.md` if it exists (written by `brand-and-positioning`): write in its voice guide and use only its proof points that have a source.

## Step 1: Pick one product

- If the merchant names a product, use it.
- Otherwise suggest one, in this order: the best seller or most visited product if the surface can read it, then a product the store audit flagged (PD2, PD3, PD7, IM3, SE1, SE2), then the product on the home page. Say why you picked it and let the merchant swap.
- One product per pass. When it is done, offer the next one. Do not start a store-wide rewrite; that is a bulk change that needs its own list and yes (G2).

## Step 2: Read the product

Run R1 in [references/queries.md](references/queries.md) (title, description, options, variants, media with alt text, SEO fields, category, category metafields, product type, vendor, tags). On A to C also run R2 (what the category offers); on A and C run R3 (theme blocks already on the product template). On D, read the public page.

Write down the current value of every field, exactly as it is. This is the "before" column. Known traps (verified 2026-12-21 on a preview store):

- `seo.title` reads back `null` when it was set to the same text as the product title; Shopify then uses the product title. Treat `null` as "uses the product title", not as "missing".
- A category search can return several leaves with the same name (for example "T-Shirts" under adult, children's, maternity and activewear clothing). Pick by `fullName`, never by `name`.
- Category metafields live in the `shopify` namespace and hold references to metaobject entries, not plain text. See queries.md before writing one.

## Step 3: Build the fact sheet

Make a short list of every fact the page could use. Each fact has a source: `store` (the field it came from), `merchant` (their words, quoted) or `label/photo` (something the merchant showed you). Template in [assets/before-after-template.md](assets/before-after-template.md).

- Facts to look for: what it is, who it is for, materials, size and measurements, weight, capacity, colour names, what is in the box, care, compatibility, where it is made, warranty, how it ships and how long, the return window, how to contact the shop.
- Anything missing or unclear becomes a question. Ask the questions in one short message, grouped, at most 6 at a time. Offer "skip" for each.
- Never fill a gap from the photo alone for specs (colour can be described for alt text, fabric cannot). Never take facts from another seller's listing or the supplier's marketing copy without the merchant confirming them (TR8).
- If the merchant does not know a fact, the page does not state it.

## Step 4: Draft the before/after

Draft each field from the fact sheet using the rules in [references/field-rules.md](references/field-rules.md). Do the fields in this order, because later fields reuse earlier ones:

1. **Category and category metafields** (PD4). Use Shopify's suggestion if the merchant sees one in the admin, or search the taxonomy (R2). Fill only the attributes the fact sheet supports.
2. **Option and variant names** (PD7). "Title" or "Default Title" on a product with real choices becomes the real option name (Size, Colour, Scent). Values use the words a shopper uses.
3. **Title.** What it is plus the key distinguishing facts. No price, promo words, shipping, store name or all caps.
4. **Description** (PD2, PD3, TR8). A short opening line, then scannable facts, then care, sizing and what is in the box. Only facts from the sheet.
5. **Image alt text** (IM3) for this product's images. What the real photo shows, plus the product name. A photo that shows the wrong product gets flagged, not hidden behind good alt text. Missing, weak or wrong photos, and alt text across the whole catalog, belong to `product-photos`.
6. **SEO title and meta description** (SE1, SE2). Unique to this product, written from the same facts.
7. **Size chart** when the product has sizes and the merchant gives real measurements.
8. **FAQ** from questions buyers really ask (the merchant's inbox, reviews, returns reasons), with answers from the fact sheet or the merchant.
9. **Trust block near the buy button** with real facts only: shipping time, return window, how to reach the shop, secure checkout. No fake badges, counters or "only 2 left".

Show one table: field, old value, new value, source of each fact, approval type (batch or per item). Long text goes in full under the table. Mark AI-written text as such and say the merchant can edit any line or reject it.

## Step 5: Claims check (G7, TR11)

Before asking for a yes, scan every new line. Hold for the merchant, with the reason, anything that says or implies:

- health, medical, "cures", weight loss, appearance change, "safe for babies", "hypoallergenic" or "non-toxic" without a test result the merchant can show;
- "best", "#1", "most popular", "loved by thousands" or any count, rating or result;
- origin: "Made in USA" (or made, built, crafted in a place) without proof the merchant can show; see field-rules.md;
- eco and "sustainable", "organic", "biodegradable", "plastic-free" without a certificate or a specific, provable fact;
- invented reviews, quotes, scarcity, timers, or a "was" price (send prices to `pricing-strategy`).

A held line stays out of the draft until the merchant gives proof or agrees to drop it.

## Step 6: Get the yes

- Batch yes with item opt-out: alt text, SEO title and meta description, a restructured description that adds no new fact.
- Yes per item: any new fact, the category (it changes the tax rate Shopify uses and can affect sales channels), each option rename, the size chart, each FAQ answer, the trust block, anything on a theme.
- Log the proposal (G4) before anything is applied.

If the product is sold out, or the merchant plans a preorder or wants wishlists, hand that part to `inventory-and-preorders`, which carries the options and the app disclosure rules. Do not add a preorder or ship date to the page without it.

## Step 7: Apply, read back, log

- **A:** mutations in [references/queries.md](references/queries.md): `productUpdate` (title, description, category, SEO, product metafields), `productOptionUpdate` (option and value names), `fileUpdate` (alt text), `metafieldsSet` and `metaobjectCreate` (category metafields, size chart, FAQ). Theme blocks with `theme_bash`, then desktop and mobile `theme_screenshot`, then `theme_commit` only after a yes; a preview store commit is live at once and has no undo. Never publish a theme without a separate yes.
- **B:** connector named actions, one item at a time: write, read back, log. Raw Admin API fallback only with a confirmation each time.
- **C:** `shopify store execute --allow-mutations`, one approved item per call, read back, log.
- **D and E:** give Sidekick prompts and admin paths in the order of Step 4. Ask the merchant to say when they are done, then re-read the public page.

After each write, read the field back (R1) and compare it with the approved value. If a write returns an error or an unclear result, stop, read the record, tell the merchant what you found and log it. Do not resend.

Sidekick prompt pattern (fill the brackets with approved values; one prompt per change):

```
On the product "[product title]", change the [field] from "[old value]" to "[new value]". Do not change anything else. Show me the change before saving.
```

For a description, paste the full approved text inside the prompt and add "Use this text exactly; do not add claims or details."

## Step 8: Save the before/after

Fill [assets/before-after-template.md](assets/before-after-template.md) and save it as `seller-starter/pdp-<handle>-before-after.md`. It holds the fact sheet with sources, the field table (old struck through, new in full), held claims and why, questions still open, what was applied with the read-back result, and what still needs the merchant. On A, add the before and after screenshots of the product page.

In chat, summarise in 5 lines or fewer: what changed, what is held and why, what still needs the merchant, where the file is, and which product to do next. Never claim the changes will raise sales or rankings.

## Step 9: Hand off

- Whole-store check or "what do I fix first": `store-audit`.
- Photos are missing, few, or show the wrong product, or alt text for the whole catalog: `product-photos`.
- Prices and "was" prices: `pricing-strategy` (G8). Bundles, kits and launch offers: `offers-and-discounts`.
- Look and feel of the product template: `store-redesign` (no copying another store, G9).
- Return, refund and shipping policy text for the trust block: `policies-and-compliance`.
- Google Shopping titles, GTINs and feed attributes: `google-shopping-feed`.
- Free-shipping threshold: `shipping-setup` for the rate, `offers-and-discounts` for a promotion.
- Visitors reach the page but do not buy: `sales-funnel-doctor`.
- Real reviews on the page: `reviews-and-social-proof`.
- SEO beyond one product (keyword map, collections, home page): `seo-starter`.
- How the product shows up in AI shopping channels: `ai-shopping-visibility`.
- Shipping times and rates for the trust block: `shipping-setup`.
- Sold out, preorders, wishlists: `inventory-and-preorders`.
- Brand voice for the copy, if there is no `seller-starter/brand.md` yet: `brand-and-positioning`.
- Anything else: the router `seller-starter`.

## References

- [references/field-rules.md](references/field-rules.md): rules per field with sources, the claims list, and what each store-audit check means here.
- [references/queries.md](references/queries.md): reads R1 to R3, the write mutations, and the schema findings from 2026-12-21.
- [assets/before-after-template.md](assets/before-after-template.md): the fact sheet and before/after file.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.

Sources checked 2026-12. Mutations and traps were run on a throwaway Shopify preview store on 2026-12-21; anything marked "verify before relying on this" was not confirmed on a primary page.
