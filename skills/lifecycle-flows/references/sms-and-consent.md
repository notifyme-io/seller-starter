# SMS and marketing consent

**Not legal advice.** This is a practical checklist for a merchant's AI assistant, built from public rules checked 2026-12 (research tracks R6 and R11). Laws change; the TCPA rules were amended as recently as 2026-10-26. Rules older than 6 months must be re-checked before use. When the stakes are real (large lists, SMS in the US, imported lists), tell the merchant to ask a lawyer.

The merchant is responsible for what is sent. Seller Starter's job is to stop obvious mistakes and keep proof.

## Default settings

- SMS: **off**. No SMS step is built, and no SMS is sent, until the SMS checklist below passes and the merchant says yes.
- Email: send marketing only to contacts with a recorded marketing opt-in in Shopify (or the provider). Unknown consent means excluded.
- A purchase or a customer account is not marketing consent by itself (except the narrow UK soft opt-in and Canada implied consent rules below, and only if the merchant chooses to rely on them).
- Imported lists: never mailed or texted until the merchant can say where, when and how each contact opted in.

## Email rules by region

| Region | Rule | Source |
|---|---|---|
| US (CAN-SPAM) | Opt-out regime: prior consent not required by this law. Every email needs a visible, working unsubscribe that keeps working for 30 days after sending; opt-outs honored within 10 business days; accurate From line; non-misleading subject; a valid postal address (a PO box is fine); unsolicited mail identified as an ad. Never sell or pass on an address after opt-out. Penalty up to $53,088 per email (16 CFR 1.98(d); the FTC adjusts it for inflation each year). Seller Starter still sends only to opted-in contacts (stricter design choice). | [15 USC 7704](https://www.law.cornell.edu/uscode/text/15/7704), [16 CFR 1.98](https://www.law.cornell.edu/cfr/text/16/1.98), checked 2026-12 |
| UK (PECR reg. 22) | Marketing email needs prior consent unless the soft opt-in applies. Soft opt-in needs all of: details collected during a sale or negotiation of a sale, marketing only about similar products or services, and a simple free way to refuse offered at collection and in every message. | [legislation.gov.uk](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22), checked 2026-12 |
| EU (ePrivacy Directive Art. 13 plus GDPR) | Direct marketing by email needs prior consent. Exception: contact details a seller got from its own customer in a sale may be used for the seller's own similar products, if the customer can object free and easily when the details are collected and in every message. "Electronic mail" in the Directive (Art. 2(h)) covers text messages too. Each member state's own law adds details; check the country before relying on the exception. | [Directive 2002/58/EC Art. 13](https://www.legislation.gov.uk/eudr/2002/58/article/13), checked 2026-12 |
| Canada (CASL) | Express or implied consent. Implied consent from a purchase lasts 2 years, from an inquiry 6 months. Unsubscribes honored within 10 business days. Penalties up to C$10M per violation for businesses. All source pages were blocked in research: **unverified, from memory**. | [CASL](https://laws-lois.justice.gc.ca/eng/acts/E-1.6/) (403 in research) |

## SMS rules (US focus)

| Topic | Rule | Source |
|---|---|---|
| Consent | Marketing texts sent with an autodialer need **prior express written consent**: a written agreement (electronic is fine) with a clear and conspicuous disclosure. Consent must not be a condition of purchase (general rule, primary page for this point not fetched: unverified). | 47 CFR 64.1200 (a)(2), (f), [Cornell LII](https://www.law.cornell.edu/cfr/text/47/64.1200), checked 2026-12 |
| Opt-out words | Reply words stop, quit, end, revoke, opt out, cancel and unsubscribe must work, and each text must include at least one of them. Opt-outs honored within 10 business days. Opting out in reply to one marketing text opts the person out of all marketing. | 47 CFR 64.1200 (a)(10), same source |
| Plain-language opt-out | If the sender has not set an exclusive opt-out method, **any reasonable way** of opting out counts, including plain words like "please stop texting me". The FCC consent-revocation rule took effect **2026-11-25**. Treat any clear "stop" message in any wording as an opt-out. | 47 CFR 64.1200 (a)(11), same source; effective date from [Postscript launch page](https://postscript.io/launch) (secondary for the date), checked 2026-12 |
| Confirmation text | One confirmation text within 5 minutes of an opt-out is allowed, with no marketing in it. | 47 CFR 64.1200 (a)(12), same source |
| Quiet hours | No telephone solicitations before **8 a.m. or after 9 p.m. recipient local time**. Some states are stricter (for example Florida, Oklahoma, Maryland: not checked, **unverified**). Seller Starter default: send only 8 a.m. to 9 p.m. recipient local time, and if the recipient's time zone is unknown, use the narrowest window across US time zones. | 47 CFR 64.1200 (c)(1), same source |
| HELP | Carriers and SMS tools expect a HELP reply with the business name and contact details. Requirement source not fetched in research: **unverified**; follow the SMS tool's default HELP message. | Provider setup screens |
| Damages | A person can sue for actual loss or $500 per violation, whichever is more, and a court can raise it up to three times ($1,500) if the violation was willful or knowing (47 USC 227(b)(3)). Class actions multiply this by every recipient. | [47 USC 227](https://www.law.cornell.edu/uscode/text/47/227), checked 2026-12 |
| Carrier registration | US A2P texts from a 10-digit long code need a registered Brand and Campaign (10DLC); unregistered traffic gets extra fees and filtering. Toll-free numbers and short codes are the other routes and also need verification. Sole proprietor brands are limited to about 3,000 segments a day across US carriers. R6 read this page; R11 could not load it, so treat details as **unverified**. Shopify Messaging, Klaviyo and Omnisend handle sender numbers for the merchant; Klaviyo's MCP can start SMS sender registration. | [Twilio A2P 10DLC](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc), [Klaviyo MCP tools](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server_available_tools.md), checked 2026-12 |
| State laws | State "mini-TCPA" laws (and California SB 690, mentioned by Postscript) were not checked: **unverified**. | [Postscript launch page](https://postscript.io/launch) |
| Frequency | No legal number found. Seller Starter default (design choice): at most 1 marketing text per contact per day and 4 per week across all flows and campaigns. | Design choice |

SMS outside the US: UK PECR regulation 22 applies to texts the same way as email ([legislation.gov.uk](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22)); in the EU, ePrivacy Art. 13 covers texts as well as email (see the table above); Canada follows the email rules above (unverified for SMS specifics). If the merchant texts outside the US, check local rules first.

## SMS checklist (all must pass before any SMS step is built or turned on)

1. The merchant explicitly wants SMS and has a budget per month for it (SMS costs money per message on every provider).
2. The sending tool has a registered or verified sender number (10DLC, toll-free verification or short code) for the countries being texted.
3. The signup form shows clear SMS consent text: what messages, roughly how often, "message and data rates may apply", "Reply STOP to opt out, HELP for help", consent is not a condition of purchase, link to terms and privacy policy. The checkbox is not pre-ticked.
4. Each contact's SMS consent is recorded in Shopify (SMS marketing status subscribed) or the provider, with date and source.
5. Every marketing text includes the store name and an opt-out line ("Reply STOP to opt out").
6. Quiet hours set to 8 a.m. to 9 p.m. recipient local time (or narrower).
7. Plain-language opt-outs are honored (the tool or the merchant handles replies like "no more texts").
8. Frequency cap set.
9. The merchant has said yes to this specific SMS flow.

If any item fails, SMS stays off and you tell the merchant exactly which item is missing.

## Consent check procedure (run before turning on any flow or sending any campaign)

1. **Identify the audience.** Which flow, which channel (email or SMS), which filter.
2. **Count it.** Read how many customers match and how many of them are subscribed to marketing on that channel (Customers, Segments, filters `email_subscription_status = 'SUBSCRIBED'` or `sms_subscription_status = 'SUBSCRIBED'`; over the API check field names with `graphql_schema` first). Report: "X customers match; Y have email marketing consent; Z will be excluded."
3. **Check the filter is in the flow.** The flow's audience condition must require marketing consent for that channel. If the provider has no such condition, use a consented segment as the trigger.
4. **Check regions.** Read the countries in the audience. For UK and EU contacts, require opt-in (or the UK soft opt-in conditions, all three). For Canada, check consent type and age. If unsure, exclude.
5. **Check the message.** Email: unsubscribe link and postal address present, honest subject, real From name. SMS: store name, STOP line, sent in quiet hours.
6. **Check imported contacts.** If any contacts were imported, ask where and when they opted in. No proof means excluded.
7. **Record it.** Append to `seller-starter/action-log.md`: date, flow, audience counts, consent filter used, regions, merchant's yes, and where the consent records live (Shopify customer consent fields or provider).
8. **Only then** ask for the merchant's yes to turn the flow on.

Seller Starter never changes a customer's consent status unless the merchant asks for that exact change and has proof of the opt-in (for example a signed form). It never removes or bypasses suppression or unsubscribe lists.

## Transactional vs marketing

- Transactional (no marketing consent needed, no promotions inside): order confirmation, shipping and delivery updates, refunds, returns, account and password messages, and real updates about an order the customer already placed (such as a preorder delay).
- Marketing (consent needed): welcome, abandoned checkout, cart and browse, cross-sell, win-back, birthday, product launches, promotions, back-in-stock alerts beyond the one alert the person asked for.
- Do not add promotions to transactional messages, and do not relabel a marketing flow as transactional to reach people without consent.

## Reviews and incentives (claims rules that touch lifecycle flows)

- No reward that depends on a review being positive (16 CFR 465.4) and no writing or inventing reviews (16 CFR 465.2) ([Cornell LII](https://www.law.cornell.edu/cfr/text/16/465.2), checked 2026-12).
- No hiding reviews by rating except abusive, fake or unrelated ones (16 CFR 465.7).
- Any incentive for reviews must be disclosed clearly (16 CFR 255.5 examples 6 and 9, [Cornell LII](https://www.law.cornell.edu/cfr/text/16/255.5), checked 2026-12).
- UK: fake reviews, hidden incentivized reviews and misleading presentation of reviews are banned outright (DMCC Act 2024, Schedule 20 para 13, [legislation.gov.uk](https://www.legislation.gov.uk/ukpga/2024/13/schedule/20), checked 2026-12).
