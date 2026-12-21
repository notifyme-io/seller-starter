# Sources

Every source this skill relies on, with its check date and status. **Re-check due 2027-06.** If today is later, tell the merchant the rules may be out of date (G11 in [guardrails.md](guardrails.md)).

Status:
- **Verified**: the page was read and the point used here was found on it.
- **Loaded, partly read**: the page loaded; only the part named was read. Other points from it are marked "verify before relying on this" where used.
- **Not loaded**: the page blocked automated reading or did not exist. Points that rely on it are marked "verify before relying on this" or "unverified".

## Shopify

| Source | Used for | Checked | Status |
|---|---|---|---|
| [Store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos) | Policy list, automated policies and their inputs, Sidekick limits, past policies (2 years), menus, policy URLs, PO box note | 2026-12-21 | Verified |
| [Customer privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings) | Cookie banner, third-party banners and regions, opt-out page, GPC, icon, staff permissions, analytics impact, Network Intelligence, Liquid conditions, localising | 2026-12-21 | Verified |
| [Subscriber list management](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management) | Marketing opt-in setting, preselect option, double opt-in notes, form success text, bought lists, single-customer consent | 2026-12-21 | Verified (the double opt-in switch location was not on the page) |
| [Accessibility best practices for themes](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/accessibility) | Accessibility check list, overlays, WAVE and axe, "consult a lawyer" | 2026-12-21 | Verified |
| [Acceptable Use Policy](https://www.shopify.com/legal/aup) | Merchant follows the law, no self-harm products, no Protected Health Information, payment terms apply | 2026-12-21 | Verified |
| [shopPolicyUpdate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/shopPolicyUpdate) and `ShopPolicyType` | Scope `write_legal_policies`, input and return, policy type values | 2026-12-21 | Verified (the fields of `ShopPolicyInput` and interaction with automated policies not checked) |
| Shopify MCP preview store scopes | Legal policy reads refused on a preview store | 2026-12-20 | Observed in a tool call |
| Shopify Payments restricted businesses | Category limits for payments | 2026-12-21 | Not loaded (URL redirected); no specific claim made |

## Laws and regulators

| Source | Used for | Checked | Status |
|---|---|---|---|
| [GDPR Recital 32 (legislation.gov.uk copy)](https://www.legislation.gov.uk/eur/2016/679/introduction) | Pre-ticked boxes are not consent | 2026-12-21 | Verified (EUR-Lex blocked our reader) |
| [Your Europe: returns](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm) | EU 14-day withdrawal, return postage, exceptions | 2026-12-21 | Verified |
| [Your Europe: GDPR for business](https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm) | Plain starting point for GDPR duties | 2026-12-21 | Loaded, partly read |
| Directive 2011/83/EU (Consumer Rights Directive) | Information duties, model form, refund timing, 12-month extension | 2026-12-21 | Not loaded (EUR-Lex blocked); marked verify |
| [Regulation (EU) 2024/3228](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R3228) | ODR platform closed (repeal from 20 July 2025; complaints stopped 20 March 2025) | 2026-12-21 | Verified in a browser |
| [UK Consumer Contracts Regulations 2013, reg 30](https://www.legislation.gov.uk/uksi/2013/3134/regulation/30) | UK 14-day cancellation period for goods | 2026-12-21 | Verified |
| [UK PECR reg 22](https://www.legislation.gov.uk/uksi/2003/2426/regulation/22) | UK marketing email consent and soft opt-in | 2026-12-20 | Verified |
| [UK PECR reg 6](https://www.legislation.gov.uk/uksi/2003/2426/regulation/6) | Cookies consent and strictly necessary exemption | 2026-12-21 | Loaded, summary from general knowledge; marked verify |
| ICO cookie guidance | UK cookie practice | 2026-12-21 | Not loaded |
| ePrivacy Directive 2002/58/EC (Art 5(3), Art 13) | EU cookies and marketing email | 2026-12-21 | Not loaded (EUR-Lex blocked); marked verify |
| [15 USC 7704 (CAN-SPAM)](https://www.law.cornell.edu/uscode/text/15/7704) | US commercial email rules | 2026-12-21 | Verified |
| [47 CFR 64.1200 (TCPA rules)](https://www.law.cornell.edu/cfr/text/47/64.1200) | US SMS consent, hours, opt-out | 2026-12-20 | Verified (through the shared guardrails research) |
| [16 CFR 435.2 (FTC Mail Order Rule)](https://www.law.cornell.edu/cfr/text/16/435.2) | Ship within stated time or 30 days, delay option | 2026-12-21 | Verified |
| [California AG: CCPA](https://oag.ca.gov/privacy/ccpa) | Opt-out of sale or sharing, GPC, "Do Not Sell or Share" link, thresholds | 2026-12-21 | Verified |
| [Germany DDG § 5](https://www.gesetze-im-internet.de/ddg/__5.html) | Impressum duty, first items (name, address, legal form, representative) | 2026-12-21 | Loaded, partly read; rest marked verify |
| [CASL](https://laws-lois.justice.gc.ca/eng/acts/E-1.6/) and CRTC FAQ | Canada email consent | 2026-12-21 | Not loaded (403); unverified |
| [European Accessibility Act, Commission page](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en) | EAA covers e-commerce | 2026-12-21 | Verified (application date and microenterprise exemption not confirmed) |
| Directive (EU) 2019/882 (EAA text) | Application date, exemptions | 2026-12-21 | Not read; marked verify |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Technical accessibility standard | 2026-12-21 | Not loaded (403) |
| [ADA web guidance](https://www.ada.gov/resources/web-guidance/) | US accessibility guidance | 2026-12-21 | Loaded, not read |
| [Regulation (EU) 2023/988 (GPSR)](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R0988) | Product safety details for distance sales | 2026-12-21 | Not loaded; marked verify |
| [Proposition 65 warnings](https://www.p65warnings.ca.gov/) | California chemical warnings | 2026-12-21 | Not loaded (empty page); marked verify |
