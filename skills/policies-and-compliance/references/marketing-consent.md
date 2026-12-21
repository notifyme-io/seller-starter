# Marketing consent: setup and rules

**Not legal advice.** **Checked 2026-12** (sources read 2026-12-20 and 2026-12-21). Re-check due **2027-06**. This skill sets up how consent is collected and recorded. It never sends a message. Sending, and the consent check before each send, belong to the `lifecycle-flows` skill if it is installed (its `sms-and-consent` reference has the full send-time procedure); the short form is in G6 of [guardrails.md](guardrails.md).

## Shopify settings (collection)

From [Shopify Help: subscriber list management](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management) (checked 2026-12):

| Setting | Path | Seller Starter default |
|---|---|---|
| Where the email opt-in box shows | Settings > Checkout > **Marketing opt-in**: Checkout only, Sign-in page only, or Checkout and sign-in page > Save | Checkout and sign-in page |
| Preselect the sign-up option | Same section, optional checkbox | **Off** (required off for EU and UK shoppers, see below; off everywhere is our safe default) |
| Double opt-in email | The confirmation email is edited under Settings > Notifications; it must contain no marketing | Recommend on for EU, UK and German-speaking markets. Where the switch lives was not on the page we read: verify in the admin |
| Newsletter form success text | Online Store > theme > **Edit default theme content**, field "Confirmation" (Newsletter form) or "Post success" (Sign up) | After double opt-in: "Check your email to confirm your subscription!" |
| A single customer's consent | Customers > the customer > Edit marketing settings | Change only on the customer's own request, or with proof of opt-in |

Other facts from the same page:
- Shopify says double opt-in is required by law in some countries. Customers who subscribed before it was turned on do not have to confirm.
- If a signup app is used, set double opt-in in that app too; if the app has none, people who sign up there are marked subscribed in Shopify.
- Buying an email list and adding it to the subscriber list is prohibited by Shopify's Terms of Service.

## Rules by region (summary)

| Region | Email | Source |
|---|---|---|
| EU and EEA | Consent must be a clear affirmative act. GDPR Recital 32: "Silence, pre-ticked boxes or inactivity should not therefore constitute consent." Marketing email to people who did not opt in: ePrivacy Directive Article 13, with a similar-products exception for existing customers (not loaded: verify before relying on this) | [GDPR via legislation.gov.uk](https://www.legislation.gov.uk/eur/2016/679/introduction), checked 2026-12 |
| UK | PECR regulation 22: prior consent, or the soft opt-in only when all three hold: details collected during a sale or negotiation of a sale; marketing only for similar products or services; a simple free way to refuse offered when the details were collected and in every message. UK GDPR keeps Recital 32 | [legislation.gov.uk reg 22](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22), checked 2026-12 |
| US | CAN-SPAM: no prior consent needed by this law, but no deceptive subject lines; a working opt-out that keeps working at least 30 days after sending; opt-outs honoured within 10 business days; no selling or passing on an address after opt-out; commercial messages identified as ads; a valid physical postal address | [15 USC 7704, Cornell LII](https://www.law.cornell.edu/uscode/text/15/7704), checked 2026-12 |
| Canada | CASL: express or implied consent; implied consent commonly described as 2 years after a purchase, 6 months after an inquiry. Official pages blocked our reader: unverified | [CASL](https://laws-lois.justice.gc.ca/eng/acts/E-1.6/), not loaded |

SMS (US): marketing texts need prior express written consent, sending only 8 a.m. to 9 p.m. recipient local time, an opt-out word in every text, and opt-outs honoured within 10 business days (47 CFR 64.1200, [Cornell LII](https://www.law.cornell.edu/cfr/text/47/64.1200), checked 2026-12). SMS stays off in this skill: set up only the consent text and the checkbox, never a send.

## Signup form text (draft, needs the merchant's yes)

Email, for a popup, footer form or account page:

```
Get [WHAT: new arrivals, restock alerts, offers] from [STORE NAME] by email,
about [FREQUENCY: e.g. twice a month]. Unsubscribe any time with one click.
See our Privacy Policy.
[ ] Yes, email me   <- not pre-ticked
```

SMS, only if the merchant has chosen to start SMS later:

```
[ ] Text me [WHAT] from [STORE NAME]. Up to [NUMBER] messages a [WEEK/MONTH].
Consent is not a condition of purchase. Message and data rates may apply.
Reply STOP to opt out, HELP for help. See our Terms and Privacy Policy.
```

Rules for both: never pre-tick, never hide the box inside terms acceptance, say what and how often, and do not promise a discount the store does not have.

## Check list for this skill

| # | Check | Good result |
|---|---|---|
| M1 | Checkout opt-in box shown | On at checkout (and sign-in if the store has accounts) |
| M2 | Preselect off | Off, at least when selling to EU or UK |
| M3 | Double opt-in decided | On for EU, UK and German-speaking markets, or a recorded reason why not |
| M4 | Confirmation email has no marketing | Plain confirm link only |
| M5 | Form texts say what, how often, how to leave | Approved text live |
| M6 | Signup apps use the same opt-in rules | Each app's double opt-in setting matches Shopify's |
| M7 | No bought or scraped lists | Merchant confirms; imported contacts have a known opt-in source |
| M8 | Privacy policy mentions marketing | Says what is sent and how to unsubscribe |

Never change customers' consent in bulk, and never mark imported contacts as subscribed without proof of how and when they opted in.
