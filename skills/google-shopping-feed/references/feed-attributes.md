# Feed attributes: what Google needs and where it comes from in Shopify

**Checked 2026-12.** Main sources: [Google product data specification](https://support.google.com/merchants/answer/7052112), [Shopify: syncing products to Google](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/syncing-products), [Shopify: channel mapping](https://help.shopify.com/en/manual/online-sales-channels/channel-mapping). Google changes this spec often. If Merchant Center or the channel says something different from this file, trust Merchant Center and tell the merchant.

## How a Google field gets its value

The Google & YouTube channel builds the feed from the store. Each Google field has a default source in Shopify (for example brand comes from the product vendor by default). The merchant can change the source on the channel's **Channel mapping** page (Settings > Sales channels > Google & YouTube > Channel mapping > Edit mappings), and can map a product field, a variant field or a metafield. Money fields such as price cannot be used as mapping sources. A mapping applies to every product on that channel, not to one category; a single product or variant can only get its own value (an override in the bulk editor) on a field that combines sources or uses Liquid. Google data entered in the channel itself (such as age group or gender) is stored in metafields with the `mm-google-shopping` namespace, and the channel's mappings already use them. Source: [channel mapping](https://help.shopify.com/en/manual/online-sales-channels/channel-mapping), checked 2026-12.

**Field coverage** on the same page shows, per Google field, how many published products have a value, and a "Fix N products" button opens the bulk editor with only the products missing that field. This is the free native way to fill gaps in many products at once. Sidekick can also suggest mapping rules there, but it adds missing values for one product at a time. Same source.

Do not write `mm-google-shopping` metafields directly with GraphQL unless you first read the keys the store already uses (see [queries.md](queries.md), F4). This file does not pin those key names.

## Attribute table

"Shopify source" is the default. Ask the merchant before changing a mapping, because it affects every product on the channel.

| Google attribute | Required? | Shopify source (default) | Rules to check |
|---|---|---|---|
| `id` | Yes | Set by the channel | Max 50 characters. Leave it to the channel. |
| `title` | Yes | Product title (mapping can change it) | Max 150 characters. No promotional text such as "free shipping", no all caps. Sentence case avoids the "Excessive capitalization" error. |
| `description` | Yes | Product description | Max 5000 characters. Real product facts, no promotional text. Missing description is a common sync error. |
| `link` | Yes | Product URL on the online store | Product must be available on both Online Store and Google & YouTube, or the landing page is "unavailable". Store must not be password protected. |
| `image_link` | Yes | First product image | Must show the product accurately. Formats: JPEG, WebP, PNG, non-animated GIF, BMP, TIFF. No upscaled images or thumbnails, no promotional text, watermarks or borders, no placeholder or generic images. AI-generated images must keep their IPTC DigitalSourceType metadata. From 2027-01-31 Shopify says images must be at least 500 x 500 px; until then Merchant Center warns "Image too small for upcoming enforcement". |
| `availability` | Yes | Inventory and availability | `in_stock`, `out_of_stock`, `preorder` or `backorder`. Must match the product page, checkout and structured data. |
| `availability_date` | Only for preorder or backorder | Not mapped by default (verify in Channel mapping) | Up to 1 year ahead. The same date must be shown on the product page. |
| `price` | Yes | Variant price | Must match the page, structured data and checkout, in the target country's currency, not 0, and not require a membership. US and Canada exclude tax; other countries include VAT or GST. |
| Discounts | Optional | Shopify discounts | The channel syncs them to Merchant Center as promotions. Any "was" price must be real (G8). |
| `brand` | Yes for new products (except movies, books, music) | Product vendor | Max 70. Use your own brand only if you make the product (private label, your own handmade goods). Never "N/A", "Generic" or the store name on resold goods. Leave empty only for truly unbranded goods. |
| `gtin` | Depends; strongly recommended when one exists | Variant barcode (`barcodes`) | See the GTIN rules below. Never guess or make one up. |
| `mpn` | Only when there is no manufacturer GTIN | Entered in the channel (stored in `mm-google-shopping`) | Only the manufacturer's own part number. A wrong MPN gets the item disapproved. |
| `identifier_exists` | Optional, default yes | Set in the channel | See the decision tree below. |
| `google_product_category` | Optional | Shopify product category (`category`) | One category, ID preferred. If none is set Google assigns one, which can cause errors. Pick the most specific (leaf) category. |
| `product_type` | Optional | Product type | Max 750 characters. Only the first value is used. |
| `condition` | Required if used or refurbished | Set in the channel | Set it for every used or refurbished item. |
| `item_group_id` | Required for variants in BR, FR, DE, JP, UK, US, and for all variants on free listings | Set by the channel from the product | All variants of one product share it. |
| `age_group`, `gender`, `color`, `size` | Required for apparel targeted at BR, FR, DE, JP, UK, US, and for free listings in Apparel & Accessories (category ID 166) | Option values (color, size) and channel fields (age group, gender) | Options and variant names must be in English to sync. |
| `shipping` | Required in many countries (list below) | Shipping settings (General profile) or Merchant Center | See [merchant-center-settings.md](merchant-center-settings.md). |
| `return_policy_label` | Optional | Merchant Center | Max 100. Only to point a product at an exception return policy. |
| Unit pricing | Optional | Channel fields | Only where the merchant sells by weight or volume. |

Extra identifiers for some kinds of goods (from Shopify's syncing page): media needs a UPC, EAN or JAN; books need an ISBN.

Shipping cost (settings or attribute) is required for free listings in: AU, AT, BE, BR, CA, CZ, DK, FI, FR, DE, GR, HU, IN, IE, IL, IT, JP, NZ, NO, PL, PT, RO, SK, KR, ES, SE, CH, NL, UK, US. Source: [Google free listings](https://support.google.com/merchants/answer/9199328), checked 2026-12.

## GTIN rules

From the [Google product data specification](https://support.google.com/merchants/answer/7052112), checked 2026-12:

- Accepted formats: UPC-12 (North America), EAN-13 (Europe and most of the world), JAN (Japan), ISBN-13 (books), ITF-14 (multipacks).
- The last digit is a GS1 check digit and must be valid.
- Restricted prefixes: numbers starting 02, 04 or 2 are for internal or restricted use, and 98 to 99 are coupons. Google does not accept these as product GTINs.
- Bundles you put together use the GTIN of the main product. A product you customise keeps the original GTIN and is marked as a bundle or custom in the channel (verify the exact field in the channel before relying on this).
- An incorrect GTIN gets the item disapproved, and Shopify warns that wrong identifiers can lead to account suspension ([syncing products](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/syncing-products), checked 2026-12).

### Checking the check digit (reading only, no writes)

Method from [GS1: how to calculate a check digit manually](https://www.gs1.org/services/how-calculate-check-digit-manually), checked 2026-12:

1. Take every digit except the last one (the check digit).
2. Starting from the digit just left of the check digit and moving left, multiply the digits by 3, 1, 3, 1 and so on.
3. Add the results.
4. Subtract the sum from the nearest multiple of ten that is equal or higher. The result must equal the last digit.

GS1's own example: 629104150021 gives a sum of 57, and 60 minus 57 is 3, so the full GTIN-13 is 6291041500213.

A failed check digit or a restricted prefix means "ask the merchant where this number came from". Never correct the digit yourself: a GTIN that passes the math can still belong to another product. Only the manufacturer, the supplier's paperwork, the packaging, or the merchant's own GS1 membership can confirm it.

## Decision tree: GTIN, MPN, brand and identifier_exists

Ask the merchant these in order, per product (or per group of similar products):

1. **Do you make this product yourself (own brand, handmade, private label made for you)?**
   - Yes, and you have not bought GS1 barcodes: no GTIN exists. Brand = your own brand name (vendor). MPN only if you assign real part numbers you use consistently; otherwise none. Set `identifier_exists` to no in the channel. Do not buy or invent barcodes just for Google.
   - Yes, and you bought GS1 barcodes for it: use those, one per variant.
2. **You resell another brand's product.** Brand = the manufacturer's brand, not your store name.
   - The packaging or supplier sheet has a UPC, EAN, JAN or ISBN: put it in the variant barcode (one per variant, they differ by size and colour).
   - No GTIN but the manufacturer gives a part number: brand plus MPN in the channel.
   - Neither exists (true for some custom or vintage goods): `identifier_exists` no.
3. **Used, vintage or one-of-a-kind items:** set `condition` correctly; GTIN only if the original one is known for sure.

Setting `identifier_exists` to no when a GTIN or brand plus MPN really exists can also get the item disapproved. The rule from Google: set no only when the item has neither a GTIN nor an MPN-plus-brand combination (media: no GTIN; apparel: no brand). When set to no, still send the identifiers the item does have.

## Categories

- Shopify's product category (Standard Product Taxonomy) feeds the Google category. Read the current one from `category { id fullName }`.
- Find candidates with the taxonomy search in [queries.md](queries.md) (F3) and choose a leaf (`isLeaf: true`) that describes the item, not the store.
- Apparel categories (Apparel & Accessories, ID 166 on Google's side) bring the extra required attributes above.

## Titles and descriptions that pass review

- Lead with what the item is, then the facts that separate variants: brand, product type, material, size or colour where relevant.
- No promotional text in titles ("sale", "free shipping", "best price"), no all caps, no keyword lists.
- No health, cure or weight-loss claims, which can trigger the "unreliable claims" misrepresentation issue (see [disapprovals.md](disapprovals.md)). Same rule as G7.
- Use only facts from the product record or the merchant. Never invent materials, certifications, origin or results.
- To send a shorter title to Google only, map the Google title to a metafield in Channel mapping. The store title stays as it is.
