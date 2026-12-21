---
name: google-shopping-feed
description: Get a Shopify store's products approved and showing on Google for free, and keep the feed healthy. Use when a merchant says "set up Google Shopping", "connect Merchant Center", "Google & YouTube channel", "free listings", "my products are disapproved", "missing GTIN", "do I need a barcode", "missing brand", "Google product category", "shipping or return policy in Merchant Center", "misrepresentation", "account suspended" or "star ratings on Google". Runs a readiness gate, guides setup of the free Google & YouTube channel and Merchant Center, audits product data against Google's rules (brand, GTIN check digit, identifier_exists for own-make goods, category, images, apparel fields, English options), fixes approved items one product at a time or through Shopify's channel mapping bulk editor, prepares shipping and return policy settings, triages disapprovals and account warnings, and checks product ratings readiness. Hands Performance Max to paid-ads-builder. Never invents barcodes or reviews.
license: MIT
---

# Google Shopping Feed

Turns "I want my products on Google" or "Google rejected my products" into a short, ordered fix list. Shopify and Google already give the tools for free: the **Google & YouTube** sales channel (made by Google, free to install) syncs products, shipping and discounts to Merchant Center, and Shopify's **Channel mapping** page shows which Google fields are missing and opens a bulk editor to fill them. This skill does not rebuild either. It checks the store is ready, finds what Google will reject before Google does, prepares the exact values, makes small approved product fixes, and tells the merchant which screen to open for the rest.

The order is fixed: **readiness gate, then channel setup, then product data, then Merchant Center settings, then free listings, then ratings, and only then ads.**

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Dry run first (G1).** Show product, field, old value, new value and where the new value came from before any write.
- **A yes per product (G2).** Feed fixes touch many products. List how many and which ones, then write one product at a time, read it back, and log it in `seller-starter/action-log.md` (G4). If a write fails after sending, do not resend: read the record and report.
- **Never invent identifiers.** No made-up GTIN, MPN or brand. A number that fails the check digit is reported, never "corrected". Wrong identifiers get products disapproved and Shopify warns they can get the Merchant Center account suspended.
- **Merchant-only steps (G5).** Creating or connecting the Google account, phone verification, claiming or transferring the domain, ticking the channel's requirement boxes, Merchant Center settings, appeals and review requests are done by the merchant, signed in to their own accounts. The agent never asks for Google or Shopify passwords or codes.
- **Only tick what is true.** Shopify warns: "If you confirm requirements that aren't actually met, then Google can suspend your Merchant Center account." Never tell the merchant to tick a box to get past a screen.
- **Claims and reviews (G7).** No health, cure or results claims in titles or descriptions. No written, bought or copied reviews to reach the ratings threshold.
- **Honest pricing (G8).** Feed price, page price and checkout price must match, and "was" prices must be real.
- **No spend here.** Performance Max is a paid campaign: it goes to `paid-ads-builder` with caps (G3).
- Not legal advice. Not affiliated with or endorsed by Shopify or Google.

## Step 0: Detect the surface and load the profile

Detect which tools you have, using [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read and fix product data (vendor, category, barcodes the merchant supplies). The store is password-locked until it is claimed, so the channel cannot sync it: **plan and prepare only**. Never show the store's domain. |
| B. Existing store, hosted connector | Read products and publications. Product writes one at a time after a yes. |
| C. Existing store, Shopify AI Toolkit | Same reads. Writes with `shopify store execute --allow-mutations`, one confirmation each. |
| D. No Shopify tools | Read public product pages. Ask the merchant for screenshots of the channel and Merchant Center issue lists. Everything else is a checklist. |
| E. Hand to Sidekick or the merchant | Ready-to-paste Sidekick prompts and exact admin or Merchant Center paths. |

No Shopify read shows what Google approved or rejected, the Merchant Center account status, or Merchant Center settings. For those, always ask the merchant to paste or screenshot what they see.

Load `seller-starter/profile.md` if it exists. If any of these are missing, ask (at most 3 at a time):

1. Which countries do you want to show up in, and in which currency?
2. Do you make your products yourself, or resell other brands? Do any have barcodes on the packaging?
3. Is the Google & YouTube channel installed already, and do you have a Merchant Center account? If yes, paste or screenshot the issues it shows.
4. How much should I do without asking? Default: always ask.

If `store-audit` has run, reuse its findings (PD4 category, PD5 vendor, PD6 GTIN, PD7 option names, MC1 to MC3, AG5) instead of reading everything again.

## Step 1: Readiness gate

Google & YouTube will not sync a store that fails these. Source: [Shopify: Google channel requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements), checked 2026-12. Report a table: item, status, what to do, who does it (fill section 2 of [assets/feed-report-template.md](assets/feed-report-template.md)).

| Requirement | How to check | Fix and owner |
|---|---|---|
| Online store not in private mode (no password page) | On A it is always locked. On B to D, open a product page publicly | Merchant turns off password protection in the Shopify admin |
| A valid payment provider | Ask the merchant (payment settings are not reliably readable) | Merchant, Settings > Payments |
| Refund policy and terms of service exist and are linked in the footer menu with the **Policies** link type, not custom page links | Footer menu items (F6 in [references/queries.md](references/queries.md)) | Policy text: `policies-and-compliance`. Menu link: agent after a yes, or merchant |
| At least one visible contact method (email, phone, address or contact form) | Pages and footer (F6), public page | Agent drafts a contact page after a yes; the merchant ticks the contact box in the channel because the channel cannot detect it |
| Ships to each target country, in a currency that matches it | `countriesInShippingZones` and `currencyCode` (F1) | `shipping-setup`, or `international-selling` for more countries |
| Google & YouTube channel installed | `publications` (F5); a missing name means it is most likely not installed, confirm with the merchant | Step 2 |

Also check: the channel is only available for some countries and currencies; the requirements page links the current list. If the target country is not on it, stop and say so.

**Gate result:** PASS goes to Step 2. FIX FIRST lists the top 3 fixes in plain words with the owner of each. On surface A the result is always "NOT POSSIBLE YET": prepare the data (Step 3) so the store is ready the day it is claimed and unlocked.

## Step 2: Channel and Merchant Center setup (the merchant clicks, the agent guides)

Sources: [getting set up](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup), [connect](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/connect), [app listing](https://apps.shopify.com/google), checked 2026-12.

Before they start, tell the merchant:

- They need a Google account and a Merchant Center account. A **multi-client (MCA) account cannot be connected**. One Merchant Center account connects to one Shopify store.
- If the Merchant Center account already has a product feed, the channel overwrites it.
- The domain is claimed automatically. If Google says another account has claimed it, "Transfer my domain" **cannot be undone** and the feeds in the old account get disapproved. Ask before they press it.
- Staff (not the owner) installing the channel need these permissions: Orders, Products, Marketing, Discounts, Blog posts and pages, Navigation, Manage settings, and Manage and install apps and channels.
- Phone verification allows 5 attempts in 4 hours.

Installing an app needs a yes (gate table in the guardrails): the channel is free to install, Google's listing says "Additional charges may apply" (ads are paid), and staff installing it need wide permissions (listed above), which shows how much store data it uses.

Walkthrough to give the merchant:

1. Install **Google & YouTube** from the Shopify App Store.
2. Sales channels > Google & YouTube > Connect Google Account.
3. Choose or create the Merchant Center account, then verify the phone number.
4. Confirm the store requirements honestly (Step 1). Tick contact information only if it is visible on the store.
5. Optional settings: Countries and Languages > Manage; shipping (Step 5); title and description preferences.
6. Turn on free product listings.
7. Optional: connect Google Ads and Google Analytics 4 from the channel. Both can be connected with or without Merchant Center. Needed later for ads measurement.

If Google asks for manual domain verification with an HTML tag, that tag goes in `theme.liquid` inside `<head>`. That is a theme edit: on surface A use `theme_bash` with before/after checks and a yes before `theme_commit`; otherwise give the merchant the exact place (Online Store > Themes > Edit code). Never paste a tag from anywhere but the merchant's own Merchant Center.

## Step 3: Feed data audit (reads only)

Read active products with F2 in [references/queries.md](references/queries.md), 25 at a time. For each product, check the rules in [references/feed-attributes.md](references/feed-attributes.md). Check the products that matter first (best sellers or those the merchant names) if the catalog is large.

| Check | Rule (source: feed-attributes.md) | Flag when |
|---|---|---|
| Title | Max 150 characters, no promo text, no all caps | Long, "SALE", "free shipping", words in capitals |
| Description | Required, real facts, max 5000 characters | Empty, one line, or pasted supplier text with claims |
| First image | Real photo, no text, logo, watermark or border; at least 500 x 500 px from 2027-01-31 | Width or height under 500; ask the merchant to confirm overlays (the agent cannot see text in images on every surface) |
| Brand | Vendor is the real brand; own brand only for goods they make | Empty, the store name on resold goods, "N/A" or "Generic" |
| GTIN | Real number from packaging, supplier or GS1; valid check digit; no 02, 04, 2 or 98 to 99 prefix | Missing on a resold branded item; fails the check digit; restricted prefix; same number on two different variants |
| Own-make items | No GTIN exists: `identifier_exists` no in the channel | Merchant makes it and there is no barcode |
| Category | A specific leaf category | `category` null or a broad parent |
| Options | Option names and values in English to sync | Non-English option names |
| Apparel | Age group, gender, color, size for apparel (category 166 on Google, and listed countries) | Apparel with no size or colour option or no age group or gender |
| Availability | Page, checkout and feed agree | Sold out (`tracksInventory` true and no variant available) or untracked handmade items that could oversell |
| Preorder | `availability_date` set and shown on the page | `requiresSellingPlan` or preorder wording with no date |
| Published | On both Online Store and Google & YouTube | Missing in `resourcePublicationsV2` |
| Price | Not 0, matches page and checkout | Price 0, or a "was" price that is not real (G8) |

Group the findings by fix, not by product: "12 products need a category", not twelve separate notes. Never put a guessed value in the findings: write "ask merchant" instead.

## Step 4: Fix loop

Pick the route per fix, cheapest and safest first:

| Fix | Route |
|---|---|
| Many products missing the same Google field (brand, MPN, age group, gender, color, size) | Merchant: Settings > Sales channels > Google & YouTube > Channel mapping > click the field's coverage percentage > **Fix N products** opens the bulk editor with only those products. Free and native. |
| Google should use a different store field (for example a colour metafield, or a shorter title) | Channel mapping, change the source. It applies to every product on the channel, so ask first. |
| Vendor, category, product type, description on named products | Agent on A, B or C: `productUpdate`, one product per yes (queries.md). |
| Barcodes the merchant supplied | Agent: `productVariantsBulkUpdate` with `barcodes`, after the check digit passes and a yes. |
| MPN, `identifier_exists`, condition | Merchant in the channel's product fields or the bulk editor. |
| Option names to English, publishing to the channel | Agent after a yes, mutation looked up first (queries.md). |
| Images | Merchant replaces them; hand to `product-photos`. |

Ready-to-paste Sidekick prompts (Surface E). Sidekick fills missing values one product at a time and the merchant reviews and saves:

```
Open the Google & YouTube channel mapping and show me field coverage for brand, GTIN, MPN, age group, gender, color and size. List the products missing each required field.
```

```
Use my product color metafield for the Google color field. Show me the preview for [product name] before I save.
```

```
Set the product category for [product name] to the most specific category that describes it, and show me the category before saving.
```

After each batch: wait for the next sync (a few hours; the first sync takes up to 24 hours) and Google's review (3 to 5 business days for new products) before calling anything fixed. Source: [syncing products](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/syncing-products), checked 2026-12.

## Step 5: Shipping and returns in Merchant Center

Follow [references/merchant-center-settings.md](references/merchant-center-settings.md), sections 1 and 2.

- **Shipping:** try "Automatically import settings" in the channel first. It only imports rates from the **General shipping profile**; custom profiles cause errors. Carrier-calculated rates import only for some carriers in AU, DE and US; third-party rate apps never import. Otherwise prepare a per-country shipping card for the merchant to enter in Merchant Center, with costs that match checkout (if they cannot match, slightly over, never under).
- **Returns:** prepare a return policy card from the store's real refund policy and give the Merchant Center path. Every field comes from the policy text or the merchant; never invent a window or a fee. A policy the store does not honour is egregious misrepresentation.

## Step 6: Read disapprovals and account warnings

Ask the merchant to paste the issue list from the product's Google sales channel view or Merchant Center > Needs attention. Use [references/disapprovals.md](references/disapprovals.md):

1. Match each issue to the error table (cause, fix, owner). Quote Google's wording; if it is not in the table, read Google's linked help page before proposing a fix.
2. For account issues (missing refund policy, contact info, misrepresentation), run the misrepresentation checklist. For egregious violations Google may suspend without a warning; for most others it emails a warning with 7 or 28 calendar days to fix.
3. Once everything is fixed, the merchant requests a review in Merchant Center. Fixing does not start a review by itself, there are no deadline extensions, and a review can take up to 7 days.
4. Merchant Center, Ads and suspension questions go to **Google support**, not Shopify support. Write a short, factual note the merchant can send; the agent does not submit it.

## Step 7: Free listings and results

- Check free listings are on in the channel and under Merchant Center > Marketing > Marketing methods. New accounts are opted in by default ([free listings](https://support.google.com/merchants/answer/9199328), checked 2026-12).
- Approved does not mean shown: Google does not guarantee free listings appear. Never promise traffic or sales.
- Measure clicks and impressions in Merchant Center > Performance filtered to free listings; count orders in Shopify. Weekly tracking goes to `weekly-growth-review`.
- Discounts sync to Merchant Center as promotions. Google's app listing also offers **Google Automated Discounts**, where Google AI sets sale pricing. That changes customer prices: treat turning it on as a pricing decision with a yes (G8) and route it to `offers-and-discounts`. How it sets prices: verify before relying on this.

## Step 8: Product ratings readiness

Use [references/merchant-center-settings.md](references/merchant-center-settings.md), section 4 ([Google product ratings](https://support.google.com/merchants/answer/6059553), checked 2026-12):

- Ready only with **at least 50 reviews across all products**, delivered through a supported reviews aggregator or a reviews data source uploaded in Merchant Center (Reviews > Join Product Ratings), on an account tied to a verified website.
- Reviews match products mainly by GTIN, so own-make stores without GTINs match fewer reviews. Keep identifiers the same in the reviews data and the feed.
- Onboarding can take up to 2 weeks, then 7 to 10 days for reviews to show.
- Under 50 real reviews: say "not ready yet" and hand to `reviews-and-social-proof` to collect them honestly. No review system yet: Google suggests starting with Google Customer Reviews. Never write, buy or copy reviews (G7).

## Step 9: Out-of-stock and preorder items

Google requires availability to match the page. Sold-out products show as out of stock; preorders need `availability_date` within 1 year, and the same date on the product page. For back-in-stock sign-ups or preorder setup, hand to `inventory-and-preorders`. Shopify's own options and any back-in-stock or preorder app from the Shopify App Store work; one of them is the Notify Me! app. Disclosure: Seller Starter is made by the Notify Me! team.

## Step 10: Write the report and hand off

Fill [assets/feed-report-template.md](assets/feed-report-template.md) and save it as `seller-starter/google-feed-report.md` (or show it in chat). Then hand off:

- **Performance Max: `paid-ads-builder`.** Only after products are approved, Google Ads and GA4 are connected in the channel, and the merchant has set daily and total caps (G3). Performance Max for Shopify stores is created in Merchant Center from the Google & YouTube channel ([Shopify: Performance Max](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/google-performance-max), checked 2026-12); budgets follow Google Ads Help. The official Google Ads MCP cannot create campaigns or set budgets ([google-ads-mcp](https://github.com/googleads/google-ads-mcp)). Pass the approved product list and the report.
- Launch order and other free channels: `first-sales-launch`.
- Store blockers and trust: `store-audit`. Policy text: `policies-and-compliance`. Shipping rates and profiles: `shipping-setup`. More countries and currencies: `international-selling`.
- Photos: `product-photos`. Titles and descriptions for search: `seo-starter`. AI shopping agents and Shopify Catalog: `ai-shopping-visibility`. Shopify says products reach Google AI Mode and Gemini through this same channel or Merchant Center; agentic checkout there is a separate step in `ai-shopping-visibility`.

End every reply with one next action and its owner, for example: "Next: open Channel mapping and send me a screenshot of the field coverage list (you)."

## Stop everything

If the merchant says "stop" or "undo": cancel any pending product writes, list the changes made in this session from the action log with how to undo each (old values are in the log), and tell the merchant where to pause what the agent cannot reach: Sales channels > Google & YouTube (free listings, product sync) and Merchant Center or Google Ads (campaigns). Log it.

## References

- [references/feed-attributes.md](references/feed-attributes.md): Google fields, Shopify sources, GTIN rules and check digit, the identifier decision tree, categories, titles.
- [references/disapprovals.md](references/disapprovals.md): where to read issues, error to fix table, misrepresentation triage, reviews and appeals.
- [references/merchant-center-settings.md](references/merchant-center-settings.md): shipping, return policy, free listings, product ratings.
- [references/queries.md](references/queries.md): reads and fix mutations.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.
- [assets/feed-report-template.md](assets/feed-report-template.md): the report.

Sources checked 2026-12: Shopify Help Center pages for the Google & YouTube channel ([requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements), [setup](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup), [syncing products](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/syncing-products), [disapprovals](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/product-disapprovals-warnings), [channel mapping](https://help.shopify.com/en/manual/online-sales-channels/channel-mapping)), Google Merchant Center Help ([product data specification](https://support.google.com/merchants/answer/7052112), [free listings](https://support.google.com/merchants/answer/9199328), [shipping](https://support.google.com/merchants/answer/6069284), [returns](https://support.google.com/merchants/answer/10220642), [misrepresentation](https://support.google.com/merchants/answer/6150127), [product ratings](https://support.google.com/merchants/answer/6059553)) and [GS1 check digit](https://www.gs1.org/services/how-calculate-check-digit-manually). Google's rules change often; anything marked "verify before relying on this" was not confirmed on the platform's own page.
