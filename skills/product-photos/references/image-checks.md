# Image checks (PH1 to PH14)

How `product-photos` reads a store's images and decides what to fix. Shared rules: [guardrails.md](guardrails.md). Channel specs and their sources: [image-specs.md](image-specs.md). Checked 2026-12.

Where a check overlaps `store-audit`, its id is given (IM1, IM2, IM3, TR8) so both skills report the same thing the same way. Thresholds marked "judgment" are Seller Starter defaults, not platform rules.

## 1. Read the images

### A (Shopify MCP) and C (AI Toolkit)

The product and media part of this query is the `store-audit` Q2 shape, validated on a preview store 2026-12-20. The variant `media` part was not validated: if the tool rejects it, look up `ProductVariant` with `graphql_schema` (A) or the docs (C) and use the field it lists for a variant's image.

```graphql
query ProductImages($first: Int!, $after: String) {
  products(first: $first, after: $after, query: "status:active", sortKey: TITLE) {
    pageInfo { hasNextPage endCursor }
    nodes {
      id handle title productType descriptionHtml
      onlineStoreUrl onlineStorePreviewUrl
      options { name values }
      mediaCount { count }
      media(first: 20) { nodes { id alt mediaContentType ... on MediaImage { image { url width height } } } }
      variants(first: 50) { nodes { id title selectedOptions { name value } media(first: 1) { nodes { id } } } }
    }
  }
}
```

Variables: `{"first": 20}`, then add `"after": "<endCursor>"` until `hasNextPage` is false. The first media node is the main image.

### B (hosted connector)

Use the connector's product read or search action and read each product's images, alt text and variants. Ask one product at a time if the connector returns little per call.

### D (no Shopify tools)

- `https://<store>/products.json?limit=250&page=N`: each image has `src`, `width`, `height`, `position` and `variant_ids`, but no alt text (checked 2026-12-21 on a public store).
- Alt text: read the `alt` attributes of the product images in the product page HTML.
- Password-protected stores return nothing: ask for screenshots.

### Looking at the images

PH3, PH4, PH10, PH11, PH12 and PH13 need eyes. If you can view images, open the main image and a few others per product (the `url` from the query; Shopify CDN URLs accept a `width` parameter, for example `&width=800`, to load a smaller copy). Describe what you see in plain words. If you cannot view images, ask the merchant for product page screenshots and mark the visual checks "unknown", never "pass".

## 2. The checks

### PH1. Every active product has an image (= IM1)
- Why: without an image a product cannot be listed on most channels and rarely sells.
- Detect: `mediaCount.count` is 0, or no image node.
- Pass: ok = every active product. bad = any without.
- Fix: merchant shoots it (shot list). Never fill the gap with an AI-made product image or a stock photo of a similar item.

### PH2. Three or more images per product (= IM2)
- Why: shoppers want several angles, detail and scale.
- Detect: count image nodes. Name which base shots (SKILL.md Step 4) are missing.
- Pass: ok = 3 or more. warn = 1 or 2. (Judgment.)
- Fix: merchant, from the shot list.

### PH3. Main image is clean
- Why: Google disapproves main images with promotional text, price or shipping text, calls to action, added logos or watermarks, borders, barcodes, placeholders ("coming soon"), or other products not sold with it. A clean main image also reads better in the collection grid.
- Detect: look at the first image of each product.
- Pass: ok = product only, nothing added. bad = any of the above (bad only if the merchant plans Google listings; otherwise warn).
- Fix: use a clean shot as the main image and move graphics (size charts, feature callouts) to later positions. Reorder after a yes listing the products.

### PH4. The photo shows what ships (extends TR8)
- Why: a photo of a different product, color, size or set is misleading, and it causes returns and bad reviews.
- Detect: compare each image with the title, variant names and description (material, color, size, what is included). Look for: a different item (for example a taper candle on a jar candle listing), a color that does not match the variant name, props or extra pieces that look included, a supplier photo of a different version. Ask the merchant to confirm with the product in hand.
- Pass: ok = every image matches. bad = any mismatch.
- Fix: merchant replaces the photo. Until then, move it off the main position or remove it after a yes. Never "fix" the mismatch by editing the photo to look like the product.

### PH5. Each color or finish has its own image
- Why: shoppers and Google expect the image to match the option they pick. Google asks for a distinct image per variant showing its exact color, pattern and material. Shopify allows one assigned image per variant, with more images in the product gallery.
- Detect: for options that change how the product looks (color, finish, material, pattern), check that each variant has an assigned image and that they differ. Size-only options can share one.
- Pass: ok = each visual option has its own image. warn = some share. bad = all variants show one color.
- Fix: merchant shoots each option (shot #7). Agent assigns variant images after a yes listing them.

### PH6. Main images share one aspect ratio
- Why: Shopify notes that main images in a collection only display at the same size when they share an aspect ratio; mixed shapes make the grid look messy.
- Detect: width divided by height for each main image. Group them.
- Pass: ok = all within 2% of one ratio. warn = two or more ratios. (Judgment.)
- Fix: pick one ratio (1:1 is the simplest; 4:5 suits apparel). Crop in the media editor (Crop and transform, then Square or Freeform), or Extend the background if cropping would cut the product. Reshoot if neither works.

### PH7. Main image resolution
- Why: Google requires at least 500 x 500 px for all products from 2027-01-31 and recommends about 1500 x 1500 px or more. Shopify says 2048 x 2048 px usually displays best for square images.
- Detect: the shorter side of each main image (`width`, `height`).
- Pass: ok = 1500 px or more. warn = 500 to 1499 px. bad = under 500 px.
- Fix: re-export from the original file, or reshoot. Upscaling a small image does not add real detail. AI-edited images from Shopify's media editor come out near 1 megapixel, so check them here too.

### PH8. Upload limits
- Why: files over the limit fail to upload or fail on a channel.
- Detect: only when the merchant has the original files (sizes are not in the query). Shopify: up to 5000 x 5000 px or 25 megapixels, under 20 MB. Google: up to 64 megapixels and 16 MB.
- Pass: ok = within both. warn = within Shopify, over Google.
- Fix: export at about 2048 px on the long side, high quality, which keeps files well under both limits.

### PH9. Alt text present and honest (extends IM3)
- Why: screen readers and image search rely on it.
- Detect: `alt` empty; alt longer than about 125 characters (Shopify's recommendation; 512 is the maximum); the same alt on every image of a product; alt that is only the file name or the title; keyword lists; prices, offers or claims; alt that describes something the photo does not show.
- Pass: ok = every image has accurate alt text. warn = 50% to 99%. bad = under 50%. (Judgment, same as IM3.)
- Fix: agent drafts alt text from what each photo shows plus the product name and variant, shows old and new, applies after one batch yes with item opt-out (section 3).

### PH10. Source and rights
- Why: another shop's photos are not the merchant's to use (G9). Supplier photos that appear on many shops make a store look like every other one, and some suppliers do not allow reuse.
- Detect: ask the merchant where each set of photos came from: own, supplier (with permission?), licensed stock, AI, or unknown. Look for supplier hosting in image links or descriptions (for example `alicdn.com`), watermarks of other brands, and identical photos to the supplier listing. The merchant can run a reverse image search (for example Google Lens) on a main image to see how many other shops use it.
- Pass: ok = own photos, or supplier and stock photos used with permission or a license. warn = supplier photos with permission but widely used. bad = copied from another shop or an image search, or source unknown.
- Fix: replace bad ones first. For warn, add at least the main image and one in-use shot of their own.

### PH11. AI edits are honest
- Why: an AI edit that changes the product misleads buyers (see [ai-editing-rules.md](ai-editing-rules.md)), and Google requires AI-generated images to keep their AI metadata.
- Detect: ask which images were made or edited with AI. Look for signs: warped text or logos on the product, odd reflections or shadows, a product that floats or has the wrong scale, details that differ between images of the same product.
- Pass: ok = AI only changed the setting, and the product is unchanged. bad = AI changed or invented the product, or added items that do not ship.
- Fix: replace with the original photo (media editor: Revert to original) or a reshoot. Keep allowed AI scenes as extra images, not the main one.

### PH12. One consistent look
- Why: mixed backgrounds, light and angles make a small store look like a pasted-together catalog.
- Detect: look at the main images side by side (the collection page). Note background colors, light (warm, cool, harsh), camera angle and how much of the frame the product fills.
- Pass: ok = one background and angle for main images. warn = two styles. bad = every product different. (Judgment.)
- Fix: write the style rules at the top of the shot list. Quick fix: Color background in the media editor to give every main image the same plain background; the lasting fix is a reshoot with one setup.

### PH13. Scale and in-use shot
- Why: "how big is it?" and "what does it look like in real life?" are questions a studio shot cannot answer.
- Detect: is there at least one image showing size (in a hand, on a body, next to a known object, or with dimensions) and one in use or in a real setting?
- Pass: ok = both. warn = one. bad = neither.
- Fix: shots #4 and #5 in the shot list.

### PH14. File names and weight
- Why: Google Images reads file names; very heavy images slow pages.
- Detect: file names in image URLs such as `IMG_0423`, `DSC_`, `photo-1` or random strings. Page speed is checked by `store-speed-check`.
- Pass: ok = descriptive names. warn = camera names. (Polish only.)
- Fix: rename files before the next upload (`product-name-color-view.jpg`). Do not re-upload working images only to rename them unless the merchant wants to.

## 3. Writes

**Alt text** (validated in `store-audit` 2026-12-20), with the MediaImage id from section 1:

```graphql
mutation FixAlt($files: [FileUpdateInput!]!) {
  fileUpdate(files: $files) {
    files { id alt }
    userErrors { field message }
  }
}
```

Variables: `{"files": [{"id": "gid://shopify/MediaImage/...", "alt": "..."}]}`. Read the product back afterwards and compare.

**Reorder, assign a variant image, upload, remove:** this file does not pin these mutations. On A, search with `graphql_schema` (operation `mutation`, search `media`), read the full description of the one you pick, and load Shopify's `admin-graphql` skill before an upload. On B use the connector's product image action. Each needs a yes that lists the products and images (G2). Removing an image from a product does not delete the file from Content > Files; deleting a file needs its own yes.

## 4. Score line for the fix list

Count, per check: ok, warn, bad, unknown. Report "PH4: 1 bad (Cedar & Moss image 2 shows a different candle)" rather than a percentage score. Do not invent a store-wide photo grade.
