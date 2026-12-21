# Languages, local payment methods and international shipping

From Shopify's Help Center and App Store, checked 2026-12 (read 2026-12-21).

## Languages

| Point | Detail |
|---|---|
| How many | Up to 20 languages on Basic, Grow, Shopify and Advanced; up to 30 on Plus. |
| Theme | Must be compatible and show a language selector. Horizon themes support right-to-left languages. |
| URLs | Each language gets its own subfolder or subdomain. Per-market languages need international domains or subfolders. |
| Checkout | Shopify translates checkout into 49 languages. |
| Cannot translate | Tags. |

Source: https://help.shopify.com/en/manual/international/languages/requirements

### Translate & Adapt (Shopify's free app)

- Installed automatically when the merchant adds a language. Free (App Store listing: https://apps.shopify.com/translate-and-adapt).
- **Automatic (AI) translation** covers up to 8 languages besides the default language. The allowance does not reset, and a chosen language cannot be swapped for another. Pick languages carefully.
- **Auto-sync** of new and changed content runs weekly, is off by default, and is set per language.
- **Legal policies cannot be auto-translated.** Translate them by hand or with a professional translator.
- Cannot be translated with the app: collection filters, Shopify Forms, manual payment method instructions, product images (text inside images), tags, and some third-party app content.
- Some languages are not supported by the app (Shopify lists, for example, Bengali, Tagalog and Latin).

Sources: https://help.shopify.com/en/manual/international/languages/translate-adapt-app ; https://help.shopify.com/en/manual/international/languages/translate-adapt-app/requirements ; https://help.shopify.com/en/manual/international/languages/translate-adapt-app/automatic-translation

### Review checklist before publishing a language

1. A native speaker reads the home page, top 5 product pages, cart and shipping information.
2. Units, sizes and dates make sense for the market (for example clothing sizes, metric units).
3. Legal policies are translated by hand.
4. Email notifications in that language read correctly.
5. Text inside product images is handled (new images or none).
6. Support can answer in that language, or the store says which languages support uses.

Publishing the language needs an explicit yes (G2).

## Local payment methods (Shopify Payments)

- Countries must be set up as a market for their local methods to show.
- Local-currency checkout needs Shopify Payments or Adyen as the main gateway. Compatible methods include Shopify Payments cards, Shop Pay, Apple Pay, Google Pay and PayPal Express. With other providers, prices are shown in local currency but charged in the store currency, and the customer's payment provider may add currency conversion fees.
- Each market shows a payments card listing eligible local methods.
- Some methods need conflicting additional gateways switched off first.
- Turning methods on or off is merchant-only (G5).

Methods Shopify lists (availability depends on the store's country and the market; check the market's payments card):

| Method | Where it is used |
|---|---|
| Klarna, Scalapay | Buy now, pay later in several countries |
| iDEAL \| Wero | Netherlands |
| Bancontact | Belgium |
| BLIK, Przelewy24 | Poland |
| EPS | Austria |
| TWINT | Switzerland |
| MobilePay | Denmark and Finland |
| Swish | Sweden |
| Bizum | Spain |
| MB WAY, Multibanco | Portugal |
| Satispay | Italy |
| OXXO, Meses sin intereses | Mexico |
| GrabPay | Singapore |
| Alipay, WeChat Pay | Shoppers with an Alipay or WeChat Pay account |
| ACH Direct Debit | US B2B orders |
| USDC (USD Coin) | Stablecoin payments |

Sources: https://help.shopify.com/en/manual/payments/shopify-payments/local-payment-methods ; https://help.shopify.com/en/manual/international/payments

Sidekick prompt (the merchant approves in admin):

```
For my <market> market, list the local payment methods that are eligible but not turned on, and tell me what each one needs before I can turn it on.
```

## International shipping

- A country is selectable at checkout only if it is in an active market **and** in a shipping zone with rates.
- Fixed shipping rates can be set in the local currency.
- Labels for international orders cannot be printed without HS codes on the products.
- Some carriers restrict shipping to the US; check your carrier.
- Extra tax ID fields at checkout for some countries: Brazil (CPF or CNPJ, mandatory), China, South Korea (PCCC) and Mexico (RFC).
- Canada Post shipments to the US must be DDP since 2025-08-29.
- Duties at checkout cannot be used in the "Rest of world" zone.

Sources: https://help.shopify.com/en/manual/international/shipping/shipping-zones ; https://help.shopify.com/en/manual/international/shipping/set-shipping-rates-in-local-currencies ; https://help.shopify.com/en/manual/international/shipping/international-considerations

Rate design, carriers and packaging: hand off to `shipping-setup`.
