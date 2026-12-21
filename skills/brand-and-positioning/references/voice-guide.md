# Brand voice guide and visual handoff

Used by Step 5 (voice) and Step 6 (visual handoff) of the brand-and-positioning skill.

## 1. Where the voice comes from

Build the voice from three things, in this order:

1. **The buyer** from the positioning step: how they talk, what they care about, what makes them hesitate.
2. **The merchant**: how they write in chat with you, how they talk about the product. A voice the merchant cannot keep up in a support reply will not last.
3. **The product and price level**: a $12 gift and a $400 tool should not sound the same.

Do not build it from a brand the merchant admires. If they name one, describe it in adjectives only (playful, dry, formal) and never reuse its sentences or taglines (G9).

## 2. Voice guide format

Keep it to one page. Fill this in the brand file:

```text
Voice in one line: <e.g. "A friend who knows candles, talking to you at your kitchen table.">

Traits (this, not that):
- <warm>, not <gushing>
- <plain>, not <technical>
- <confident>, not <pushy>
- <optional fourth>

Form:
- Person: "we" for the store, "you" for the shopper (or "I" if one person runs it and wants that)
- Contractions: yes / no
- Sentence length: short / mixed
- Reading level: plain, about what a 12 to 14 year old reads easily
- Emoji: none / only in social and email / anywhere
- Capitals: sentence case for headings and buttons (default) / title case
- Prices and offers: stated plainly with the end date; no "insane deals", no fake urgency (G8)

Words we use: <the buyer's own words from intake>
Words we avoid: <claims the store cannot back, hype words, jargon, words a rival owns>
```

## 3. Sample lines (write fresh for this store)

Write one of each from the brand file facts. They show the voice in action and give other skills a pattern.

| Where | Sample |
|---|---|
| Home page headline | <what it is and who it is for, in under 10 words> |
| Home page sub line | <the one problem it solves, or the main proof point> |
| Product description opener | <the moment the buyer needs it> |
| Near the add to cart button | <a true reassurance: returns, shipping time, size help> |
| Sold-out note | <honest, says what happens next> |
| Welcome email subject | <plain, no clickbait> |
| Support reply opener | <how a question is answered> |
| Social bio (150 characters or fewer) | <same as or close to the Brand assets short description> |

Before showing them, check each against the claims list in about-page.md section 4.

Other skills read this section before writing copy: `product-page-optimizer`, `lifecycle-flows`, `email-campaigns`, `social-content-engine`, `customer-support-setup`, `seo-starter`.

## 4. Voice check (use on any copy)

- Does it sound like the voice line and the traits?
- Would the merchant say this to a customer face to face?
- Is every claim in it backed by a proof point in the brand file?
- Did it use any "words we avoid"?
- Is it one idea per sentence, in plain words?

## 5. Visual handoff for store-redesign

This skill records decisions; `store-redesign` turns them into a theme. Because the merchant owns these choices, `store-redesign` treats them as the merchant's own assets (its class a), which it may match faithfully.

### Logo

Record one of: "has a logo" (file type, who made it, does the merchant own the rights: yes, no or unsure), "needs a logo", or "text logo for now". A text logo in a clean font is fine for a new store. Shopify's free Logo Maker exists for a first version (https://www.shopify.com/tools/logo-maker, checked 2026-12). Any logo should pass the name check, and must not imitate another brand's mark or lettering (G9).

For Shopify's Brand assets: a default logo (PNG or JPEG, at least 512 pixels wide) and a square logo for social channels, which may be cropped to a circle (Shopify Help, Managing brand assets, read 2026-12).

### Colors

- If the merchant already uses colors (packaging, labels, an existing logo), record those hex values first. They win.
- Otherwise suggest two or three starting colors from the buyer and the three-word feeling: a background, a text color and one accent. Name each with a role. `store-redesign` and Shopify's design tools will build the full palette later.
- Check every text and button pair with the formula below: body text at least 4.5:1, large text (24 px, or about 18.7 px bold) and buttons, input borders and focus rings at least 3:1 (WCAG 2.2 AA). If a pair fails, change lightness and keep the hue.
- Brand assets take a primary color, a contrasting color for it, and secondary colors. Secondary colors are not available on the Starter plan (Shopify Help, read 2026-12).

Contrast formula (WCAG 2.2, same as `store-redesign`):

```text
For each of R, G, B (0 to 255):
  c = value / 255
  c_lin = c / 12.92                       if c <= 0.04045
  c_lin = ((c + 0.055) / 1.055) ^ 2.4     otherwise
L = 0.2126 * R_lin + 0.7152 * G_lin + 0.0722 * B_lin
contrast = (L_lighter + 0.05) / (L_darker + 0.05)
```

Check values: `#767676` on `#FFFFFF` is 4.54:1 (passes body text); `#999999` on `#FFFFFF` is 2.85:1 (fails). Compute, do not estimate.

### Type direction

Record the direction by classification, not a specific paid font: for example "headings: a warm old-style serif; body: a plain grotesque sans". Add candidate families from the Shopify font library so the redesign starts from something that exists:

| Classification | Candidates in the Shopify font library |
|---|---|
| Grotesque sans | Work Sans (`work_sans_n4`), Inter (`inter_n4`) |
| Humanist sans | Manrope (`manrope_n4`), Assistant (`assistant_n4`) |
| Old-style serif | Lora (`lora_n4`) |
| Monospace | Anonymous Pro (`anonymous_pro_n4`) |
| Others (geometric sans, slab serif, high-contrast serif) | See `store-redesign`; mark "verify" |

The handles above were seen working in Shopify themes by the Seller Starter test run on 2026-12-20. Mark every font "verify in the theme's font picker" in the brand file; Shopify retires library fonts from time to time. Use at most two families.

### Feeling, photos and "never look like"

- **Feeling in the first three seconds:** three words (for example "calm, warm, handmade").
- **Photo style:** in words (daylight, plain background, hands in shot, no people, flat lay). Only the merchant's own or properly licensed photos.
- **Never look like:** brands or styles the merchant must not resemble, including the closest competitor.

## Sources (read 2026-12)

- WCAG 2.2 relative luminance and contrast: https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
- Shopify Brand assets: https://help.shopify.com/en/manual/promoting-marketing/managing-brand-assets
- Shopify Logo Maker: https://www.shopify.com/tools/logo-maker
- Font handles: Seller Starter `store-redesign` test notes, 2026-12-20 (seen as real setting values or confirmed by render).
