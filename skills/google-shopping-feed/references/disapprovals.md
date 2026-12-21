# Feed errors, disapprovals and account warnings

**Checked 2026-12.** Sources: [Shopify: product disapprovals and warnings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/product-disapprovals-warnings), [Shopify: syncing products](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/syncing-products), [Google: misrepresentation policy](https://support.google.com/merchants/answer/6150127), [Google product data specification](https://support.google.com/merchants/answer/7052112).

## Where to read the problems

| Where | What it shows | Who reads it |
|---|---|---|
| Shopify admin > Products > open a product > Sales channels > Google | Sync errors for that product | Merchant, or the agent on a surface that can read it (none of the Shopify GraphQL reads in this pack can; see [queries.md](queries.md)) |
| Google & YouTube channel > Overview > Product listings | Product listings status for the channel | Merchant |
| Merchant Center > Needs attention, and product diagnostics | Item and account issues with Google's wording and the "View fix" button | Merchant (Google account) |

Do not use the Admin search filter `product_publication_status:<id>-rejected` or `-needs_action`. On 2026-12-20 it was silently ignored and returned every product. Ask the merchant to paste or screenshot the issue list instead.

## Timing, so nobody panics too early

- First sync: up to 24 hours. Later changes: a few hours.
- Google reviews new products in 3 to 5 business days.
- Synced data expires in Merchant Center after 30 days; the channel refreshes it while it stays connected.

Source: Shopify syncing and disapprovals pages above, checked 2026-12.

## Item errors: cause, fix, who does it

"Agent" means the agent makes the change on surface A, B or C after a yes per product (G1, G2), then reads it back and logs it (G4). "Merchant" means a step only the merchant can do in the admin, the channel or Merchant Center.

| Error (as shown) | Usual cause | Fix | Who |
|---|---|---|---|
| Missing description | Empty or very short description | Write a factual description from the merchant's facts (no invented claims, G7) | Agent with a yes, or Sidekick prompt |
| Missing image | No product image | Add a real product photo (hand to `product-photos`) | Merchant uploads; agent can set alt text |
| Image too small for upcoming enforcement | Image under 500 x 500 px; enforced from 2027-01-31 | Replace with a larger original, never an upscaled copy | Merchant |
| Promotional overlay on image | Text, logo, watermark or border on the main image | Use a clean product shot as the first image | Merchant uploads; agent can reorder media after a yes |
| Unavailable landing page / page not found | Product not published to Online Store, store password protected, or product deleted | Publish to both Online Store and Google & YouTube; remove the password | Agent can publish after a yes; password is merchant-only |
| Missing GTIN or MPN | Resold branded item with no barcode in Shopify | Add the real barcode per variant, or brand plus MPN in the channel, or `identifier_exists` no for own-make items. See the decision tree in [feed-attributes.md](feed-attributes.md) | Agent writes barcodes the merchant supplied; MPN and `identifier_exists` in the channel by the merchant |
| Incorrect or invalid GTIN | Wrong check digit, restricted prefix, or a number that belongs to another product | Ask where the number came from. Remove it or replace it with the confirmed one. Never "fix" the digit | Merchant confirms; agent writes |
| Missing brand | Empty vendor | Set vendor to the real brand (own brand only if they make it) | Agent with a yes |
| Excessive capitalization | All caps words in title | Sentence case | Agent with a yes |
| Missing or wrong apparel attributes (age group, gender, color, size) | Apparel without those fields, or option names not in English | Fill them via Channel mapping field coverage and the bulk editor; rename options to English | Merchant in the bulk editor, or agent for option renames after a yes |
| Price mismatch | Feed price differs from the page or checkout | Find which of the three numbers differs and why; fix the source, not the feed | Agent investigates; fix depends on the cause |
| Availability mismatch | Page says sold out while feed says in stock, or the reverse; untracked inventory | Turn on tracking with real counts or fix the page | Agent with a yes |
| Missing shipping / shipping cost | No shipping zone for the target country, rates in a custom profile, or carrier rates not supported there | Put the rate in the General profile, or set shipping in Merchant Center. See [merchant-center-settings.md](merchant-center-settings.md) | Merchant (Shopify shipping settings or Merchant Center) |
| Missing preorder date | `preorder` without `availability_date` | Add the date, and show the same date on the product page | Merchant in the channel; page text by agent with a yes |
| Policy violation on an item (restricted product, claims) | Product or text breaks a Google policy | Read the named policy. Remove the claim or stop listing the item | Merchant decides |

If an error is not in this table, quote Google's exact wording to the merchant, open the linked Google help article, and say what you found there. Do not guess the fix.

## Account-level problems

Common account issues on Shopify stores, from Shopify's disapprovals page: missing refund policy, not enough contact information, and misrepresentation. All three are fixed on the store, then reviewed by Google.

### Misrepresentation triage

From [Google's misrepresentation policy](https://support.google.com/merchants/answer/6150127), checked 2026-12:

**Egregious (Google may suspend without a warning):** false identity or contact details, impersonating a brand, hiding where the business is or where goods ship from, refusing refunds that the policy promises, dishonest pricing (hidden fees, undisclosed shipping or return costs, hidden recurring charges), hiding handling delays or restocking fees.

**Not egregious (warning first, usually 7 or 28 days to fix):** offers the store cannot actually fulfil, unreliable claims (for example a "miracle cure").

What to check on the store, in this order (most of it overlaps `store-audit` and `policies-and-compliance`):

1. Contact: a real email, phone, address or contact form, visible on the site, matching Merchant Center.
2. Policies: refund policy and terms of service exist and are linked in the footer with the Policies link type. Refund terms match what actually happens.
3. Business identity: an About page that says who runs the store and where goods ship from. No borrowed brand names or logos.
4. Pricing: no hidden fees at checkout; shipping cost and return costs stated before checkout; real "was" prices only (G8).
5. Claims: no health, cure or results claims (G7); no fake reviews or badges.
6. Fulfilment: no listing items that cannot be shipped; handling time stated honestly.

### Getting reviewed again

- Shopify: fixing the problem does not start a review on its own. The merchant must request a review in Merchant Center after every issue is fixed. Google gives no deadline extensions. A review can take up to 7 days.
- Google: edited items are re-reviewed automatically. For an account issue use Needs attention > View fix, or "I disagree with the issue" if the merchant believes Google is wrong (a bulk option exists). Account reviews take about 7 business days.
- Google may email at least 7 days before a suspension, except for egregious violations (circumventing systems, coordinated deceptive practices, counterfeit goods, unauthorised pharmacies, unacceptable business practices).

The agent prepares the checklist and a short, factual appeal note for the merchant to submit. The agent never submits an appeal, never ticks a requirement box, and never claims something was fixed before it is.

### Who supports what

Merchant Center, Google Ads and suspension problems are handled by Google support, not Shopify support (Shopify disapprovals page, checked 2026-12). The Google & YouTube channel itself is managed by Google ([requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements)). Say this plainly so the merchant contacts the right team.
