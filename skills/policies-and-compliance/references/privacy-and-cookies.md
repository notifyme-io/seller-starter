# Privacy policy, cookie banner and Customer Privacy settings

**Not legal advice.** **Checked 2026-12** (sources read 2026-12-21). Re-check due **2027-06**. Unless another source is named, everything here is from [Shopify Help: customer privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings) (checked 2026-12).

## Where it lives

**Settings > Customer privacy** has four parts: **Privacy policy**, **Cookie banner**, **Data sharing opt-out page**, and **Shopify Network Intelligence**. Automated privacy settings are on by default for new stores and keep the banner and opt-out page in line with Shopify's current recommendations for the store's active markets.

The merchant switches these. The assistant checks, explains and gives the path (G5 in [guardrails.md](guardrails.md)).

## Check list

| # | Check | How to see it | Good result |
|---|---|---|---|
| P1 | Privacy policy published | Settings > Customer privacy > Privacy policy, or `/policies/privacy-policy` | Published, mentions the store's real apps and marketing |
| P2 | Active markets match where the store sells | Markets in the Shopify admin (ask for a screenshot) | Markets match Step 1 answers |
| P3 | Cookie banner on for UK, EEA (and any other opt-in region the merchant sells to) | Settings > Customer privacy > Cookie banner | Automated settings on, or regions set by hand to match |
| P4 | Third-party tracking covered | List apps and hand-added code (Meta, Google, TikTok, chat, reviews, popups) | Each one uses Shopify's Customer Privacy API, or a consent app covers it. Reuse the pixel list in `seller-starter/tracking-plan.md` if it exists; checking and rewiring each pixel belongs to `tracking-and-analytics` |
| P5 | Consent app regions match Shopify's | App settings vs Settings > Customer privacy > Cookie banner > Regions | Same regions in both |
| P6 | Data sharing opt-out page (US) | Settings > Customer privacy > Data sharing opt-out page | On, linked in the footer menu with the "Your Privacy Choices" icon |
| P7 | Cookie preferences reachable | Storefront footer or policies section | Shoppers can reopen their choices |
| P8 | Privacy texts translated | Settings > Customer privacy > More actions > Localize (Translate & Adapt) | Each store language has the banner, opt-out page and policy |

## Cookie banner facts

- A privacy policy must be published before the cookie banner or the opt-out page can be used.
- With automated settings, Shopify sets up the banner for UK and EEA visitors when the store has active markets there. Outside configured regions (for example the US) the banner is off by default, but the merchant can turn it on anywhere.
- Shopify's banner governs Shopify's own tools, including cookies and Shopify Pixels. Third-party cookies or pixels installed by hand or through apps may need a third-party cookie banner, or custom code that uses the Customer Privacy API.
- Third-party banner: pick one from the **Cookie Consent** category of the Shopify App Store. Then, in Settings > Customer privacy > Cookie banner, remove Shopify's banner if that option is offered and set the same regions as the app. If regions do not match, non-essential data can be processed before a visitor consents.
- Shopify recommends that a third-party banner names Shopify, for example: "We and our partners, including Shopify, use cookies and other technologies to personalize your experience, show you ads, and perform analytics, and we will not use cookies or other technologies for these purposes unless you accept them. Learn more in our Privacy Policy." The privacy policy must link to the Shopify Consumer Privacy Policy.
- UK law: PECR regulation 6 is the rule on storing or reading information on a visitor's device; strictly necessary storage is exempt ([legislation.gov.uk reg 6](https://www.legislation.gov.uk/uksi/2003/2426/regulation/6), page loaded 2026-12; this summary is from general knowledge, verify before relying on this). The ICO's cookie guidance could not be loaded.
- EU: the ePrivacy Directive Article 5(3) sets the same consent idea for EU visitors (EUR-Lex blocked our reader; verify before relying on this).

## What changes after the banner goes on

In banner regions, non-essential data is collected only after consent. Session counts and conversion rates can drop in reports. Pixels follow the consent given. Tell the merchant this in advance so they do not read it as a sales drop.

## Data sharing opt-out page (US)

- The page lets visitors opt out of the sale or sharing of their data and of "targeted advertising" processing, as privacy laws define those terms.
- It honours the Global Privacy Control (GPC) browser signal. Adding the page link to a store menu adds a "Your Privacy Choices" icon automatically (CSS class `shopify-dns-link-icon` if the theme needs styling).
- Path: Settings > Customer privacy > **Data sharing opt-out page** > automated settings, or Edit regions and content > choose the menu position > **Save**.
- Staff need these permissions to add it: Store settings (Manage settings), Online store (Blog posts and pages), Content (Menus).
- California: under the CCPA, consumers can opt out of the sale or sharing of their personal information, including through GPC, and businesses that sell personal information need a clear "Do Not Sell or Share My Personal Information" link. The CCPA applies to for-profit businesses that do business in California and meet any of: gross annual revenue over $25 million; buying, selling or sharing personal information of 100,000 or more California residents or households; or 50% or more of annual revenue from selling California residents' personal information ([California AG CCPA FAQ](https://oag.ca.gov/privacy/ccpa), checked 2026-12). Other US states have their own laws with other thresholds: verify before relying on this. Turning on Shopify's free opt-out page is a safe default either way.

## Shopify Network Intelligence

When enabled, Shopify uses the store's customer data together with other merchants' data to power some features; no other merchant can see the store's data. The merchant can disable it at any time, but that restricts apps and features that need it. Shopify's help page lists them; our earlier check of that page named Shopify Messaging, the Shop channel, Audiences, Collabs, Collective and Search & Discovery among others. Never toggle it. Explain, link Shopify's page, and let the merchant decide.

## Privacy policy content

Use Shopify's automated privacy policy as the base. It adapts with Liquid conditions such as `selling_to_europe` (EEA, UK or Switzerland as an active market), `selling_to_united_states`, `cookie_banner_enabled`, `data_sale_opt_out_enabled` and `shopify_network_intelligence_enabled`. Sidekick cannot change the privacy policy.

Add-ons to discuss with the merchant (draft only, one yes per text):
- Marketing email and SMS: what is sent, how to unsubscribe.
- Apps that collect data (reviews, chat, popups, analytics, ads pixels) by name.
- Who to contact about personal data.
- EU and UK: GDPR rights and the lawful basis for each use. Your Europe's business guide on GDPR is a plain starting point ([Your Europe: data protection](https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm), checked 2026-12).

Never claim the store is "GDPR certified" or "fully compliant".
