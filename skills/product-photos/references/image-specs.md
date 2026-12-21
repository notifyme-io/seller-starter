# Image specs per channel

Facts about each channel's image rules, with the source and the date checked. Platforms change these often: if a rule here disagrees with what the merchant sees in the platform, the platform wins. If today is more than 6 months after the date checked, tell the merchant to re-check (G11).

## 1. The house default

One file that works on the store and on Google without changes:

- Square (1:1), 2048 x 2048 px, exported as high-quality JPEG (or PNG when it needs a transparent background).
- Product alone on one plain background for the main image, filling most of the frame. Google's best practice is that the product takes up no less than 75% and no more than 90% of the image.
- No added text, badges, logos, borders or watermarks on the main image.
- One distinct image per color or finish.
- File named `product-name-color-view.jpg`.
- Location data removed or never recorded (see SKILL.md Step 7).

Square is the default because it is the simplest shared shape for a collection grid and feeds. Apparel stores often prefer 4:5 portrait. Either is fine; mixing is not (PH6). Exporting in the sRGB color space keeps colors predictable on the web (judgment, not a platform rule).

## 2. Shopify online store (product media)

Source: https://help.shopify.com/en/manual/products/product-media/product-media-types and https://help.shopify.com/en/manual/products/product-media/add-media (checked 2026-12-21)

- Formats: PNG (Shopify calls it the best type for most product images), then JPEG; TIFF, BMP, GIF, SVG, HEIC and WebP are also accepted, including animated GIF and WebP.
- Size: any size up to 5000 x 5000 px or 25 megapixels, file under 20 MB.
- Square images: 2048 x 2048 px usually displays best.
- Shopify creates the smaller sizes automatically and serves the best format each browser supports.
- Main images need a consistent aspect ratio to display at the same size in collections.
- Up to 250 images, videos or 3D models per product. The first one is the main (featured) media, shown on collection pages, cart, checkout and home page.
- Videos: up to 10 minutes, 1 GB, 4K; .mp4, .mov or .webm, or a YouTube or Vimeo link.
- Variants: one assigned image per variant (https://help.shopify.com/en/manual/products/product-media/add-images-variants, checked 2026-12-21).
- Alt text: maximum 512 characters, about 125 or less recommended (https://help.shopify.com/en/manual/products/product-media/add-alt-text, checked 2026-12-21).
- Shopify's photography guide suggests aiming for web images of no more than 200 KB when you optimize them yourself, without compressing until the image looks blotchy (https://help.shopify.com/en/manual/products/product-media/product-photography, checked 2026-12-21). Because Shopify resizes and converts product images on delivery, this matters most for images placed directly in theme sections; check page speed with `store-speed-check` rather than shrinking product uploads by hand.

## 3. Shopify media editor output (AI edits)

Source: https://help.shopify.com/en/manual/ai-powered-tools/media-generation (checked 2026-12-21)

- Generated and edited images default to about 1 megapixel at the image's aspect ratio (larger inputs are scaled down, smaller ones up).
- Edited images save in the original format; transparent backgrounds must be saved as a new PNG.
- An invisible watermark is added to generated images. It does not restrict commercial use and cannot be removed.

## 4. Google Merchant Center (free listings and Shopping ads)

Source: https://support.google.com/merchants/answer/6324350 (Image link attribute, checked 2026-12-21). The Google & YouTube app on Shopify sends product images from the store to Merchant Center.

- Minimum: 500 x 500 px for all products from 2027-01-31 (announced on the page). Recommended: about 1500 x 1500 px or more.
- Maximum: 64 megapixels and 16 MB per file.
- Formats: JPEG, WebP, PNG, GIF, BMP, TIFF; the file extension must match the format.
- Main image must not contain: promotional text, calls to action, price, discount or shipping text, warranty claims, words like "best" or "new", barcodes or QR codes, watermarks, added logos or store names (allowed only when physically on the product), borders, placeholders, a logo instead of a photo, generic illustrations, or products not sold together with it.
- One distinct image per variant, showing the exact color, pattern, finish and material, one variant per image. Customized products show the customization.
- Product fills 75% to 90% of the image (best practice).
- Extra angles go in `additional_image_link`; a lifestyle image can go in `lifestyle_image_link`.
- AI images: all images created with generative AI must keep metadata saying so (for example the IPTC DigitalSourceType value TrainedAlgorithmicMedia, or CompositeSynthetic for composites). Do not remove it.
- Shoppers may be able to download the original image file, including embedded metadata such as camera details and location. Remove metadata you do not want shared, but never AI provenance metadata.
- Google may crop images slightly when it shows them. Merchant Center's "automatic image improvements" can fix minor issues such as overlays.
- Google's own Product Studio (in Merchant Center and the Google & YouTube app) can remove backgrounds, increase resolution and generate scenes. The same honesty rules apply.

Whether Shopify's invisible media editor watermark counts as the metadata Google asks for was not confirmed. Treat AI-edited images as AI images for Google: keep them out of the main image slot when possible, and never strip their metadata.

## 5. Google Search and Google Images (SEO)

Source: https://developers.google.com/search/docs/appearance/google-images (checked 2026-12-21)

- Google finds images in `<img>` elements, not in CSS backgrounds. Shopify themes already use `<img>` for product images.
- Alt text is the most important image metadata for Google. Make it descriptive and relevant; keyword stuffing looks like spam.
- Short, descriptive file names help a little (`black-kitten.jpg` beats `IMG00023.JPG`).
- Put images near related text.
- For the preview image Google picks (`og:image`, schema `image`): relevant to the page, not a logo or an image of text, no extreme aspect ratios, high resolution.

## 6. Meta (Facebook and Instagram shops and catalog ads)

Not verified: Meta's help and developer pages refused automated reading on 2026-12-21. Do not quote Meta size rules from memory. Before a catalog or ad upload, tell the merchant to check the current image requirements in Meta Commerce Manager or Ads Manager, which show errors for images that do not qualify. The house default (section 1) was chosen for Shopify and Google; confirm it against Meta's live rules.

## 7. Other channels

- Social posts and ad creative sizes: hand to `social-content-engine` and `paid-ads-builder`.
- Marketplaces and other sales channels: each has its own image rules; hand to `sales-channels-expansion`, and read the channel's own help page before uploading.
- Google feed setup beyond images: `google-shopping-feed`.
