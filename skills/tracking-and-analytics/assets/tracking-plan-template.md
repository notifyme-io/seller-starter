# Tracking plan: <store name>

Made by Seller Starter (`tracking-and-analytics`) on <date>. Status: **draft until the merchant approves**. Nothing in this plan installs an app or changes a setting by itself; each change is done by the merchant after a yes and logged in `seller-starter/action-log.md`. Sources checked 2026-12. Not legal advice.

## 1. Scope

| Item | Answer |
|---|---|
| Channels in the next 90 days | <Meta / Google / TikTok / email / creators / other> |
| Ads running now? | <no / yes: which> |
| Countries sold to | <list> |
| Consent banner needed | <yes: EEA, UK, other / no / merchant to confirm with an advisor> |
| Banner used | <Shopify cookie banner / third-party app: name> |
| Payment provider (for the test order) | <Shopify Payments / other card provider / manual only> |
| Surface | <A / B / C / D / E> |

## 2. Measurement check (<date>)

| # | Check | Status (pass / fix / unknown) | What to do | Owner | Date done |
|---|---|---|---|---|---|
| 1 | Shopify Analytics records visits | | | | |
| 2 | Channel apps installed for every channel in scope | | | | |
| 3 | One pixel per platform in Customer events, no duplicate custom pixels | | | | |
| 4 | Meta Conversions API sending server events (reinstall if Standard/off was saved before 2026-11-11) | | | | |
| 5 | GA4 connected once through Google & YouTube | | | | |
| 6 | No old pixel code in the theme | | | | |
| 7 | Consent banner matches markets; third-party banner uses the Customer Privacy API | | | | |
| 8 | Recent orders show a source (counts only) | | | | |
| 9 | Customer account domain is a subdomain of the store domain | | | | |

**Top 3 fixes:** <1> / <2> / <3>

## 3. Test order (<date>)

| Step | Result (pass / fix / unknown) | Note |
|---|---|---|
| Payment method used for the test | | <single checkout test / Bogus / real order to cancel> |
| Pixel Helper: page_viewed, product_viewed, product_added_to_cart, checkout_started, checkout_completed | | <pixel tested> |
| Meta Events Manager: browser events | | |
| Meta Events Manager: server (Conversions API) events | | |
| GA4 Realtime or DebugView | | |
| TikTok Events Manager | | |
| Shopify order shows `tracking-check` campaign | | |
| Clean up: test order archived, test mode off, providers and auto-fulfillment back on | | |

## 4. UTM rule

- Lowercase only. Campaign pattern: `<yyyy-mm>-<short-topic>` (agreed: <pattern>).
- Source and medium table: see the skill's `references/utm-conventions.md` (changes agreed: <none / list>).
- No "shop" or "shopping" in campaign names unless it is a shopping campaign.

### Link table

| Date | Where it was posted | Full link | source | medium | campaign | content | Discount code | Owner |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

## 5. "How did you hear about us?"

| Item | Answer |
|---|---|
| Method | <post-purchase email question / survey app: name / not now> |
| Question wording | <exact text, kept the same every month> |
| Options | <channels in use + Friend or family + Search engine + AI assistant + Other> |
| Approved on | <date, merchant's words> |

Answers are self-reported. They sit next to UTM and order-source data and never override Shopify orders.

## 6. Reports to watch weekly

| Question | Report | Read by |
|---|---|---|
| Are visitors arriving? | Sessions over time; Sessions by referrer | |
| Where do visitors drop off? | Conversion rate breakdown | |
| Which channel brings sales? | Performance by marketing channel; Growth > Attribution (model: <Last non-direct click>) | |
| Which campaign or link worked? | Performance by marketing campaign; Sales attributed to marketing | |
| Which page or device leaks? | Sessions by landing page; Sessions by device | |

First weekly review (`weekly-growth-review`): <date>. Re-check this plan after any app, consent or theme change, and by <date + 6 months> at the latest.

## 7. Next action

<one action, who does it, where>
