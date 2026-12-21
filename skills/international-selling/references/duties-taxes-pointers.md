# Duties, import taxes and tax registration pointers

**Not tax or legal advice.** These are pointers to official pages so the merchant knows what to ask a tax advisor. Thresholds and rules change; check the source before relying on any figure. Checked 2026-12 (read 2026-12-21).

## Shopify duties and import taxes at checkout

| Point | Detail |
|---|---|
| Requirements | A carrier and label that support DDP; not using Shopify Fulfillment Network; HS code and country of origin on products. Switzerland also needs product weight. |
| Fee | A transaction fee on each order that has duties and import taxes calculated. Temporarily lowered to 0.5% since 2025-02-02 for all merchants. Otherwise 0.85% when Shopify Payments is the primary gateway, 1.5% with other gateways. Charged even when the duty works out to zero. Not charged on domestic orders, orders within the EU, or abandoned checkouts. |
| Where to turn it on | Settings > Taxes and duties > Duties and import taxes > Set up. Per market: Markets > (market) > Duties and taxes. Merchant only (G5). |

Source: https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties

### Considerations

- Not compatible with tax overrides or manual tax rates for international orders.
- Cannot be used for countries in the "Rest of world" shipping zone. Put the country in its own zone.
- Use DDP labels so the customer is not charged twice. A country gets DDP or DAP, not both.
- Brokerage fees are not included.
- Duties and import taxes come together: you cannot collect only the cross-border taxes.
- With Basic Tax, VAT is collected where duties are collected (DDP). Under DAP, tax is collected only where you have a tax registration.

Source: https://help.shopify.com/en/manual/international/duties-and-import-taxes/considerations

### De minimis examples (from Shopify's table; verify the country's own page)

Shopify's own caution: the table is an example, not tax or customs advice; confirm with the destination's tax or trade authority. Generally only pre-tax values count toward the threshold, and the value may not apply to goods subject to tariffs.

| Destination | Duty de minimis | Tax de minimis |
|---|---|---|
| United States | Ended for all countries as of 2025-08-29 | Ended |
| Canada | C$20 (C$150 for goods shipped from the US or Mexico) | C$20 (C$40 for goods shipped from the US or Mexico) |
| Mexico | US$50 | US$117 |
| Australia | A$1,000 | A$0 |
| Ireland (EU) | €150 | €22 |
| Japan | ¥10,000 | ¥10,000 |

Low-value goods tax schemes listed by Shopify: Australia, New Zealand, Switzerland, Norway, the EU (consignments up to €150) and the UK (up to £135).

Source: https://help.shopify.com/en/manual/international/duties-and-import-taxes/understanding-customs-fees

The EU is reforming the €150 customs duty exemption for low-value parcels. Verify before relying on this: the official EU pages could not be read when this file was written, so no dates or amounts are given here.

## Who is responsible for tax

- Tax is the merchant's responsibility. Shopify calculates it, but does not file or pay it unless the merchant uses Shopify Tax automated filing where it is offered.
- Shopify Tax covers the US, the EU, the UK and Canada. Basic Tax covers Norway, Switzerland, Australia, New Zealand and Singapore.
- Basic Tax is available in the EU and the UK only to stores set up to collect tax there before 2026-05-13. In Canada, the options are Shopify Tax or Manual Tax.

Source: https://help.shopify.com/en/manual/taxes

## EU

- A single EU-wide threshold of €10,000 a year for cross-border sales to consumers in other EU countries (for EU-established sellers). Above it, charge the VAT of the customer's country.
- **OSS (Union scheme)**: one return for EU-established sellers' cross-border sales.
- **IOSS (import scheme)**: for goods imported into the EU in consignments of €150 or less. Non-EU sellers generally need to appoint an EU intermediary for IOSS (the EU makes an exception for goods sold from Norway).
- In the Shopify admin, OSS and IOSS cannot be used together.

Sources: https://help.shopify.com/en/manual/taxes/eu/eu-tax-reference ; https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en

## UK

- For consignments of £135 or less sold directly to customers in Great Britain, UK VAT is charged at the point of sale, so an overseas seller must register for UK VAT.
- Goods already in the UK at the point of sale: an overseas seller must register.
- UK sellers selling into the EU need an EU VAT route (registration, or OSS or IOSS as applicable).

Sources: https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk ; https://help.shopify.com/en/manual/taxes/uk

## Australia, New Zealand, Norway, Switzerland

Shopify lists these as having low-value goods tax schemes for imports. Check each country's tax authority page before selling there. The Australian Taxation Office page could not be read when this file was written: verify before relying on this.

## Managed Markets

With Managed Markets, Global-e acts as merchant of record, so the merchant does not need tax registrations in destination countries. Available only to merchants in the continental US and certain stores in Canada and the UK. Check eligibility on the page; fees are set there.

Source: https://help.shopify.com/en/manual/international/managed-markets

## Script for the merchant

"This is not tax advice. Before you sell to <country>, ask a tax advisor three questions: do I need to register for tax there, at what sales level, and should I collect duties and tax at checkout (DDP) or let the customer pay on delivery (DAP)? Shopify's pages I used are listed here so your advisor can check them."
