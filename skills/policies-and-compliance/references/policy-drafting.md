# Policy drafting guide

**Not legal advice.** This file lists what store policies usually cover and the region rules we could confirm. It is a starting point for the merchant and their advisor, not a finished legal text.

**Checked 2026-12** (sources read 2026-12-21). Re-check due **2027-06**. Items marked "verify before relying on this" could not be confirmed from a primary source. Full source list: [sources.md](sources.md).

## How to use this file

1. Prefer Shopify's automated policy when it exists for that policy (return and refund, terms of service, shipping, contact information) and the store settings behind it are correct. Draft custom text only for what automation does not cover.
2. Fill every skeleton only from the merchant's answers and store settings. Anything unknown stays as a visible `[PLACEHOLDER]`. Never guess a number, a name or an address.
3. Show one full draft at a time and get a yes for that exact text (SKILL.md, Step 2a).
4. Write in plain language, in the store's languages. Translations go through Shopify's Translate & Adapt app; note that turning on automation replaces custom translations.

What Shopify's automated policies read from (so fix these first when the text is wrong): store address, store email, legal business name, phone number, fulfilment time from estimated delivery dates, shipping destinations, EU and UK VAT number, and return rules ([Shopify Help: store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), checked 2026-12). Shopify suggests a PO box or business phone if you run the store from home, and warns that some legal disclosures need a physical address and do not accept a PO box.

Shopify's own caution on its templates: they are not legal advice, and stores may need extra disclosures for auto-renewing subscriptions, regulated products such as alcohol, market-specific rules (safety, labelling, cosmetics, electronics, children's products, food contact) and sites aimed at children (same source).

## Questions per policy

| Policy | Ask the merchant |
|---|---|
| Return and refund | Return window in days? Counted from delivery? Who pays return postage? Refund, exchange or store credit? Items that cannot be returned (and why)? Condition rules? How to start a return? How long until the refund? Damaged or wrong items? |
| Shipping | Countries shipped to? Handling time? Carrier and delivery time per region? Costs and free-shipping threshold? Duties and taxes for international orders, who pays? Lost or late parcels? Preorders or made-to-order items? Take countries, times, costs and the threshold from `seller-starter/shipping-plan.md` (`shipping-setup`) when it exists, and ask only what it leaves open. |
| Privacy | Countries sold to? Apps and pixels that collect data? Email and SMS marketing? Who to contact about data? (Shopify's automated privacy policy covers the base; ask before adding anything.) |
| Terms of service | Legal business name and country? Age limits for buyers? Subscriptions? User accounts or reviews? Governing law (ask the merchant's advisor)? |
| Contact information | Legal business name, physical address, email, phone, registration and VAT numbers. |
| Legal notice (Impressum) | Name and address, legal form, who represents the company, register and number, VAT ID, contact email and a fast second contact route. |
| Subscription cancellation | Billing cycle, renewal reminders, how to cancel, when cancellation takes effect, refunds for unused periods. |

## Region add-ons

### EU and EEA: 14-day right of withdrawal

From Your Europe ([returns](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm), checked 2026-12):
- Online buyers can cancel within **14 days** without giving a reason. For goods, the 14 days run from delivery. If the last day is a non-working day, the deadline moves to the next working day.
- The buyer pays return postage **unless** the seller offers to pay, or did not tell the buyer about the cost before purchase. So the policy must say who pays.
- Exceptions include perishable goods with a short use-by date, goods made to order or clearly personalised, sealed audio, video or software that was unsealed, and digital content the buyer chose to start. Some countries keep the right for some of these.
- Since **19 June 2026**, a trader that sells through a website or app must also let the buyer withdraw through an online withdrawal function, so withdrawing is as easy as buying (Directive (EU) 2023/2673, recital 37 and Article 11a of Directive 2011/83/EU as amended; member states apply it from 19 June 2026, [EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023L2673), checked 2026-12). The policy should say where that function is. The Shopify settings that support it are in `customer-support-setup` (`references/returns-and-promises.md`, section 6).

Verify before relying on this (from general knowledge of Directive 2011/83/EU, not confirmed in this check): the seller must give the information about the withdrawal right and a model withdrawal form before purchase; refunds are due within 14 days of the withdrawal notice (the seller may wait until the goods come back or proof of return); if the buyer was not told about the right, the period extends by up to 12 months.

Also remove any link to the EU Online Dispute Resolution (ODR) platform. Regulation (EU) 2024/3228 repealed the ODR Regulation from 20 July 2025, and complaints stopped on 20 March 2025 ([EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R3228), checked 2026-12).

### UK: 14-day cancellation period

The Consumer Contracts Regulations 2013, regulation 30: for a sales contract the cancellation period ends 14 days after the day the goods come into the buyer's physical possession; for one order delivered on different days, 14 days after the last item arrives ([legislation.gov.uk reg 30](https://www.legislation.gov.uk/uksi/2013/3134/regulation/30), checked 2026-12). Other UK details (information duties, refund timing, exceptions) follow a similar pattern to the EU: verify before relying on this.

### US: shipping-time promises (FTC Mail Order Rule)

16 CFR 435.2 ([Cornell LII](https://www.law.cornell.edu/cfr/text/16/435.2), checked 2026-12):
- Only state a shipping time you have a reasonable basis to meet.
- Ship within the time you stated, or within **30 days** of a complete order if you stated none (50 days if the buyer applies to the seller for credit to pay).
- If you cannot, offer the buyer the choice to agree to the delay or cancel for a prompt refund, with a definite revised date where you have a reasonable basis for one.

So the shipping policy must give times the store really meets, and preorder or made-to-order items need their own stated times.

### Germany and Austria: legal notice (Impressum)

Germany's Digitale-Dienste-Gesetz § 5 requires business websites to keep certain information easy to recognise, directly reachable and always available, starting with the name and the address where the business is established, and for companies the legal form and the authorised representative ([gesetze-im-internet.de DDG § 5](https://www.gesetze-im-internet.de/ddg/__5.html), checked 2026-12; only the start of the list was read). The rest of the list (contact routes, register entries, VAT ID and profession-specific items): verify before relying on this. Austria has its own rules: verify before relying on this. In Shopify, use the **Legal notice** policy and add it to the footer menu.

### California: privacy

Covered in [privacy-and-cookies.md](privacy-and-cookies.md).

## Draft skeletons

Fill from Step 1 answers only. Delete sections that do not apply. Keep every `[PLACEHOLDER]` visible until the merchant fills it.

### Return and refund policy

```
Returns and refunds

You can return most items within [NUMBER] days of delivery.
[EU/UK: You can cancel your order for any reason within 14 days of delivery.]

How to start a return: [STEPS, e.g. email [SUPPORT EMAIL] with your order number].
Return address: [RETURN ADDRESS].
Return shipping: [WHO PAYS, e.g. "you pay return postage" / "we send a free label"].

Condition: [CONDITION RULE, e.g. unused, with tags, in original packaging].
Items we cannot accept: [LIST AND REASON, e.g. personalised items, perishable food].

Refunds: we refund to your original payment method within [NUMBER] days
of [receiving the return / your cancellation notice].
[Exchanges / store credit: [RULE]].

Damaged or wrong items: contact us within [NUMBER] days of delivery with a photo,
and we will [REPLACE / REFUND] at no cost to you.

Questions: [SUPPORT EMAIL], [PHONE].
```

### Shipping policy

```
Shipping

We ship to: [COUNTRIES OR REGIONS].
Processing time: orders leave our warehouse within [NUMBER] business days.
Delivery time after dispatch:
- [REGION]: [NUMBER] to [NUMBER] business days, [CARRIER], [COST or "free over [AMOUNT]"]
- [REGION]: ...

Preorders and made-to-order items: ship by [DATE OR TIME STATED ON THE PRODUCT PAGE].

International orders: [WHO PAYS DUTIES AND TAXES].
Tracking: [HOW THE BUYER GETS TRACKING].
Lost or late parcels: contact [SUPPORT EMAIL]; we will [WHAT YOU DO].
If we cannot ship on time, we will tell you and you can choose to wait or cancel
for a full refund.
```

### Contact information

```
Contact us

[LEGAL BUSINESS NAME]
[PHYSICAL ADDRESS]
Email: [SUPPORT EMAIL]
Phone: [PHONE]
[Company registration number: [NUMBER]]
[VAT number: [NUMBER]]
We reply within [NUMBER] business days.
```

### Legal notice (Impressum skeleton, Germany)

```
Legal notice

[LEGAL BUSINESS NAME] [LEGAL FORM]
[STREET AND NUMBER], [POSTCODE] [CITY], [COUNTRY]
Represented by: [NAME OF AUTHORISED REPRESENTATIVE]
Email: [EMAIL]  Phone: [PHONE]
Register: [REGISTER COURT AND NUMBER, if registered]
VAT ID: [VAT ID, if any]
```

Ask the merchant to have the final Impressum checked: the required items depend on the legal form and profession.

### Terms of service and privacy

Do not draft these from scratch. Use Shopify's template (terms) or automated privacy settings (privacy), then list only the additions the merchant's situation needs (subscriptions, age limits, third-party apps, SMS) for review. Sidekick can insert the terms template and list its placeholders; it cannot edit the privacy policy.

### Subscription cancellation

Only for stores that sell subscriptions. Use the Purchase options cancellation policy in Settings > Policies. Must state in plain words: price and billing cycle, that it renews automatically, how to cancel (as easy as signing up is the safe target), when the cancellation takes effect, and any refund rule. US auto-renewal rules vary by state: verify before relying on this, and recommend an advisor review.

## Final check before showing a draft

- Every number, name and address came from the merchant or store settings.
- No promise the store cannot keep (faster shipping, longer returns than the merchant agreed).
- No ODR link, no another-store name, no leftover template text.
- Matches the other policies and the product pages (same return days everywhere).
- "Not legal advice" said in the chat when the draft is shown.
