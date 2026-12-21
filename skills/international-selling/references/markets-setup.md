# Markets setup: requirements, plan limits, pricing

Shopify Markets is free and built in. This file lists what the merchant needs before a market can sell, the plan-dependent options, and the pricing settings. All facts below are from Shopify's Help Center, checked 2026-12 (read 2026-12-21). Not legal or tax advice.

## What a market is

Shopify groups selling settings into markets. Types listed by Shopify: cross-border (regional) markets, B2B, retail (POS) markets, channel markets, plus submarkets and catalogs. The home country is the default backup region. This skill only covers cross-border markets; channel markets are covered by `sales-channels-expansion`.

Source: https://help.shopify.com/en/manual/markets/getting-started/overview (the older `/international/markets/` addresses now redirect to the international overview)

## Requirements and considerations

| Point | What it means for the merchant |
|---|---|
| Shipping rates for every country in a market | A country with no rate cannot check out. Only countries in an active market can check out at all. |
| Local currency at checkout | Needs Shopify Payments or Adyen as the main payment provider. Otherwise prices can be shown in local currency, but the charge is in the store currency. |
| Fixed-amount discounts | Created only in the store's default currency and converted at checkout. |
| Post-purchase apps | Work only in the store's default currency. |
| Per-market theme customization | Grow plan or higher. On Starter and Basic, all markets share one theme customization. |
| Regional markets | Creating them is free on all plans. |
| Checkout customization per market | Advanced plan or higher. |
| Retail market catalogs | Need POS Pro. |

Source: https://help.shopify.com/en/manual/markets/getting-started/requirements-and-considerations

## International SEO is built in

When a market has a domain, subfolder or subdomain and a language, Shopify adds hreflang tags, canonical URLs and international sitemaps automatically. Subfolders (`yourstore.com/fr/`) are Shopify's recommendation for most stores. No hreflang app or manual tags are needed. Writing SEO titles and meta descriptions per language goes to `seo-starter`.

Source: https://help.shopify.com/en/manual/markets/seo

## Admin paths

- Create or edit a market: **Markets** in the Shopify admin.
- Payments per market (local methods, currency): the payments card in **Markets > (market)**, or **Settings > Payments**. Merchant only (G5).
- Duties and taxes per market: **Markets > (market) > Duties and taxes**. Merchant only (G5).
- Languages: **Settings > Languages**.
- Domains and subfolders per market: **Settings > Domains** and the market's domain settings. Merchant only (G5).

Sources: https://help.shopify.com/en/manual/international ; https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties

## Pricing options

| Option | Use it when | Note |
|---|---|---|
| Automatic conversion | Starting out | Rates move with exchange rates. |
| Rounding | Always, so prices look native | For example ending in .99 or whole numbers. |
| Price adjustment by percentage | Costs to serve a market are higher (shipping, duties absorbed, support) | Applies to the whole market. Show how many products change before the yes. |
| Fixed prices per product | You want exact local price points | Takes more upkeep; every new product needs a price too. |
| Country selector | Required for shoppers to switch country and currency | Check the theme shows it. |

Source: https://help.shopify.com/en/manual/international/pricing

### Tax-inclusive pricing

Shopify can show tax-inclusive prices dynamically by country. The page lists the UK, Australia, New Zealand, the EU, Mexico, Israel, Norway, Switzerland, Singapore, South Africa and Japan as countries where this applies. Duty-inclusive pricing ("don't add duties") means the merchant absorbs duties. To see what duties cost you, open **Analytics > Reports > Total sales over time** and compare the Duties column with net sales.

Source: https://help.shopify.com/en/manual/international/tax-inclusive

### EU price indication rule

When a price cut is announced to EU shoppers, the lowest price of the previous 30 days must be shown (G8). Shopify notes that compare-at prices are hidden by default for EEA markets when the primary market is outside the EEA. Keep a price log from day one.

Source: https://help.shopify.com/en/manual/international

## Useful read queries (A, B with fallback, C)

```graphql
query {
  shop { currencyCode enabledPresentmentCurrencies shipsToCountries }
  markets(first: 25) { nodes { id name handle } }
  shopLocales { locale primary published }
}
```

Field names in the Markets API have changed across API versions. If a query or mutation is rejected, look the field up in the Admin schema before retrying, and never retry a write whose result is unclear (G2): read first.

## Sidekick prompts

Market report:

```
Show me online store sessions, orders, conversion rate and average order value by country for the last 90 days. List the top 5 countries outside my home country.
```

Market check:

```
For my <market> market, list: the countries in it, the currency shown and charged, price rounding, any price adjustment, which countries have no shipping rate, which payment methods are offered, and whether duties are collected at checkout.
```
