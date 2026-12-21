---
name: international-selling
description: "Decide whether and how a Shopify store should sell abroad, then set it up one market at a time. Use when a merchant asks \"should I sell internationally\", \"how do I sell to Canada, the UK, the EU or Australia\", \"set up Shopify Markets\", \"show prices in local currency\", \"charge duties at checkout\", \"DDP or DAP\", \"what are HS codes\", \"translate my store\", \"Translate & Adapt\", \"add a language\", \"offer iDEAL, Klarna, BLIK or other local payment methods\", \"international shipping rates\", \"do I need to register for VAT or GST abroad\", \"OSS or IOSS\" or \"Managed Markets\". Starts with a not-yet gate, picks 1 or 2 markets from real visitor and order data, then walks through Markets, currency, landed-cost margin, duties, shipping zones, languages, local payment methods and tax registration pointers. Free Shopify tools first with ready-to-paste Sidekick prompts, a dry run and an explicit yes for every change, and a log. Tax points are sourced pointers, not tax or legal advice."
license: MIT
---

# International selling

This skill helps a merchant decide **if** selling abroad makes sense yet, and if it does, set up **one market at a time** with Shopify's own free tools: Markets, Shopify Payments local currencies, duties and import taxes at checkout, Translate & Adapt, and local payment methods. Shopify does the heavy lifting. This skill adds the judgment: which country first, whether the margin survives duties, shipping and currency fees, what to switch on in which order, and what the merchant must check with a tax professional.

Plain words used here:
- **Market**: a group of one or more countries that share settings (currency, language, prices, domain). Set up under Markets in the Shopify admin.
- **Landed cost**: everything the customer or you pay to get the parcel to the door abroad: product, shipping, duties, import taxes, brokerage.
- **Duties**: customs charges on imported goods. **Import taxes**: VAT, GST or sales tax charged on import.
- **DDP** (delivered duty paid): duties and import taxes are paid at checkout, so the customer pays nothing at the door. **DAP** (delivered at place): the customer pays them on delivery.
- **HS code**: the international customs code for a product type. Customs, carriers and Shopify use it to work out duties.
- **De minimis**: the value under which a country charges no duty or tax on an import.
- **Merchant of record**: the business legally selling to the customer, and so responsible for tax in that country.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Dry run first (G1).** Show every setting that will change (market, currency, rounding, price adjustment, shipping rate, language) before anything is written.
- **Explicit yes for every write (G2).** One yes per market created or changed, per price adjustment, per shipping rate, per language published. Price adjustments change many prices at once: say how many products are affected and give the undo.
- **Merchant-only settings (G5).** Payment settings, taxes, duties settings, domains and the Shopify plan are never changed by the agent, even if asked. Give the admin path or a Sidekick prompt and let the merchant click.
- **Honest pricing (G8).** Selling into the EU brings the 30-day lowest-price rule for any price cut. Local prices must be real prices, not a higher "was" price.
- **Installing an app needs a yes** with its cost stated (Translate & Adapt is free; others vary).
- **Not tax or legal advice (G11).** Every tax, duty and registration point here is a pointer with a source. Say so each time it shapes a decision, and recommend a qualified tax advisor before registering or collecting tax abroad.
- **Log everything (G4)** in `seller-starter/action-log.md`, or a log block in chat if there is no file access.
- Never ask for passwords, API keys or tokens.

## Step 0: Detect the surface and load the profile

Detect which tools you have, using [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read the catalog and shop currency, create markets and add languages through `graphql_mutation`, one yes each. The store is password-locked until saved, so nothing can be tested at a real checkout. Payments, taxes and duties stay merchant-only. |
| B. Existing store, hosted connector | Read products, orders and analytics. Markets and translations only through the raw Admin API fallback, with a confirmation before each change. Results vary on this route; if it fails, hand to Sidekick. |
| C. Existing store, Shopify AI Toolkit | Reads and writes for markets, prices and translations with `shopify store execute --allow-mutations`, one confirmation each. |
| D. No Shopify tools | Ask for numbers and screenshots (Analytics, Markets). Everything becomes a checklist, admin path or Sidekick prompt. |
| E. Sidekick | Ready-to-paste prompts for reports, markets and translations; the merchant approves in admin. |

On every surface: Shopify Payments, duties and import taxes, tax registrations and domains are changed by the merchant in admin (G5).

Load `seller-starter/profile.md` if it exists. If any of these are missing, ask (at most 3 questions at a time):

1. Where do you ship from, and which countries do visitors or orders already come from?
2. Do you use Shopify Payments as your main payment provider? Which Shopify plan are you on?
3. For your main product: price, product cost, weight packed, and roughly what it costs to ship it abroad today.
4. Is anything in your catalog restricted or regulated (batteries, liquids, cosmetics, food, supplements, children's products, electronics)?
5. Who answers customer emails, and in which languages?

Store the answers in the profile.

## Step 1: The "not yet" gate

Going international adds costs (duties, currency conversion, longer shipping, returns from abroad) and work (customs data, translations, support). Run this gate first and report it as a short table: item, status, what to do.

| Not yet if... | Why | Do this instead |
|---|---|---|
| The store has few or no domestic sales yet | Extra countries rarely fix a store that does not convert at home | Hand off to `store-audit` and `sales-funnel-doctor`, or `first-sales-launch` |
| No real visitor or order demand from a country | A market with no visitors is setup work with no buyers | Check Step 2 data again in 30 to 60 days |
| Landed-cost margin (Step 4) is negative or thin | Duties, shipping and conversion fees come out of your pocket under DDP or duty-inclusive pricing | Fix pricing first (`pricing-strategy`), or ship only to countries where the math works |
| Products are restricted, regulated or need safety documents in the destination | Customs holds, returns or fines | Check the destination's rules and carrier restrictions first; Shopify's international guide links its product safety pages (GPSR for the EU, CPSC eFiling for the US) |
| No HS codes or country of origin on products | Shopify cannot calculate duties and international labels cannot be printed without HS codes | Add them first (Step 5) |
| No plan for returns from abroad | Return shipping can cost more than the item | Write the international returns rule with `policies-and-compliance` |
| Nobody can answer questions in the market's language | Translated store, untranslated support | Start with English-speaking markets, or add support capacity first |

Default advice: **one market at a time**, starting with the country that already sends visitors and shares your language, and wait a few weeks of real orders before adding the next (a judgment, not a rule). If the gate fails, say "not yet", name the one thing to fix first, and stop.

## Step 2: Pick 1 or 2 markets from data

Ask Sidekick (E), or read analytics on B or C:

```
Show me online store sessions and orders by country for the last 90 days, with conversion rate and average order value per country. Then list the top 5 countries outside my home country.
```

Pick the market where these line up: real sessions or orders already, a carrier route you can price, the margin survives Step 4, and the customer language is one you can support. Write the choice and the reason into `seller-starter/international-plan.md` using [assets/international-plan-template.md](assets/international-plan-template.md).

## Step 3: Create the market

Details, plan limits and sources: [references/markets-setup.md](references/markets-setup.md).

Before creating anything, check the requirements in plain words:
- **Shipping rates** must exist for every country in the market, and a country can only check out if it is in an active market **and** in a shipping zone with rates (Step 6).
- **Local currency at checkout** needs Shopify Payments (or Adyen) as the main payment provider. Without it, customers see local prices but pay in your store currency.
- **Plan limits**: creating regional markets is free on all plans, but some per-market options need higher plans (see the reference).

Read first (A, B with fallback, C):

```graphql
query {
  shop { currencyCode enabledPresentmentCurrencies shipsToCountries }
  markets(first: 25) { nodes { id name handle } }
  shopLocales { locale primary published }
}
```

If a field is rejected, look it up in the Admin schema rather than guessing. Then show the dry run (market name, countries, currency, language, domain or subfolder) and wait for a yes. On D or E, hand over:

```
Create a new market called "<Country>" for <Country> in Markets. Use <currency> as the local currency, round prices to <.99 or whole numbers>, and keep the price adjustment at 0% for now. Show me the market settings before you save, and tell me which countries in this market still have no shipping rates.
```

## Step 4: Currency, prices and landed-cost margin

Shopify converts prices automatically. Choose, per market (details in [references/markets-setup.md](references/markets-setup.md)):
- **Rounding** (for example to .99 or whole numbers) so prices look native.
- **Price adjustment by percentage** for the whole market, or **fixed prices** per product in that currency when you want exact local prices.
- **Tax-inclusive or exclusive display**. In countries where shoppers expect tax-inclusive prices (the UK, EU, Australia, New Zealand and others listed in the reference), Shopify can show tax-inclusive prices dynamically.

Then do the landed-cost margin check for the lowest-margin product you will sell there:

```
Margin per order abroad = price in your currency (after rounding and adjustment)
  - product cost
  - international shipping and packing you pay
  - duties and import taxes you absorb (only if DDP with "don't add duties", or free duties)
  - Shopify duties transaction fee (if collecting duties; rate in references)
  - currency conversion fee (if any, from your payout statement)
  - payment fee
```

Use the merchant's own numbers. If a number is missing, do not invent it: ask, or use a cautious default the merchant agrees to and write it into the plan as an assumption. If the margin is negative, say "not yet for this market" or propose a price adjustment, with `pricing-strategy` for the bigger picture.

Discounts and post-purchase offers: fixed-amount discounts are created in the store currency and converted at checkout, and post-purchase apps work only in the store currency. Hand offer design to `offers-and-discounts`.

## Step 5: Duties and import taxes (DDP or DAP)

Full details and sources: [references/duties-taxes-pointers.md](references/duties-taxes-pointers.md).

Decide with the merchant:
- **DDP**: collect duties and import taxes at checkout, so there is no surprise bill at the door. Needs HS codes and country of origin on products, a carrier and label that support DDP, and costs a transaction fee per order where duties are calculated. Not available in the "Rest of world" shipping zone.
- **DAP**: the customer pays on delivery. Cheaper to run, but surprise fees cause refused parcels and returns.
- **Duty-inclusive pricing** ("don't add duties"): the customer sees one price and you absorb duties. Only if Step 4 still passes.

Product data the agent can help with (one yes per batch, list the products first): HS code (`harmonizedSystemCode` on the inventory item) and country of origin (`countryCodeOfOrigin`). Read them first:

```graphql
query { productVariants(first: 50) { nodes { id sku product { title } inventoryItem { id harmonizedSystemCode countryCodeOfOrigin } } } }
```

Suggest HS codes only as candidates for the merchant to confirm; the destination's customs tariff (or a customs broker) is the final word. Never write a guessed HS code without a yes.

Turning duties on is merchant-only: **Settings > Taxes and duties > Duties and import taxes**, and per market in **Markets > (market) > Duties and taxes**. Also say: the US removed its de minimis exemption for all countries from 2025-08-29, so even small US-bound parcels can owe duties.

## Step 6: Shipping zones and rates

- Every country in a market needs a shipping zone with at least one rate, or it cannot check out.
- Price rates so the Step 4 margin holds; consider rates in the local currency so the number looks native (Shopify supports fixed local-currency rates).
- Labels for international orders cannot be printed without HS codes. Some countries need a tax ID at checkout (for example Brazil's CPF or CNPJ).
- Hand off rate design, carriers and packaging to `shipping-setup`. Details: [references/languages-payments-shipping.md](references/languages-payments-shipping.md).

## Step 7: Languages with Translate & Adapt

Only add a language if the market speaks it and you can support it. Details and limits: [references/languages-payments-shipping.md](references/languages-payments-shipping.md).

- Adding a language in **Settings > Languages** installs Shopify's free Translate & Adapt app. The theme needs a language selector.
- Auto-translation is AI and limited: it covers a small number of languages (see the reference), the allowance does not reset, and a chosen language cannot be swapped. Pick languages on purpose.
- **Legal policies cannot be auto-translated.** Translate refund, privacy and terms by hand or with a professional (`policies-and-compliance`).
- Ask a native speaker to review the product pages, checkout-related text and emails before publishing the language. Publishing a language needs a yes.
- Some content cannot be translated by the app (for example product images, tags, collection filters, some app content). List what the merchant will need to handle separately.
- Each language gets its own URL (subfolder, subdomain or domain). Shopify adds hreflang tags, canonical URLs and international sitemaps automatically from the market and language setup (https://help.shopify.com/en/manual/markets/seo, checked 2026-12), so no hreflang app is needed. SEO titles and meta descriptions in the new language: `seo-starter`.

Sidekick prompt:

```
Add <language> to my store and translate my products, collections and theme into <language> for the <market> market. Do not publish the language yet. List anything that could not be translated automatically, and remind me that my legal policies must be translated by hand.
```

## Step 8: Local payment methods

Many shoppers abroad expect a local method (for example iDEAL | Wero in the Netherlands, Bancontact in Belgium, BLIK in Poland, TWINT in Switzerland, Klarna in several countries). With Shopify Payments, eligible local methods appear on each market's payments card once the country is set up as a market. Turning them on is merchant-only (G5): **Settings > Payments**, or the payments card in **Markets > (market)**. Some need other payment gateways switched off first. Full list and notes: [references/languages-payments-shipping.md](references/languages-payments-shipping.md).

## Step 9: Tax registration pointers (not tax advice)

Say first: "This is not tax advice. Rules depend on where you are established, where stock sits and how much you sell. Check with a tax advisor before you register or collect tax abroad." Then point to the rules that commonly apply, with sources from [references/duties-taxes-pointers.md](references/duties-taxes-pointers.md):

- **Responsibility**: collecting, filing and paying tax is the merchant's job. Shopify calculates; it files only if the merchant uses Shopify Tax's automated filing where offered.
- **EU**: a single EU-wide threshold for cross-border sales to consumers; above it, destination VAT applies. OSS and IOSS are the EU's one-stop schemes; IOSS covers low-value imports and non-EU sellers generally need an EU intermediary for it.
- **UK**: low-value goods sold directly to UK customers from abroad carry UK VAT at the point of sale, so overseas sellers typically need to register for UK VAT.
- **Australia, New Zealand, Norway, Switzerland and others** run low-value import tax schemes. Shopify lists them; verify the destination's own rules.
- **Managed Markets**: if the merchant is eligible, Shopify's Managed Markets (with Global-e as merchant of record) handles destination tax so the merchant does not register there. Eligibility is limited to certain countries; check the page.

Record the merchant's decision and their advisor's name (if any) in the plan. Never mark a registration as "done" from the agent side.

## Step 10: Test, launch and review

1. Check each market in admin (Markets > the market) and on the storefront with the country selector set to that country: currency, rounding, language, shipping rate, duties line (if DDP), local payment methods.
2. Ask the merchant to place a test order or check out to the payment step with a real address in that country.
3. Turn the market on (a yes), log it, and set a review date about 4 weeks out (a judgment).
4. Hand weekly numbers per country to `weekly-growth-review`. Track: sessions, conversion, AOV, duties paid by you, returns and refused parcels.

## Writes this skill may make (with a yes each)

| Write | Surface | Undo |
|---|---|---|
| Create or edit a market (countries, currency, rounding, price adjustment) | A, C; B via fallback; D/E via Sidekick | Deactivate or edit the market; the settings shown in the dry run are the "before" |
| Fixed local prices on specific products | A, C; B via fallback | Remove the fixed price, falling back to converted prices |
| HS code and country of origin on inventory items | A, B (one item at a time), C | Restore the old values from the log |
| Add or publish a language, add translations | A, C; B via fallback; E | Unpublish the language |
| Payments, duties, taxes, domains | Merchant only | Merchant in admin |

Log each one in `seller-starter/action-log.md` with the before and after values and the merchant's exact yes.

## Handoffs

- Store not converting at home: `store-audit`, `sales-funnel-doctor`.
- Price levels and margin strategy: `pricing-strategy`. Market-specific offers: `offers-and-discounts`.
- Carriers, packaging and rate tables: `shipping-setup`.
- International returns and translated policies: `policies-and-compliance`.
- SEO titles and meta descriptions per language (hreflang is automatic): `seo-starter`. Shopping ads abroad: `google-shopping-feed`, `paid-ads-builder`.
- Selling on marketplaces abroad: `sales-channels-expansion`.
- Weekly numbers per country: `weekly-growth-review`.

## Stop everything

If the merchant says "stop", "pause everything" or similar: make no further changes, list every market, language, price adjustment and product field changed this session with its current state, and give the exact undo for each (for example "Markets > <market>, deactivate"). Do not deactivate anything without a yes: a market that is switched off stops customers in those countries from checking out. Log it.

End every reply with one clear next action for the merchant.

## References

- [references/markets-setup.md](references/markets-setup.md): Markets requirements, plan limits, pricing options, admin paths, sources.
- [references/duties-taxes-pointers.md](references/duties-taxes-pointers.md): duties fees and requirements, DDP and DAP, de minimis examples, EU, UK and low-value tax pointers, Managed Markets.
- [references/languages-payments-shipping.md](references/languages-payments-shipping.md): Translate & Adapt limits, local payment methods, international shipping notes.
- [assets/international-plan-template.md](assets/international-plan-template.md): the plan saved as `seller-starter/international-plan.md`.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules and surface capabilities.

Sources checked 2026-12. Tax, duty and platform rules change often; anything marked "verify before relying on this" was not confirmed on the authority's own page.
