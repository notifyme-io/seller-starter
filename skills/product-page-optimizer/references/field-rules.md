# Field rules

One section per field, in the order the skill drafts them. Each rule says what to write, what never to write, which store-audit check it closes, and where the rule comes from. "Judgment" means the rule is our own house style, not a platform limit.

Every field follows the same three rules:

1. Only facts from the fact sheet (store data, the merchant's words, a label or photo the merchant showed). A missing fact is a question.
2. Plain, specific words a shopper would use. No keyword lists, no filler ("high quality", "premium", "perfect for everyone").
3. Show old value, new value and source. The merchant can edit any line or reject AI-written text entirely.

## 1. Product category and category metafields (PD4, MC2)

What Shopify says (https://help.shopify.com/en/manual/products/details/product-category, checked 2026-12):

- The category unlocks category metafields (called product attributes in the taxonomy), for example size, neckline, sleeve length type, fabric, target gender and color for shirts.
- Category metafields can be connected to variant options, which is what powers color swatches.
- The category is used for Shopify Tax rates. A wrong category can mean too much or too little tax.
- It helps channels such as Google and Facebook. A product has one category and one product type.
- Shopify gives AI-powered category and metafield suggestions in the admin.
- "New categories might not be compatible with sales channels. Review your product's sales channels before modifying a published product's category."
- Return reasons offered to customers are based on the category.

Rules:

- Pick the most specific leaf (`isLeaf: true`) whose `fullName` matches what the product is and who it is for. Several leaves can share a name; read the whole path.
- Changing the category needs a yes per item, with the tax and sales channel notes above said in plain words. If the product is already published, ask the merchant to check its sales channels first.
- Fill a category metafield only when the fact sheet supports it (fabric from the label, not from the photo). Leave the rest empty.
- Product type is free text the merchant uses for their own filters. Do not overwrite a type the merchant set unless they agree.

## 2. Option and variant names (PD7, PD8, MC2)

- An option named "Title" with real choices, or values like "Option 1", becomes the real name: Size, Colour (or Color, match the store's language), Scent, Material, Pack size.
- Values use shopper words and stay consistent across products in the store ("Small" everywhere, not "S" on one product and "Small" on the next). Ask before renaming values the merchant uses in other systems (SKUs, a warehouse, a marketplace).
- Renaming an option or value changes what shoppers see on the page and in the cart. Yes per item.
- If the option should be linked to a colour swatch, the category metafield and option link is set in the admin or with `linkedMetafield` on `productOptionUpdate`; propose it only when the category has that attribute.
- A product with only "Default Title" and no real choices is fine. Leave it.

Source: `productOptionUpdate` (https://shopify.dev/docs/api/admin-graphql/latest/mutations/productOptionUpdate, checked 2026-12): option positions must be sequential and every option must be used by at least one variant. Default limit of 2048 variants per product: stated in the `productVariantsBulkUpdate` schema description, checked 2026-12-21.

## 3. Title

- What it is, then the facts that tell it apart: brand or line if the merchant uses one, product type, key attribute (material, size, scent, colour) when it matters for the choice.
- Put the most important words first. Google says titles can be up to 150 characters but shoppers often see about 70 or fewer (https://support.google.com/merchants/answer/6324415, checked 2026-12). For the store page, shorter and readable wins (judgment).
- Never: price, "sale", "free shipping", the store name, "best", emoji, all caps, a list of keywords.
- Changing the title can change what shoppers recognise in ads and emails. Ask whether the handle (URL) should stay the same; by default keep it, so links keep working. If the handle does change, set `redirectNewHandle: true`.
- Google Merchant: AI-generated titles sent in a feed go in `structured_title` with `digital_source_type` set to `trained_algorithmic_media` (same source). That is the feed's job; hand it to `google-shopping-feed`.

## 4. Description (PD2, PD3, TR8, TR11)

Structure (judgment, matches store-audit PD3):

1. One or two plain sentences: what it is and who it is for.
2. A short list of the facts that decide the purchase (material, size, capacity, what is in the box, compatibility).
3. Care, sizing or how to use.
4. Shipping and returns only as a link or one line from the real policy; the detail lives in the trust block and policy pages.

Rules:

- Every sentence must trace to a fact on the sheet. If a sentence has no source, delete it.
- Keep the merchant's own voice and true details they already wrote. Remove pasted supplier text the merchant cannot confirm (TR8).
- Use headings and lists in HTML (`<h3>`, `<ul>`), not images of text.
- Shopify Magic or Sidekick can draft the text in the admin. If the merchant uses them, check the result against the fact sheet before it is saved. Exact Magic behaviour: verify before relying on this.
- Example from the pack's demo: a candle description rewrite was held because burn time, jar size and wick facts were missing. The skill asked the merchant; it did not fill the gap.

## 5. Image alt text (IM3)

- Describe what the real photo shows, plus the product name: "Oak serving board, 40 cm, with sliced bread on a linen cloth." Google's example of good alt text is a short, specific description such as "Dalmatian puppy playing fetch", and it warns against keyword stuffing (https://developers.google.com/search/docs/appearance/google-images, checked 2026-12).
- Each image gets its own alt text. Variant images name the variant ("in green").
- A photo that shows a different product, a supplier watermark or a mock-up gets flagged to the merchant. Good alt text never hides a wrong photo.
- Decorative images (spacers, patterns) can stay empty if the theme supports it; product photos are never decorative.
- Google also suggests descriptive file names and placing images near related text (same source). Renaming files is optional; `fileUpdate` can do it but the extension must match.
- Shopify allows up to 512 characters and recommends 125 or less (https://help.shopify.com/en/manual/products/product-media/add-alt-text, checked 2026-12-21). Keep it to one sentence.
- This pass covers this product's images only. Alt text across the catalog, missing or weak photos, and photo edits belong to `product-photos`.

## 6. SEO title and meta description (SE1, SE2)

- SEO title: the product name plus one distinguishing fact, then the store name if room allows. Around 60 characters is a common target so it is not cut off (judgment, not a Google limit).
- Meta description: one or two sentences from the same facts, unique to this product. Google says there is no length limit but snippets get truncated, each page should have its own description, product pages can include facts such as price and maker, and keyword lists are not useful (https://developers.google.com/search/docs/appearance/snippet, checked 2026-12). Aim for about 150 to 160 characters (judgment).
- Google may still show other text from the page. Do not promise the snippet.
- If the SEO title would be the same as the product title, leave it empty: Shopify then uses the product title and reads back `null` (seen 2026-12-21).
- Shopify's own field counters in the admin: verify before relying on this.

## 7. Size chart

- Only real measurements from the merchant (their own chart, the maker's chart with permission, or measured samples). State the unit (cm or in) and how to measure.
- Never convert a vague fit note into numbers, and never copy a chart from another brand.
- Where it lives (pick the first that works):
  1. The theme already has a size chart, size guide or popup block: grep the theme (R3) and use it.
  2. A page with the chart, linked from the product page.
  3. A `size_chart` metaobject linked by a product metafield and shown with a theme block (mutations in queries.md). Good when several products share one chart.
- Whether Shopify has a native size chart feature for every theme: verify before relying on this. Do not tell the merchant one exists unless you found it in their theme or admin.

## 8. FAQ

- Questions come from real sources: the merchant's inbox, chat logs, reviews, return reasons, or questions the fact sheet could not answer. Do not invent questions to fill space.
- Answers use the fact sheet or the merchant's words. "We don't know yet" is an honest answer; leave the question out instead.
- 3 to 6 questions is usually enough (judgment).
- Google stopped showing FAQ rich results in Search on 2026-05-07 and removed the documentation on 2026-06-15 (https://developers.google.com/search/updates, checked 2026-12). Write the FAQ for shoppers and AI answers. Do not add FAQPage markup to chase a rich result, and do not promise one.
- Store it in the description (simple), on a theme block, or in an FAQ metaobject the block reads.

## 9. Trust block near the buy button (TR4, TR8, TR11)

Only true, checkable facts, each with its source:

- Shipping: real processing and delivery times from the merchant or the shipping settings, by region if they differ.
- Returns: the real window and condition from the refund policy, linked. If no policy exists, send the merchant to `policies-and-compliance` first.
- Contact: a real email, chat or phone the merchant answers.
- Payment: "Secure checkout" is fine because Shopify checkout is used; do not add payment logos the store does not accept.
- Reviews: only a real rating from a real review app, with the real count. No stars without reviews.

Never: fake badges ("as seen on", "certified", "guaranteed best price"), visitor or sales counters, "only 2 left" unless it reads real stock, timers that reset, invented guarantees (G7, G8). On A, add it as a theme block next to the buy button, with desktop and mobile screenshots before the commit.

## 10. Claims list (G7, TR11)

Hold these for the merchant, with the reason, until they show proof or drop the line:

| Claim | Why it is held | Source |
|---|---|---|
| Health, medical, "cures", weight loss, appearance change | Needs evidence; can make the store a blocker | guardrails G7, store-audit TR11 |
| "Best", "#1", counts, ratings, results | Made-up numbers are not allowed | guardrails G7 |
| "Made in USA" or "made, built, crafted in [place]" | An unqualified US-origin claim needs final assembly in the US, all significant processing in the US, and all or virtually all components made and sourced in the US | https://www.law.cornell.edu/cfr/text/16/323.2 and 323.1, checked 2026-12 |
| Eco, organic, biodegradable, plastic-free, sustainable | Needs a certificate or a specific provable fact | guardrails G7 |
| Reviews, quotes, "customers love" | Only real reviews from real buyers | guardrails G7 |
| "Was" price, "only X left", countdown | Price and scarcity rules | guardrails G8 |

EU sellers: the General Product Safety Regulation (EU) 2023/988 asks online listings to show maker and safety information. Exact list: verify before relying on this; hand to `policies-and-compliance`.

## How this maps to store-audit

| Check | Closed by |
|---|---|
| PD2, PD3, TR8 | Description |
| PD4, MC2 | Category, category metafields |
| PD5 | Vendor (only from the merchant) |
| PD6 | Not here: real barcodes come from the merchant or `google-shopping-feed` |
| PD7 | Option and variant names |
| PD8 | Not here: a theme fix (`store-redesign`); re-check the `?variant=` link after renaming options |
| PD1, PD11 | Not here: `pricing-strategy` |
| PD9, PD10 | Not here: `inventory-and-preorders` |
| IM1, IM2 | Not here: `product-photos`; flag what is missing |
| IM3 | Alt text |
| SE1, SE2 | SEO title and meta description |
| SE9 | Theme's product structured data; check it still renders after a theme change |
| TR4 | Trust block shows real reviews only if the store has them; getting reviews is `reviews-and-social-proof` |
| TR11 | Claims check |
| MC1 | Title, description, image, price and availability all present after the pass |
