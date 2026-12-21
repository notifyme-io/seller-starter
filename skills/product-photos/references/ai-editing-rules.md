# Honest AI image editing

AI tools make it easy to change a photo. This file draws the line between editing that helps shoppers see the real product and editing that misleads them. Shared rules: [guardrails.md](guardrails.md) (G7 claims, G9 IP). Checked 2026-12-21. Not legal advice: when a decision matters, tell the merchant to check it with a qualified advisor in their country.

## 1. The rule

**The product in the image is the product the buyer receives.** AI may change what is around the product (background, setting, light on the scene, framing). It may not change, add to, or invent the product, and it may not suggest something the buyer will not get.

Why this is a hard rule:

- **UK.** A misleading action includes "an overall presentation which is likely to deceive the average consumer", even when each piece of information is true (Digital Markets, Competition and Consumers Act 2024, section 226: https://www.legislation.gov.uk/ukpga/2024/13/section/226, checked 2026-12-21).
- **US.** "Unfair or deceptive acts or practices in or affecting commerce" are unlawful (15 U.S.C. 45(a)(1): https://www.law.cornell.edu/uscode/text/15/45, checked 2026-12-21).
- **EU.** From 2 August 2026, anyone using an AI system to generate or manipulate image content that is a "deep fake" must disclose that it is AI-generated or manipulated. The AI Act defines a deep fake as AI content that resembles existing persons, objects, places, entities or events and would falsely appear to a person to be authentic or truthful (AI Act Article 50(4) and Article 3(60): https://artificialintelligenceact.eu/article/50/, checked 2026-12-21). How this applies to product scenes is not settled: verify before relying on this, and default to labeling AI scenes (section 5).
- **Google.** All images created with generative AI must keep metadata that says so; do not remove it (https://support.google.com/merchants/answer/6324350, checked 2026-12-21).
- **Shopify.** Shopify's media generation page says it "doesn't support or endorse uploading images from the web or copyright infringement" (https://help.shopify.com/en/manual/ai-powered-tools/media-generation, checked 2026-12-21).
- **Trust.** Buyers who get something different from the photo return it and leave bad reviews.

## 2. Allowed, allowed with care, never

### Allowed (no label needed)

- Crop, straighten, rotate, resize (keep the aspect ratio locked; Shopify warns that resizing without it distorts the image).
- Correct brightness, contrast and white balance so the colors match the real product in daylight.
- Remove dust, lint, stray hairs and fingerprints that the buyer will not receive.
- Replace the background of a real photo with a plain color, or make it transparent.
- Remove a prop that is not included.

### Allowed with care, as an extra image, with a label

- An AI-generated scene or background behind a real photo of the product (a kitchen counter, a park bench).
- Extending a background to fit a new crop.
- Conditions: the product pixels come from the real photo; the scale is right; the product sits on a surface, not floating; nothing in the scene looks like part of the product or the package; the scene does not imply a use the product is not made for. Keep it out of the main image slot when possible (resolution, Google rules, honesty). Label it (section 5).

### Never

- Generate the product itself, or any image of the product that is not based on a real photo of it. If a product is made to order or not yet produced, photograph a real sample. A 3D render or mockup must be labeled "render" next to the image and in the description, and must never be the main image for Google (Google disallows mockups and illustrations that do not show the physical product).
- Change the product's color, shape, size, proportions, material, texture, finish, label, logo or text.
- Hide flaws, seams, marks or variation that the buyer will receive (for example handmade variation: show it).
- Add accessories, extra pieces, fillings or contents that do not ship.
- Make the product look bigger or fuller than it is.
- Use AI people as if they were real customers, real reviews or a real "results" story. Edited before and after images. AI "customer photos". (G7: these count as fake reviews or misleading claims.)
- Smooth skin, slim bodies or remove blemishes in images that show what a beauty, health or fitness product does.
- Use photos from other shops, image searches or social media as the input for AI editing (G9).
- Remove AI watermarks or provenance metadata.

## 3. Shopify's media editor (free first)

Open any product image in the Shopify admin to get the media editor. From the Shopify Help Center (checked 2026-12-21):

- **Color background**: go to the media file in the admin, click its thumbnail, then click Color background. The subject is detected automatically; use "Choose subject" to correct it. Pick a swatch or enter a color code, then Save or Save as new.
- **Generate**: click Generate, type a short prompt, Submit, then Save or Save as new.
- **Extend**: Crop and transform, pick the aspect ratio, widen the canvas with the slider, then extend (desktop only).
- **Alt text suggestions**: the editor may suggest alt text. Review it before accepting.
- **Revert to original**: undoes all edits to an image, even after saving. A revert cannot itself be undone.

Facts to tell the merchant:

- Output is about 1 megapixel at the image's aspect ratio. Check the size before using an edited image as the main image (PH7).
- Transparent backgrounds must be saved as a new PNG.
- An invisible watermark is added to generated images and cannot be removed. Shopify does not claim ownership of the images and does not restrict their use.
- Plan note: the page says media generation with Sidekick is available on the Basic, Grow, Advanced and Plus plans, and also says that "for a limited time" it is available on all plans at no extra cost. Check in the admin.
- Unused generated scenes are deleted when the editor closes unless saved.
- Prefer **Save as new** for AI scenes, so the original photo stays.

Shopify's prompt tips for Generate:

- 3 to 7 words, short keywords or phrases separated by commas. It is not a chatbot; avoid long instructions.
- Put the real size in the prompt so the scene is scaled right: "8oz jar candle", "26 x 18 inch suitcase".
- Say what the product rests on so it does not float: "drink bottle sitting on table".
- Useful keywords: location (indoors, outdoors), light (warm even light, overcast, studio lights), color (muted, bright), angle (front shot, closeup, from above).

Sidekick can also generate images, including images with transparent backgrounds (Sidekick page, update dated 2026-10-24: https://www.shopify.com/sidekick, checked 2026-12-21; https://www.shopify.com/magic now redirects to it). The same rules apply to anything Sidekick makes.

Google's Product Studio (Merchant Center and the Google & YouTube app) offers background removal, higher resolution and generated scenes. Same rules. Other AI apps and tools: same rules, plus check that their terms allow commercial use of the output.

## 4. Ready-to-paste prompts

**Media editor, Generate** (edit the size and surface to match the real product):

```text
8oz amber jar candle sitting on oak table, warm even light, cozy living room, front shot
```

```text
ceramic mug 12oz sitting on kitchen counter, morning window light, muted colors
```

**Media editor, Color background**: no prompt. Use the store's one background color from the shot list (for example a light warm gray), the same for every main image.

**Sidekick, alt text** (paste in Sidekick in the Shopify admin):

```text
For these products: [titles], write alt text for every image that describes exactly what that photo shows, plus the product name and the color or variant. Keep each under 125 characters. No keywords lists, prices, offers or claims, and do not describe anything the photo does not show. Show me every image with its old and new alt text before saving anything.
```

**Sidekick, consistent main images**:

```text
For these products: [titles], show me each main image. For any main image that is not on a plain [color] background, make an edited copy with a [color] background using the original photo, saved as a new image. Do not change the product itself in any way: same color, shape, size, label and details. Do not set any edited image as the main image until I have approved it.
```

Never put the Notify Me! app (made by the same team as Seller Starter) in a Sidekick prompt.

## 5. Labels for AI scenes

Default for any AI-generated scene or background (allowed with care):

- Alt text says so: "Linen apron in sage on a model kitchen counter, AI-generated background".
- One plain line in the product description, near the photos or at the end: "Some photos show this product in AI-generated settings. The product itself is shown as it ships."
- Keep the AI metadata and Shopify's watermark in the file.

Plain background removal or replacement on a real photo does not need a label (judgment): it does not create a scene that could falsely appear authentic.

## 6. Check every AI image before it goes live

Side by side with the original, and with the real product in hand:

- [ ] Same color under daylight.
- [ ] Same shape and proportions; nothing warped, melted or extra.
- [ ] Logo, label and printed text unchanged and readable.
- [ ] Nothing added that does not ship; nothing that ships is hidden.
- [ ] Realistic scale and grounding (no floating, no giant product on a tiny table).
- [ ] Not the main image, or, if it is, it passes PH3 and PH7.
- [ ] Labeled (section 5) if it shows an AI scene.
- [ ] Merchant approved this exact image. Logged (G4).
