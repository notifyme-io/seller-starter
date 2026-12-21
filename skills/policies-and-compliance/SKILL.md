---
name: policies-and-compliance
description: "Check and fix the legal basics of a Shopify store: refund and return, privacy, terms of service, shipping, contact and legal notice policies, the cookie banner and Customer Privacy settings, email and SMS marketing consent, accessibility basics, and warnings for regulated or age-restricted products. Use when a merchant asks about store policies, a return or refund policy, privacy policy, terms of service, shipping policy, an Impressum or legal notice, GDPR, CCPA, a cookie banner or cookie consent, Do Not Sell or Your Privacy Choices, marketing opt-in, CAN-SPAM, accessibility or WCAG, age verification, or selling supplements, cosmetics, alcohol, vapes, CBD or children's products. Starts with Shopify's free automated policies, privacy settings and Sidekick, checks what is missing for the countries the store sells to, drafts missing text from the store's real details, and writes a dated compliance check. Not legal advice. Each policy or legal text is shown in full and needs its own yes before it is published."
license: MIT
---

# Policies and compliance

The legal basics a new store needs before it sells: the policy pages, the cookie banner, marketing consent, accessibility basics and product warnings. This skill checks what the store has, fills gaps with Shopify's own tools first, drafts anything still missing from the store's real details, and writes a dated report. The merchant publishes each legal text only after reading it and saying yes to that text.

**Not legal advice.** Say this at the start and whenever a rule drives a decision. Shopify says the same about its own templates: they are not legal advice and may not cover every requirement ([Shopify Help: store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), checked 2026-12). When the stakes are real (regulated products, many countries, subscriptions, a complaint or a letter from a regulator), tell the merchant to have a qualified advisor in their country review the result.

Plain words used here:
- **Policy**: a page Shopify manages for you (return and refund, privacy, terms of service, shipping, contact information, legal notice, subscription cancellation). Shopify links them in the checkout footer automatically.
- **Automated policy**: Shopify writes and updates the text from your store settings (address, email, legal business name, shipping and return rules).
- **Consent**: a customer's recorded yes to marketing, or to non-essential cookies.
- **Regulated product**: anything with extra legal rules, for example food supplements, cosmetics, alcohol, tobacco and vapes, CBD, children's products, electrical goods.

## Where this skill fits (be honest)

Shopify already does most of this for free. Automated store policies write the return, terms, shipping and contact policies from store settings. Automated privacy settings write the privacy policy and, for UK and EEA visitors, set up a cookie banner. Sidekick inserts policy templates and lists the placeholders to fill ([store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), [customer privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings), checked 2026-12). Seller Starter adds the check (what is missing for the countries this store sells to), the questions that make the automated text correct, region add-ons Shopify's templates may not cover, and a dated report. If Shopify's automated policies are on and the store settings behind them are right, say so and stop there. Do not replace Shopify's tools; check and complete what they produce.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). The ones that matter most here:

1. **One policy, one yes.** Show each policy or legal text in full, one at a time. Publish only after a yes for that exact text. A yes to "fix my policies" is not a yes to publish five texts (G2). Log each one (G4).
2. **Dry run first.** Read and report before any write. Show the current text and the new text side by side when a policy already exists (G1).
3. **Shopify's path first.** Default to the merchant saving the text in the admin or through Sidekick. Write over the API only on surfaces that allow it, after the yes, and never over a policy that has automation turned on (see Step 0).
4. **Never invent facts in a policy.** Return windows, shipping times, addresses, company names, VAT numbers and contact details come only from the store's settings or the merchant's own words. Unknown means a visible `[PLACEHOLDER]`, never a guess.
5. **No health or product claims.** Warnings and claims for regulated products are drafted for review and held. Never publish a health, cure or "safe for" claim (G7).
6. **Consent before any send.** Marketing goes only to contacts with recorded consent (G6). This skill sets up consent collection; it never sends.
7. **Privacy settings are the merchant's switches.** Never turn Shopify Network Intelligence, the cookie banner or automated privacy settings on or off for the merchant. Explain, give the path, let them click (G5).
8. **Dated sources.** Every rule below carries a source and a check date. Rules marked "verify before relying on this" could not be confirmed from a primary source. If today is after **2027-06**, tell the merchant the rules are due for a re-check (G11).

Stop command: if the merchant says "stop everything", make no further writes, list every policy or setting changed this session with where to undo it (Settings > Policies > Get past policies exports earlier versions), and log it.

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md). What that means for this skill:

| Surface | Read policies | Write policies | Customer Privacy, checkout opt-in |
|---|---|---|---|
| A. Preview store (Shopify MCP) | No: legal policy reads were refused on 2026-12-20 (no `read_legal_policies` scope). Ask the merchant, and expect none on a new store | No (same reason). Draft now; the merchant saves after the store is saved, or hands it to Sidekick | Not readable. Ask, and give the admin path |
| B. Existing store, hosted connector | Raw Admin API fallback: `shop { shopPolicies { ... } }`, confirm each call | `shopPolicyUpdate` (needs `write_legal_policies`) through the fallback, one policy per yes, only when automation is off for that policy | Not exposed. Ask for a screenshot, give the admin path |
| C. Existing store, AI Toolkit | `shopify store execute` with `read_legal_policies` | Same as B, with `--allow-mutations` and `write_legal_policies` | Same as B |
| D. No Shopify tools | Public pages `/policies/refund-policy`, `/policies/privacy-policy`, `/policies/terms-of-service`, `/policies/shipping-policy` (and `/policies/subscription-policy` if subscriptions are sold), plus the homepage footer | No. Give the admin path or a Sidekick prompt | Visit the store as a shopper from the merchant's description; ask for screenshots |
| E. Sidekick | Sidekick can read and reword policy text in the admin | Sidekick inserts templates and fills placeholders; nothing changes until the merchant clicks Save. Sidekick cannot change the privacy policy or any policy with automation on | Merchant clicks |

API notes (checked 2026-12 on shopify.dev): `shopPolicyUpdate` takes `shopPolicy: ShopPolicyInput!` and returns `shopPolicy` and `userErrors`. `ShopPolicyType` values are `CONTACT_INFORMATION`, `LEGAL_NOTICE`, `PRIVACY_POLICY`, `REFUND_POLICY`, `SHIPPING_POLICY`, `SUBSCRIPTION_POLICY`, `TERMS_OF_SALE`, `TERMS_OF_SERVICE`. The exact fields of `ShopPolicyInput` and of the read query were not confirmed: look them up with `graphql_schema` (or the Toolkit's schema help) before the first call. How an API write interacts with an automated policy was not confirmed either, so ask the merchant whether **Use automated policy** is on for that policy first; if it is on or they are not sure, use the admin path.

## Step 1: gather the facts (max 3 questions at a time)

Skip anything already in `seller-starter/profile.md` or said in chat. Ask the first three, then the rest only if needed.

1. Which countries or US states do you sell to (or plan to in the next 3 months)?
2. What do you sell? Anything that is eaten, applied to skin, inhaled, plugged in, made for children, age-restricted, or sold as a subscription?
3. Are your store's legal business name, business address, support email and phone filled in under Settings > General (or Settings > Store details)? Do you have a VAT or company registration number?

Then, as needed:
4. Your return rule: how many days, who pays return shipping, which items cannot be returned, refund or exchange or store credit?
5. Your real shipping times: handling time, and delivery time per region? Skip this if `seller-starter/shipping-plan.md` exists (`shipping-setup` writes it); use its times, costs and countries.
6. Which apps or pixels track visitors (Meta, Google, TikTok, reviews, chat, email popups)? Did you add any tracking code by hand? Skip this if `seller-starter/tracking-plan.md` exists (`tracking-and-analytics` writes it); use its list of pixels and apps.
7. How do you collect email or SMS signups today (checkout box, popup, form app)?

Read from the store where the surface allows (read-only, say what you read): the policies, the footer menu, the markets or shipping countries, the product types and tags (to spot regulated products), and installed apps that track visitors if visible.

## Step 2: policy check

Check every policy against the list below. Details, region add-ons and draft skeletons: [references/policy-drafting.md](references/policy-drafting.md).

| Policy | When it is needed | Shopify path |
|---|---|---|
| Return and refund | Always (a launch blocker) | Settings > Policies > Return and refund policy, automation available |
| Privacy | Always (a launch blocker, and the cookie banner needs it) | Settings > Customer privacy > Privacy policy (automated privacy settings) |
| Terms of service | Always | Settings > Policies, automation available |
| Shipping | Always for physical goods | Settings > Policies, automation available |
| Contact information | Always; some regions require it to be easy to find | Settings > Policies, automation available |
| Legal notice (Impressum) | Selling to Germany or Austria, and recommended for the EU | Settings > Policies > Legal notice (no automation; template or own text) |
| Subscription cancellation | Only if you sell subscriptions | Settings > Policies > Purchase options cancellation policy |

For each policy, record one of: **OK** (exists, matches what the merchant told you), **Fix** (exists but wrong, vague or missing a region add-on), **Missing**, **Unknown** (could not read). Then check:
- The text matches reality: the return days, shipping times, address and email the merchant gave you. A policy that promises more than the store does is a problem, not a feature.
- No leftover template text, `[brackets]`, another store's name, or a link to the EU Online Dispute Resolution (ODR) platform. That platform was closed: Regulation (EU) 2024/3228 repealed the ODR Regulation from 20 July 2025, and complaints stopped on 20 March 2025 ([EUR-Lex 2024/3228](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R3228), checked 2026-12 in a browser).
- Region add-ons for the countries from Step 1 (EU and UK 14-day withdrawal, US shipping-time rule, Impressum), listed in the reference file.
- Footer links: Shopify links policies in the checkout footer automatically, but the storefront footer is the theme's menu. Add missing ones under **Content > Menus** > footer menu > **Add menu item** > Link: search the policy > **Save menu** ([store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), checked 2026-12).

### Fixing a policy: Shopify's way first

1. **Automated policy, settings right:** recommend it. Path: **Settings > Policies** > click the policy > turn on **Use automated policy** > review > **Save**. Warn first: turning it on replaces the current text and its custom translations, so the merchant should copy the current text before switching ([store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), checked 2026-12).
2. **Automated policy, settings wrong:** the fix is in the settings it reads from (store address, legal name, store email, phone, shipping destinations, estimated delivery dates, EU/UK VAT number, return rules), not in the policy. Give the merchant the list and the place for each.
3. **Needs custom text** (an add-on automation does not cover, or a policy with no automation): draft it (Step 2a), then the merchant saves it, or hands it to Sidekick.

Sidekick prompt (no automation on that policy):

```
Open my [policy name] in Settings > Policies. Insert the [policy name] template
and list every placeholder I need to fill in. Fill them with these details:
[details from Step 1]. Do not save. Show me the full text first.
```

Sidekick cannot change the privacy policy or a policy with automation on ([store policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), checked 2026-12). For those, the merchant edits in Settings directly.

### Step 2a: drafting and the per-policy yes

1. Build the draft from the skeleton in [references/policy-drafting.md](references/policy-drafting.md) and the merchant's answers only. Leave a visible `[PLACEHOLDER]` for anything unknown.
2. Show the full draft of **one** policy, plus a short list of what changed from the current version (or "new policy").
3. Ask: "Publish this [policy name] exactly as shown? It will replace the current one at /policies/[handle]." Only a yes to that question counts.
4. On a yes: the merchant saves it in the admin (default), or, on B or C with automation off, you run `shopPolicyUpdate` for that one policy, read it back, and show the live URL.
5. Log it (G4): policy, surface, approver's words, before (first lines or "none"), after (first lines), result, undo (Settings > Policies > **Get past policies** exports earlier versions, kept for 2 years).
6. Next policy. Never batch several policies into one write or one yes.

## Step 3: cookies and Customer Privacy

Details: [references/privacy-and-cookies.md](references/privacy-and-cookies.md).

Check, in **Settings > Customer privacy** ([customer privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings), checked 2026-12):
1. **Privacy policy is published.** The cookie banner and the opt-out page cannot be used without one.
2. **Cookie banner.** With automated privacy settings, Shopify sets up the banner for UK and EEA visitors when those markets are active. Confirm the markets match where the store really sells.
3. **Third-party tracking.** Shopify's banner covers Shopify's own tools and pixels added through Shopify. Tracking code added by hand, or by apps that do not use the Customer Privacy API, may need a cookie consent app (App Store category "Cookie Consent") that does. Use the same regions in both, or data may be collected before consent.
4. **Data sharing opt-out page** (US states such as California). Shopify's page honours the Global Privacy Control signal and adds a "Your Privacy Choices" link. Under the CCPA, businesses that sell or share personal information for cross-context behavioural advertising need a clear "Do Not Sell or Share My Personal Information" link; the CCPA applies to for-profit businesses doing business in California that meet any of its thresholds (for example over $25 million gross annual revenue, or buying, selling or sharing data of 100,000 or more California residents or households) ([California AG CCPA FAQ](https://oag.ca.gov/privacy/ccpa), checked 2026-12). Small stores often fall below these, but other US state laws differ: verify before relying on this, and turning on Shopify's page is a free safe default.
5. **Shopify Network Intelligence.** Only explain it. Turning it off restricts apps and features that depend on it (Shopify lists several of its own, such as Shop channel, Audiences and Collabs). Never toggle it, and tell the merchant to read Shopify's list before they do.

Tell the merchant: once a banner is on, analytics in banner regions count only visitors who accepted, so sessions and conversion rates can look lower. That is expected, not a broken store.

## Step 4: marketing consent setup

Details and region rules: [references/marketing-consent.md](references/marketing-consent.md). This step sets up collection. Sending is for `lifecycle-flows` and needs its own consent check.

1. **Checkout and sign-in box.** **Settings > Checkout** > **Marketing opt-in**: choose Checkout only, Sign-in page only, or both > **Save** ([Shopify Help: subscriber list](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management), checked 2026-12).
2. **Preselect the sign-up option: leave it off** when selling to the EU or UK (GDPR Recital 32: "Silence, pre-ticked boxes or inactivity should not therefore constitute consent", [legislation.gov.uk](https://www.legislation.gov.uk/eur/2016/679/introduction), checked 2026-12). Our safe default is off everywhere, because a store's audience rarely stays in one country.
3. **Double opt-in.** Shopify notes it is required by law in some countries. If the merchant turns it on: the confirmation email is edited under **Settings > Notifications** and must contain no marketing; update the newsletter form's success message (Online Store > Themes > ... > **Edit default theme content**, field "Confirmation" or "Post success") to say "Check your email to confirm"; and check any signup app's own double opt-in setting ([subscriber list](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management), checked 2026-12). Where to switch double opt-in on was not confirmed on that page: verify in the admin.
4. **Signup form wording.** Draft text that says what people get and how often, and how to unsubscribe. The merchant approves it like a policy (Step 2a, one yes per text).
5. **No bought lists.** Shopify's terms prohibit adding purchased email lists ([subscriber list](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management), checked 2026-12).
6. **SMS** stays off until the SMS rules in [references/marketing-consent.md](references/marketing-consent.md) are met.

## Step 5: accessibility basics

Details and the check list: [references/accessibility.md](references/accessibility.md).

Check the storefront against Shopify's own accessibility guidance ([Shopify Help: accessibility](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/accessibility), checked 2026-12): alt text on product images, colour contrast, heading order, text size, link styling, no autoplaying media, captions on video, visible keyboard focus. Report what you find; free testers such as WAVE or axe DevTools give the merchant a second check.

- Fixes in product data (alt text) follow G2: list which products, get a yes, change one at a time.
- Fixes in the theme stay pending or go to an unpublished copy, with before and after screenshots, and need a yes (G1). The `store-redesign` skill can do theme work if it is installed.
- Do not recommend accessibility overlay or "instant compliance" widgets as a fix. Shopify warns overlays do not fix accessibility issues and can get in the way of screen readers.
- EU: the European Accessibility Act covers e-commerce ([European Commission](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en), checked 2026-12). Its application date (28 June 2025) and the exemption for microenterprises providing services: verify before relying on this.

## Step 6: regulated and age-restricted products

Details: [references/regulated-products.md](references/regulated-products.md).

1. Flag products by type, tags and description: supplements, cosmetics and skin care, food, alcohol, tobacco and vapes, CBD and hemp, weapons and knives, medical devices, children's products and toys, electrical goods, anything with a health claim.
2. For each flagged product, list the questions the merchant must answer (licence, labelling, where they may ship, age checks) and the official source to check. Do not decide legality yourself.
3. Shopify's Acceptable Use Policy expects merchants to follow the law where they do business, and payment providers have their own restricted-business lists ([Shopify AUP](https://www.shopify.com/legal/aup), checked 2026-12). Tell the merchant to check the Shopify Payments terms for their country for these products. We could not confirm a current list.
4. Age-restricted products: suggest an age verification app from the Shopify App Store (compare reviews and price; say what it costs and what data it gets before any install, G2). Note that a "click to confirm your age" popup may not be enough where the law requires real age checks: verify before relying on this.
5. Warnings and safety information (for example EU product safety details, California Proposition 65 warnings): draft them for review only, mark them "needs expert check", and never publish them on your own yes.
6. **Hold** any health, cure, weight-loss, appearance-change or "safe for" claim already on the store: list where it appears and recommend review. Do not rewrite it into a softer claim without the merchant's yes.

## Step 7: write the compliance check

Copy [assets/compliance-check-template.md](assets/compliance-check-template.md) to `seller-starter/compliance-check.md` in the merchant's workspace (create the folder if needed; if you cannot write files, paste it in chat). Fill it with:
- The date, surface, countries, and "Not legal advice".
- One row per check from Steps 2 to 6: status (OK, Fix, Missing, Unknown, Held), what you found, the fix, who does it (merchant in admin, Sidekick, this assistant after a yes), and the source.
- Blockers first (missing return or privacy policy, preselected consent for EU or UK visitors, claims on regulated products).
- A re-check date: 6 months from today, and at once if the store starts selling to a new country, adds subscriptions, or adds a regulated product.

Log the report in `seller-starter/action-log.md`. Hand open blockers to the merchant as a short numbered list, smallest first.

## Hand-offs

This skill owns the legal text. Other skills own the facts and the wiring behind it:
- Shipping rates, zones and delivery times: `shipping-setup` (`seller-starter/shipping-plan.md`). The shipping policy quotes them; it does not set them.
- Contact page, FAQ, saved replies and the day-to-day returns workflow: `customer-support-setup`. It links to the policies written here.
- Pixels, apps that track visitors, and checking that third-party tags respect the Customer Privacy API: `tracking-and-analytics`. This skill sets the banner and privacy settings and writes the privacy policy wording.
- Sending email or SMS, and checking consent at send time: `lifecycle-flows` and `email-campaigns`.
- Theme fixes found in the accessibility check: `store-redesign`.
- The pre-launch readiness gate (legal pages, LG checks): `store-audit`.

## Never

- Publish, overwrite or delete any policy or legal text without a yes for that exact text.
- Bundle several policies into one approval or one write.
- Invent a return window, shipping time, address, company name, VAT number, licence, certification or test result.
- Write over a policy that has automation on, or change the privacy policy through Sidekick.
- Toggle Shopify Network Intelligence, the cookie banner, automated privacy settings or payment settings.
- Preselect a marketing consent box for EU or UK shoppers, or treat a purchase as marketing consent.
- Publish health, cure or safety claims, or product warnings, without expert review.
- Recommend an accessibility overlay as a fix, or claim a store is "compliant", "GDPR certified" or "accessible" because a check passed.
- Click through the Shopify admin with a browser on the merchant's behalf.
- Present any of this as legal advice.

## References

- [references/policy-drafting.md](references/policy-drafting.md): what each policy must cover, questions to ask, region add-ons, draft skeletons with placeholders.
- [references/privacy-and-cookies.md](references/privacy-and-cookies.md): Customer Privacy settings, cookie banner, third-party consent apps, US opt-out, Network Intelligence.
- [references/marketing-consent.md](references/marketing-consent.md): email and SMS consent rules by region and the Shopify settings behind them.
- [references/accessibility.md](references/accessibility.md): the storefront accessibility check list and how to fix each item safely.
- [references/regulated-products.md](references/regulated-products.md): product categories that need extra checks, questions and official sources.
- [references/sources.md](references/sources.md): every source with its check date and status.
- [assets/compliance-check-template.md](assets/compliance-check-template.md): the report template.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules (identical copy in every skill).
