# Honest pricing by market: compare-at prices, anchors and price display

**Not legal advice.** These are safe defaults for an AI assistant, based on the sources below. The merchant is responsible for their prices. When a rule drives a real decision, tell them to check it with a qualified advisor in each country they sell to.

**Checked 2026-12** (sources read 2026-12-21). Re-check due **2027-06** (guardrail G11). Rows marked "verify before relying on this" could not be confirmed from a primary source when this file was written.

## The default

Leave the compare-at ("was") price **empty**. A new store usually has no honest former price yet, because it has not sold anything at another price for a real period. Use a discount from the `offers-and-discounts` skill for promotions instead: it shows the saving at checkout without claiming a former price.

Set a compare-at price only when all of these are true:
1. The product was really offered at that higher price, openly, on this store, for a real and recent period, and the price log shows it.
2. The cut is temporary or the merchant can show when and why the price came down.
3. The rule for every market the store sells to (table below) is met.
4. The merchant said yes to that exact change (G2, G8).

## Rules by market

| Market | Rule (plain words) | What Seller Starter does | Source |
|---|---|---|---|
| United States (federal) | A former price must be the real price the product was openly and actively offered at for a reasonably substantial period, in the recent regular course of business, in good faith. A price set high only to "cut" it later is fictitious. A trivial cut (for example $10 to $9.99) is misleading. "Formerly sold at" needs real sales at that price | Compare-at only from the price log. Never "raise, then cut". Say "offered at", not "sold at", unless real sales at that price exist | 16 CFR 233.1, https://www.law.cornell.edu/cfr/text/16/233.1 (checked 2026-12) |
| United States: "compare at", "value", "price elsewhere" | Claiming other stores charge more is honest only if principal sellers in the area really sell the same item at that price in substantial volume. "Comparable value" needs essentially similar products really offered at that price | Do not use "compare at $X" to mean "other shops charge $X" unless the merchant has dated evidence from several real sellers of the same item. Shopify's field is called "compare-at", but on the storefront it reads as a former price | 16 CFR 233.2, https://www.law.cornell.edu/cfr/text/16/233.2 (checked 2026-12) |
| United States: MSRP or "list price" | A reduction from a manufacturer's suggested price misleads if substantial sales do not happen at that price in the area | Only for branded goods the merchant resells, only with a real MSRP that sellers actually charge | 16 CFR 233.3, https://www.law.cornell.edu/cfr/text/16/233.3 (checked 2026-12) |
| California | A former price must be the prevailing market price within the 3 months before the ad, unless the date of that price is stated clearly | Treat 3 months as the minimum for Californian shoppers. Verify before relying on this (the official page refused automated reading) | Cal. Bus. & Prof. Code 17501, https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17501 (403 when checked 2026-12) |
| California: mandatory fees | The listed price must include every mandatory fee. Taxes and reasonable shipping actually incurred may be added separately; a handling charge may not | Never add a separate mandatory "handling", "service" or "processing" fee. Build it into the price | Cal. Civil Code 1770(a)(29) (SB 478), Attorney General FAQ https://oag.ca.gov/hiddenfees (checked 2026-12) |
| European Union (and any store selling to EU consumers) | Every announced price reduction must show the lowest price applied in the 30 days before the reduction. In German law, individual price cuts (for example a personal code) and cuts on perishable goods near expiry are outside this rule. The Commission's guidance also covers progressive reductions and new arrivals | Keep a price log from day one. With fewer than 30 days of log, no compare-at and no "was" price for EU shoppers: use a discount and say "15% off this week". Work the percentage from the 30-day lowest price. For products on sale less than 30 days, check the national rule (verify before relying on this) | Directive 98/6/EC Art. 6a, as German § 11 PAngV, https://www.gesetze-im-internet.de/pangv_2022/__11.html ; Commission page on the Price Indication Directive and its Art. 6a guidance, https://commission.europa.eu/law/law-topic/consumer-protection-law/unfair-commercial-practices-law/price-indication-directive_en (both checked 2026-12) |
| European Union: price display | The selling price and the price per unit of measurement must be shown, unambiguous and easy to read. Consumer prices are final prices including VAT (verify before relying on this for your country) | Turn on Shopify unit prices for goods sold by weight, volume or length. Show tax-inclusive prices to EU consumers (tax settings are the merchant's job, G5) | Commission Price Indication Directive page (above), checked 2026-12 |
| United Kingdom | False or misleading price information, and a misleading overall presentation, are prohibited. The total price must include every fee the shopper must pay; drip pricing is prohibited. Delivery charges not in the price must be shown. Fake countdowns and false "only 2 left" claims are banned | Same "real recent price" rule as the US for any compare-at. No separate mandatory fees. Real deadlines only. Detailed UK reference-pricing guidance: verify before relying on this | DMCC Act 2024 s.226 and s.230, https://www.legislation.gov.uk/ukpga/2024/13/section/230 ; Sch. 20 paras 7 and 20 ; CMA guidance CMA207, https://www.gov.uk/government/publications/unfair-commercial-practices-cma207 (checked 2026-12) |
| Canada | "Ordinary selling price" claims are tested by how much was sold, or for how long it was offered, at the higher price, in good faith | Same "real recent price" rule; verify before relying on this (the official page refused automated reading) | Competition Act s.74.01, https://laws-lois.justice.gc.ca/eng/acts/C-34/section-74.01.html (403 when checked 2026-12) |
| Anywhere else | Assume the strictest rule above applies until the merchant checks locally | Default to no compare-at | n/a |

## How Shopify shows these prices

From Shopify's help pages, checked 2026-12:
- A compare-at price higher than the price shows a sale on product and collection pages (the theme controls how). At checkout only the price shows. Discounts show a crossed-out price at checkout. (https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing)
- If variants of one product have mixed compare-at values (some empty, some 0.00, some different), the collection page may not show the product as on sale. 0.00 is not the same as empty: clear the field fully when there is no compare-at. (same page)
- For AI channels that read Shopify Catalog (for example ChatGPT and Microsoft Copilot), an eligible store can choose whether the price or the compare-at price is used as the list price for AI agents, and each AI channel decides whether to show it. If the store has no honest compare-at, make sure the price is used. (same page; admin location not confirmed, ask the merchant to look for it under the channel settings; the `ai-shopping-visibility` skill covers the channel)
- Unit prices: shown automatically on product, collection, cart and checkout pages in Online Store 2.0 themes; one unit type for all markets; optional in the admin, so Shopify does not prompt for it. Showing unit prices "is a legal requirement in some regions". (https://help.shopify.com/en/manual/products/details/product-pricing/unit-pricing)
- Converted prices in other currencies include a currency conversion fee and can be rounded by rounding rules; markets can have price adjustments and manual exchange rates. Preview the product page in each market to check how the price and any compare-at price read there. (https://help.shopify.com/en/manual/international/pricing/exchange-rates; market pricing set-up lives in the `international-selling` skill)

## Anchoring done honestly

An anchor is the first number a shopper compares a price with. It is honest when the comparison is real, current and available to the shopper.

Honest anchors:
- **A real range.** Good, better, best versions of real products or variants (for example a single, a 3-pack and a gift set), each sold at the shown price. Put the one most people should buy in the middle, and say what the extra money buys.
- **A real pack saving.** "Save $12 against buying 3 separately", when the single price is the real current price (price-math section 9).
- **A true unit or per-use price.** "$0.47 a cup" only if the pack really makes that many cups as the product page describes.
- **A real time-boxed discount** from the `offers-and-discounts` skill, with a real end date.
- **The merchant's own former price**, when the market rules above are met and the log proves it.

Not allowed (G8), even if the merchant asks:
- A compare-at price the product never really had, or had only for a few days before a "sale".
- "Compare at" meaning other shops, without dated evidence from several real sellers of the same item.
- A permanent "sale". If the price never goes back up, it is the regular price.
- A made-up "value", "worth" or "retail" figure, or a "was" price on a product that is new to the store.
- A decoy product created only to make another look cheap and never really meant to be sold.
- Countdown timers that reset, deadlines that are not real, "only 2 left" when untrue.

If the merchant asks for one of these, say no in one line, name the rule, and offer the honest version from the list above.

## Price endings

Prices ending in .99, .95 or a round number are store conventions. Seller Starter does not quote any figure for how much a price ending changes sales: none was found from a source we could name. Pick one style that fits the brand (some brands use round numbers for a premium feel and .99 for a value feel; treat that as a style choice, not a measured effect), use it across the store, and round up to it from the floor.

## Price log

Shopify keeps no 30-day price history that an assistant can read (our inference; verify before relying on this). So the price log is the proof for every compare-at decision. Format and the first-day snapshot are in [price-change-recipes.md](price-change-recipes.md).
