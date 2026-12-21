---
name: tracking-and-analytics
description: Measure before you spend on a Shopify store. Use when a merchant says "is my pixel working", "set up tracking", "set up the Meta pixel", "Conversions API", "connect Google Analytics", "GA4", "TikTok pixel", "cookie banner", "consent", "UTM links", "where do my sales come from", "test my tracking with a test order" or "how did you hear about us survey". Runs a read-only measurement check (Shopify Analytics reports, installed channel apps, customer events, consent settings, order sources), then guides the merchant through the free Facebook & Instagram, Google & YouTube and TikTok apps, the Customer Privacy cookie banner, one UTM naming rule, a test order that proves events fire in the Shopify Pixel Helper and in each ad platform, a post-purchase "how did you hear about us" question, and the Shopify reports to watch each week. The merchant installs and connects apps after a yes; the agent never clicks the admin. Writes seller-starter/tracking-plan.md.
license: MIT
---

# Tracking and Analytics

Answers one question before any money is spent: **"If someone buys tomorrow, will I know where they came from, and will my ad platforms learn from it?"** Shopify records sessions, orders and order sources by itself. Ad platforms only learn from what their pixel and server events receive. This skill checks what is already in place, guides the merchant through the free Shopify channel apps for the gaps, proves the setup with one test order, and writes a short tracking plan. Shopify orders stay the source of truth for sales; `weekly-growth-review` reconciles platform numbers against them.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). For this skill:

- **Read-only by default.** Every check in Step 1 only reads. Nothing in the store changes until the merchant says yes to a named action.
- **Install, uninstall or connect an app needs a yes** (gate table). Before asking, show what it costs (the App Store listing says), which data it gets (customer events such as page views, add to cart, checkout and purchase, limited by the consent settings) and how to undo it.
- **The agent never clicks the admin** (G5). Channel apps, Customer events, Customer privacy, payment test mode and the Pixel Helper are all merchant steps. Give the exact admin path and say what they should see.
- **No payment settings, no money moves.** The agent never switches test mode, never places, cancels, refunds or archives an order. The merchant does each of those.
- **No pixel code pasted into the theme.** The channel apps install pixels for you. Removing old pixel code from a theme is a theme change: show the lines, keep the edit pending or on an unpublished copy, screenshot before and after, then wait for a yes (G1).
- **Never ask for tokens or logins.** A Conversions API access token, a Meta or Google login and an API key never go in chat. A pixel ID or a GA4 measurement ID (`G-...`) is not a secret and may be noted in the plan.
- **Respect consent** (G10). Never suggest turning a cookie banner off to get more data. Consent rules here are not legal advice.
- **No invented numbers.** No "good" conversion rates, no expected match rates. Compare the store with its own past weeks.
- **No customer data in the plan.** Test orders use an `@example.com` email. Prefer counts.
- **Log** every proposed and approved action in `seller-starter/action-log.md` (or a log block in chat).

## Step 0: Detect the surface and load the profile

Detect which tools you have, using [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Plan only. The store is password-locked, and on 2026-12-20 the preview MCP refused the pixels, reports, orders and customers scopes. Write the UTM rules and the tracking plan now; connect apps and run the test order after the store is saved. |
| B. Existing store, hosted connector | Read installed channels, recent orders and their source, and ask analytics questions one at a time. Cannot list pixels: the merchant reads Settings > Customer events. |
| C. Existing store, Shopify AI Toolkit | Same reads with `shopify store execute`, plus ShopifyQL reports through `shopifyqlQuery` when the `read_reports` scope is granted. Theme files can be read with `shopify theme pull` to look for old pixel code. |
| D. No Shopify tools | Read the public storefront HTML for signs of pixels (an observation, see [references/verification.md](references/verification.md)). Ask the merchant for screenshots of Customer events and Analytics. Everything else is a checklist. |
| E. Hand to Sidekick | Ready-to-paste report prompts, and admin paths for every merchant step. |

Also check whether a Meta Ads MCP, Google Ads MCP or TikTok for Business MCP is connected. If one is, it may read recent events or conversions; use only its read tools here. Do not assume any of them.

Load `seller-starter/profile.md` if it exists, and `seller-starter/launch-plan.md` if `first-sales-launch` already ran (reuse its tracking rows). Ask what is missing, at most 3 questions at a time:

1. Which channels will you use in the next 90 days: Meta (Facebook and Instagram), Google, TikTok, email, creators, others? Are any ads already running?
2. Which countries do you sell to? Do you use a cookie banner app other than Shopify's own?
3. When did you install the Facebook & Instagram channel, and do you remember the data-sharing level you saved? Has anyone pasted tracking code into your theme, or added pixels under Settings > Customer events by hand?
4. Which payment provider do you use (Shopify Payments, another card provider, or only manual payments)? This decides how the test order in Step 5 works.

Only set up what the merchant will use. A store that will only post organically on TikTok does not need the TikTok pixel yet; record it as "not needed now".

## Step 1: Read-only measurement check

Run every row the surface allows. Mark each **pass**, **fix** or **unknown**. A refused read is "unknown", never "none". Detailed queries and steps: [references/verification.md](references/verification.md).

| # | Check | How to read it | Pass when |
|---|---|---|---|
| 1 | Shopify Analytics records visits | B/C: ShopifyQL sessions query, or an analytics question. D/E: merchant opens Analytics > Reports > Sessions over time | Sessions appear for recent days |
| 2 | Channel apps installed | A/B/C: `publications(first: 20) { nodes { name } }`; installed channels appear by name. Otherwise ask, or Settings > Apps and sales channels | Every channel in the plan has its app |
| 3 | Pixels listed once each | Merchant opens Settings > Customer events and reads the App pixels and Custom pixels tabs (name and status) | One connected pixel per platform; no custom pixel that duplicates an app pixel |
| 4 | Meta Conversions API on | Ask when the channel was installed and what level was saved; merchant checks Meta Events Manager (Step 3a) | Server events show for the dataset |
| 5 | GA4 connected once | Google & YouTube app shows the GA4 property; Google Tag Assistant shows one GA4 tag | One `G-` tag, connected through the app |
| 6 | No old pixel code in the theme | C: search pulled theme files; A: `theme_bash` with `grep`; B: the connector's theme read if it has one; D: page HTML | No `fbq(`, `gtag(`, `ttq.` or tag manager snippets left from earlier setups |
| 7 | Consent banner matches markets | Merchant opens Settings > Customer privacy | Banner on for the regions that need it; privacy policy exists; any third-party banner is connected to Shopify's Customer Privacy API |
| 8 | Orders show a source | B/C: last 25 orders, `customerJourneySummary` (query in [references/verification.md](references/verification.md)) | Recent non-test orders show a first or last visit source; many empty ones point to missing UTMs or consent gaps |
| 9 | Customer account domain | If the store uses its own domain, merchant checks which domain customer accounts use (find the setting in admin; verify the exact path there) | It is a subdomain of the store domain, for example `account.example.com` (otherwise pixels and cookie consent fail on the order status page) |

Sources for rows 3, 7 and 9: [Shopify pixels overview](https://help.shopify.com/en/manual/promoting-marketing/pixels/overview), [Shopify pixels troubleshooting and app pixels](https://help.shopify.com/en/manual/promoting-marketing/pixels), [customer privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings), checked 2026-12.

Facts to tell the merchant while checking:

- The agent cannot list installed pixels through the Admin API: the `webPixel` query only returns the calling app's own pixel ([webPixel](https://shopify.dev/docs/api/admin-graphql/latest/queries/webPixel), checked 2026-12). The Customer events page is the real list.
- Since February 2025, Meta and Google pixels that were set up on the old Preferences page were converted to custom pixels with weaker measurement. If one is listed next to the channel app, it is a duplicate: migrate to the app and disconnect the custom pixel ([pixel migration](https://help.shopify.com/en/manual/promoting-marketing/pixels/pixel-migration), checked 2026-12).
- App pixels cannot be removed from Customer events; uninstalling the app removes them. Custom pixels can be disconnected or deleted there.

Report the result as a short table (check, status, what to do, who does it) and name the top 3 fixes.

## Step 2: Consent first (when the store sells into regions that need it)

Do this before connecting pixels, so the pixels start under the right rules. Full steps: [references/setup-guides.md](references/setup-guides.md#consent-and-the-cookie-banner).

- In consent-required regions (usually the EEA and the UK), Shopify runs pixels only after the visitor consents. New pixels need Marketing and Analytics permission by default.
- Settings > Customer privacy holds the privacy policy, the cookie banner and the data sharing opt-out page. Automated settings are on by default for new stores, and the banner is set up for the UK and EEA when those markets are active. A privacy policy is needed before the banner.
- A third-party banner must use the same regions as Shopify and pass consent through the Customer Privacy API. If it does not, pixels can stay "awaiting consent" or behave unpredictably.
- Expect fewer recorded sessions and a different conversion rate in those regions once the banner is on. That is measurement, not lost sales.
- For Google ads in the EEA, Google Consent Mode v2 plus valid consent is needed for personalised ads. The Google & YouTube app is the simpler path; a hand-made custom pixel needs Consent Mode code added by hand.
- Privacy policy text and legal questions go to `policies-and-compliance`. Not legal advice.

Sources: [understanding customer privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/understanding-customer-privacy-settings), [privacy settings](https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings), checked 2026-12.

## Step 3: Connect each channel (merchant does it, after a yes)

Only the channels from Step 0. Before each one, show a dry-run card and wait for a yes:

```
App: <Facebook & Instagram by Meta / Google & YouTube by Google LLC / TikTok by TikTok Inc.>
Cost: listing says "Free to install. Additional charges may apply." (ads are paid separately)
Data it gets: storefront and checkout customer events, within your consent settings
What changes: a new sales channel and an app pixel under Settings > Customer events
Who does it: you, in the Shopify admin (steps below)
Undo: uninstall the app (removes its pixel)
```

Step-by-step guides with sources: [references/setup-guides.md](references/setup-guides.md).

### 3a. Meta pixel and Conversions API

- Install the Facebook & Instagram channel ([App Store](https://apps.shopify.com/facebook)), connect the Meta business assets, then connect a pixel (dataset) under Sales channels > Facebook & Instagram > Settings > Share data settings.
- Since 2026-11-11 the Standard, Enhanced and Maximum levels are gone: connecting a pixel turns on browser events plus Conversions API (server events).
- **If "Standard" or "off" was saved before 2026-11-11, server events are not sent, and reconnecting the dataset does not change that.** The fix is to remove the channel, reinstall it, finish setup and connect the dataset again. Warn first: reinstalling can affect the Facebook Shop, Instagram Shopping and the catalog sync. This is an uninstall plus install, so it needs a yes.
- Remove old Meta pixel code from `theme.liquid`, and disconnect or delete any converted Meta custom pixel, so purchases are not counted twice.
- Verify in Meta Events Manager > your dataset > Overview: open an event's details and look for events received from the server (Conversions API).

Sources: [Meta data sharing](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing), [Meta pixel](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-pixel), checked 2026-12.

### 3b. Google Analytics 4 (and Google Ads conversions)

- Install the Google & YouTube channel ([App Store](https://apps.shopify.com/google)). Merchant Center is not needed for GA4 alone.
- In the app: Overview > "Just want to set up Google Analytics 4" > Get started, then connect the GA4 property (`G-` tag). If the merchant runs Google Ads, connect the Ads account too (`AW-` tag); purchase, add to cart and checkout started become the default conversions.
- Keep one GA4 tag. Remove legacy `gtag` or Google Tag Manager code from the theme and any custom pixel that sends to the same GA4 property.
- Verify with Google Tag Assistant, then GA4 Reports > Realtime (or DebugView while Tag Assistant is connected).

Sources: [Shopify GA4](https://help.shopify.com/en/manual/reports-and-analytics/google-analytics/migrating-to-google-analytics-4), [Google: Shopify, set up your Google tag](https://support.google.com/google-ads/answer/12183125), [GA4 Realtime](https://support.google.com/analytics/answer/9271392), [GA4 DebugView](https://support.google.com/analytics/answer/7201382), checked 2026-12.

### 3c. TikTok pixel

- Only if TikTok ads are in the plan. Install the TikTok app ([App Store](https://apps.shopify.com/tiktok), listed as "1-click TikTok Pixel integration"), connect TikTok For Business and the Business Center, and set up the pixel inside the app.
- Verify in TikTok Events Manager. TikTok's own setup pages could not be read when this skill was written: **verify the detailed steps in the app before relying on them.**

### 3d. Other platforms

Pinterest, Snapchat and similar: use the platform's own Shopify app from the App Store, the same way (yes first, merchant installs, verify in the platform). Do not hand-write custom pixels when an app exists.

## Step 4: One UTM rule for every link

Full rules, source and medium table and a link-table template: [references/utm-conventions.md](references/utm-conventions.md).

- Lowercase only. Values are case sensitive, so `Instagram` and `instagram` split into two rows.
- One fixed `utm_source` per platform and one `utm_medium` per channel type. Always set source, medium and campaign together; GA4 shows "(not set)" for the missing ones.
- Campaign names follow one pattern the merchant agrees to (default in the reference file). Avoid the words "shop" and "shopping" in them unless it is a shopping campaign: GA4 files those under its Shopping channels.
- Paid ads: use the platform's own URL parameter or auto-tagging feature instead of typing values by hand.
- Shopify attributes visits with `utm_campaign` to marketing, and also reads `ref`, `source` or `r` as a referral code.
- Every link the merchant posts goes into the link table in `seller-starter/tracking-plan.md`, so `weekly-growth-review` can match campaigns to orders.

Sources: [Google: URL builders and UTM best practices](https://support.google.com/analytics/answer/10917952), [GA4 default channel group](https://support.google.com/analytics/answer/9756891), [Shopify marketing attribution](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/marketing-performance), checked 2026-12.

## Step 5: Test order (prove events fire)

Run this after Steps 2 and 3, and again after any change to apps, consent or theme. The merchant does every admin step; the agent prepares the checklist and reads the results. Full checklist: [references/verification.md](references/verification.md#test-order-checklist).

1. **Pick the payment method for the test** (merchant, Settings > Payments). Shopify Payments: test a single checkout from the checkout preview bar, which leaves live sales running. Do not use store-wide test mode on a live store: it blocks real card orders. Other card providers: the Bogus test gateway, which needs other card providers deactivated first, so only on a store with no live sales. Manual payments only: a real small order the merchant cancels and refunds later, knowing fees may not come back.
2. **Pause auto-fulfillment apps** for the test, so nothing ships.
3. **Open the Shopify Pixel Helper**: Settings > Customer events > a pixel > Test. It checks one pixel at a time. If it says "Pixel is awaiting consent", accept the cookie banner or click "Give consent to continue test".
4. **Arrive through a tagged link**, for example `https://<your-domain>/products/<handle>?utm_source=test&utm_medium=test&utm_campaign=tracking-check`.
5. View the product, add to cart, start checkout with an `@example.com` email, pay with the test card, reach the thank you page.
6. **Read the Pixel Helper.** A green dot means the event was sent, a red dot means an error. Look for `page_viewed`, `product_viewed`, `product_added_to_cart`, `checkout_started` and `checkout_completed` (a platform may call it "Purchase").
7. **Check each platform.** Meta Events Manager (browser and server events), GA4 Realtime or DebugView, TikTok Events Manager. If a test-gateway order does not show as a purchase there, the Pixel Helper still proves Shopify sent `checkout_completed`; mark the platform row "unknown" and check again after the first real order.
8. **Check Shopify.** The order is marked as a test. Its customer journey can show the `tracking-check` campaign once ready (attribution data can take up to 24 hours).
9. **Clean up** (merchant): archive the test order (Orders > the order > More actions > Archive), turn test mode off, reactivate any provider that was switched off, turn auto-fulfillment back on.

Facts: test orders do not appear in sales reports or payouts but can still count in conversion rate. The Pixel Helper does not work on headless stores or stores in private mode. Sources: [test orders](https://help.shopify.com/en/manual/checkout-settings/test-orders), [payments test mode](https://help.shopify.com/en/manual/checkout-settings/test-orders/payments-test-mode), [placing a test order](https://help.shopify.com/en/manual/checkout-settings/test-orders/processing-test-order), [testing pixels](https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/testing), checked 2026-12.

## Step 6: Ask "How did you hear about us?"

Clicks miss word of mouth, podcasts, creators seen without a link and offline chats, and every ad platform claims the same sale for itself. One question after purchase fills part of that gap.

- No native Shopify post-purchase survey was found when this was written (2026-12); check the admin or ask Sidekick in case that changed.
- **Free path:** add the question to the post-purchase email with `lifecycle-flows`, with a reply or link answer.
- **App path:** survey apps that show the question on the thank you or order status page include [Fairing](https://apps.shopify.com/fairing), [Zigpoll](https://apps.shopify.com/zigpoll), [KnoCommerce](https://apps.shopify.com/knocommerce) and [Grapevine](https://apps.shopify.com/grapevine) (listings checked 2026-12; Fairing and Zigpoll list a free plan with limits, KnoCommerce and Grapevine are paid with a free trial). This is not a ranking. Check the current plan and price on the listing before installing; installing needs a yes.
- **Question design:** one question, single choice. Options only for channels the merchant really uses, plus "Friend or family", "Search engine", "AI assistant" and "Other (please say)". Keep the wording the same every month so answers can be compared.
- Answers are self-reported. Read them next to UTM and order-source data; never let them override Shopify orders.

## Step 7: Reports to watch each week

All under Analytics > Reports unless noted. Details and ShopifyQL versions: [references/verification.md](references/verification.md#shopifyql-reports).

| Question | Report | Sidekick prompt (Surface E) |
|---|---|---|
| Are visitors arriving? | Sessions over time; Sessions by referrer | "Show sessions by referrer for the last 7 days compared with the 7 days before" |
| Where do visitors drop off? | Conversion rate breakdown (sessions, with cart additions, reached checkout, completed checkout) | "Show my conversion rate breakdown for the last 30 days" |
| Which channel brings sales? | Performance by marketing channel (Category: Marketing); Growth > Attribution | "Show sessions and net sales by marketing channel for last month" |
| Which campaign or link worked? | Performance by marketing campaign; Sales attributed to marketing | "Show sessions and net sales by UTM campaign for last month" |
| Which page or device leaks? | Sessions by landing page; Sessions by device | "Show my conversion rate by device type for the last 30 days" |

Read these with care:

- Growth > Attribution uses Last non-direct click by default; Last click, First click, Any click and Linear are the other models. Say which model a number comes from.
- Spend only appears in the marketing channel report for apps that send cost (Pinterest, Snapchat, TikTok). Meta does not send cost, and Google cost sharing was limited early access when checked. A dash means "not available", not zero.
- Attribution data can take up to 24 hours. Test and deleted orders are left out of reports.
- Session metrics changed with a measurement update on 2026-09-21 to 23, and some marketing dimension values changed on 2026-10-18 (for example Twitter is now X). Do not compare across those dates without saying so.
- To browse the store without adding a session, use the eye icon in the admin.

Sources: [marketing reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/marketing-reports), [acquisition reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/acquisition-reports), [behaviour reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports), [marketing attribution](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/marketing-performance), checked 2026-12.

## Step 8: Write the tracking plan

Fill [assets/tracking-plan-template.md](assets/tracking-plan-template.md) and save it as `seller-starter/tracking-plan.md` (or show it in chat). It holds: channels in scope, consent setup, the status table (check, pass / fix / unknown, owner, date), the test-order result, the UTM rule and link table, the survey choice, the weekly reports list, and the date to re-check. Log what was proposed and approved.

End with **one next action**: the single most important fix, who does it and where. If everything passes, the next action is the weekly review.

## Hand-offs

- Launch plan and readiness gate: `first-sales-launch` (its tracking table can point here).
- Building, budgeting and reading paid ads: `paid-ads-builder`. It checks this skill's pixel status and UTM convention before any spend.
- Organic posts and their links: `social-content-engine`. Creator links and codes: `creator-collabs`. Email campaign links: `email-campaigns`. All of them use the UTM convention in [references/utm-conventions.md](references/utm-conventions.md).
- Weekly numbers, reconciling platform claims with Shopify orders, kill and scale rules: `weekly-growth-review`.
- Visitors arrive but do not buy: `sales-funnel-doctor`.
- Post-purchase email with the survey question: `lifecycle-flows`.
- Privacy policy, cookie banner wording and legal pages: `policies-and-compliance`.
- Pixel or tag code slowing the store: `store-speed-check` (agree here first which tags are still needed).
- Store-wide trust and readiness fixes: `store-audit`.

## Stop everything

This skill spends nothing and sends nothing. On "stop", "pause everything" or similar: cancel any proposal not yet approved, start no install, and remind the merchant of anything left half done that only they can undo, with the place to do it: store-wide test mode or the Bogus gateway still on (Settings > Payments; live card orders are blocked until it is off), auto-fulfillment apps paused, a test order not yet archived (Orders). To pause ads, follow the "Stop everything" steps in `paid-ads-builder`. Log it.

## References

- [references/setup-guides.md](references/setup-guides.md): consent, Meta pixel and Conversions API, GA4, TikTok, removing duplicates and old code.
- [references/utm-conventions.md](references/utm-conventions.md): naming rules, source and medium table, campaign pattern, link table.
- [references/verification.md](references/verification.md): test-order checklist, Pixel Helper, platform checks, Admin API and ShopifyQL queries, public-HTML signs.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.
- [assets/tracking-plan-template.md](assets/tracking-plan-template.md): the tracking plan.

Sources checked 2026-12. Platform rules change often; anything marked "verify before relying on this" was not confirmed on the platform's own page.
