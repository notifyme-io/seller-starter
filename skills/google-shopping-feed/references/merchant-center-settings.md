# Merchant Center settings: shipping, returns, free listings, product ratings

**Checked 2026-12.** Everything in this file is done by the merchant, signed in to their own Google account (G5). The agent reads the store, prepares the exact values, and gives the click path. Menu names change; if a path does not match what the merchant sees, use Merchant Center's own search and tell them which step differed.

## 1. Shipping

Sources: [Shopify: set up the Google & YouTube channel](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup), [Google: shipping settings](https://support.google.com/merchants/answer/6069284), checked 2026-12.

Why it matters: in many countries a missing shipping cost gets offers disapproved, and Google requires shipping info for free listings in AU, AT, BE, BR, CA, CZ, DK, FI, FR, DE, GR, HU, IN, IE, IL, IT, JP, NZ, NO, PL, PT, RO, SK, KR, ES, SE, CH, NL, UK and US ([free listings](https://support.google.com/merchants/answer/9199328)).

### Option A: import from Shopify (try first)

Path in Shopify: Sales channels > Google & YouTube > Overview > Settings > Product feed > Shipping settings > **Automatically import settings**.

Before the merchant switches it on, the agent checks (with the merchant, since shipping profiles are not in this pack's reads):

- [ ] The rates for each target country are in the **General shipping profile**. Rates in custom profiles do not sync correctly and cause errors.
- [ ] There is a shipping zone for every country the merchant wants to list in.
- [ ] Rate type: flat rates work. Carrier-calculated rates import only for some carriers in AU, DE and US. Anything else (including rates from third-party shipping apps) must be set by hand in Merchant Center.
- [ ] Handling time: the channel uses the Shopify average by default. Transit time comes from custom flat rates that have a transit time set.

### Option B: set shipping in Merchant Center

Path: Merchant Center > Products & store (or Settings) > Shipping and returns > Shipping policies > Add shipping policy. Up to 20 shipping policies per country.

Prepare this card for the merchant, one per country, using numbers from their Shopify settings:

```
Country: [code]    Currency: [currency of that country]
Cost type: [free | free over [amount] | flat [amount] | carrier | by price | by weight | table]
Order cut-off time: [time and time zone]
Handling time: [min]-[max] business days      (state what really happens)
Transit time: [min]-[max] business days
Matches the store's checkout? [yes / no, explain]
```

Rules: shipping in Merchant Center must match what checkout charges; if it cannot match exactly, Google says to slightly overestimate, never underestimate. A product with no shipping service for its country and currency is disapproved. Later automatic updates from Shopify can overwrite manual Merchant Center edits, so pick one method per country and note it in the report.

## 2. Return policy

Source: [Google: return policies](https://support.google.com/merchants/answer/10220642), checked 2026-12. Google recommends adding one for free listings ([free listings](https://support.google.com/merchants/answer/9199328)).

Path: Merchant Center > Products & store > Shipping and returns > Return policies > Add return policy.

Read the store's refund policy (on B and C with the policy read; on A legal policies are scope-blocked, so ask the merchant to paste it or read the public page). Fill this card only from what the policy actually says. If the policy is silent on a field, ask; never invent a term.

```
Policy URL: [public URL of the refund policy, viewable without logging in]
Countries: [list]
Accepts returns: [all items | defective only | no returns]
Exchanges: [yes / no]
Item condition accepted: [new / used / either]
Return window: [N days | lifetime]
Return method: [by mail | in store | drop-off], label: [customer pays | free label | merchant pays]
Return shipping cost: [amount and currency, or free]
Restocking fee: [amount or percent, or none]
Refund processed within: [N days]
Exceptions: [products that differ, use return_policy_label, max 100 characters]
```

Google's checks: the policy must cover change-of-mind returns (if returns are accepted), be readable without logging in, and say the same thing on the website and in Merchant Center. Status shows as Verified, Pending or Rejected. A refund policy the store does not honour is egregious misrepresentation ([policy](https://support.google.com/merchants/answer/6150127)), so the card must describe real practice. Changing the policy text itself goes to `policies-and-compliance` (not legal advice).

## 3. Free listings

Sources: [Google: free listings](https://support.google.com/merchants/answer/9199328), [Shopify: Google listings](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/shopping-on-google/google-listings), checked 2026-12.

- Free listings can show on Google Search, Images, Lens, YouTube, Gemini, the Shopping tab and the Business Profile products module.
- New Merchant Center accounts are opted in by default. Check under Merchant Center > Marketing > Marketing methods. In the Shopify channel, check that free product listings are turned on.
- Being approved does not guarantee impressions. Say this plainly; no promised traffic.
- Measure in Merchant Center > Performance, filtered to free listings: clicks and impressions. Count sales in Shopify orders (hand to `weekly-growth-review`), not from Google's numbers alone.
- The Shopping experience scorecard in Merchant Center can earn a "Top Quality Store" badge. Read it with the merchant; the levers it shows (shipping speed, return terms, website quality) are store changes, not feed tricks.

## 4. Product ratings readiness

Source: [Google: product ratings](https://support.google.com/merchants/answer/6059553), checked 2026-12.

Product ratings (stars under Shopping listings) need all of these:

| Requirement | How to check | If not met |
|---|---|---|
| At least 50 reviews in total across all products | Count from the reviews app the merchant uses (export or its dashboard). The agent cannot read review apps through Shopify reads unless reviews are stored in metafields the merchant points to | Not ready. Collect real reviews first: hand to `reviews-and-social-proof` |
| Reviews reach Google | Either a supported review aggregator sends them (check that the merchant's reviews app is on Google's list in the source page), or the merchant joins Product Ratings in Merchant Center (Reviews > Join Product Ratings) and uploads a reviews data source | If neither, choose one. For a store with no review system yet, Google suggests starting with the Google Customer Reviews add-on |
| Merchant Center tied to a verified website | Channel setup claims the domain | Fix the domain claim first |
| Reviews match products | Matching works mainly by GTIN; brand plus MPN, SKU or URL match fewer reviews | Use the same identifiers in the reviews data and the product feed |

Timing: onboarding can take up to 2 weeks, and synced reviews take 7 to 10 days to show. Store ratings (stars for the shop as a whole) are a separate Google program.

Hard rules (G7): never write, buy, import from another store, or "improve" reviews; never ask only happy buyers; never reward positive reviews. A store with fewer than 50 real reviews is simply not ready yet, and the report says so.
