# Setup guides: consent, Meta, Google, TikTok

Step-by-step guides for the merchant. The agent never clicks the admin (G5): it reads, explains and checks; the merchant installs, connects and switches settings, each after a yes. Admin paths change; if a menu name differs, the merchant follows the nearest match and tells you, so you can note it in the plan.

All sources checked 2026-12 unless marked otherwise.

## How Shopify runs pixels (read this first)

- Pixels are managed in **Settings > Customer events**. There are two kinds: **app pixels** (added by an app such as the Facebook & Instagram channel) and **custom pixels** (code someone pasted in). App pixels run in a strict sandbox; custom pixels run in a less strict one.
- Pixels load on the storefront, checkout, thank you page and order status page. On customer account pages they load only after a custom subdomain is connected for customer accounts, and then only send `page_viewed`.
- In regions where consent is required (usually the EEA and the UK), pixels run only after the visitor consents. By default a new pixel needs Marketing and Analytics permission. Pixels marked as selling data do not run for visitors who opted out.
- The data access setting for app pixels is **Optimized** (the default) or **Always on**. Leave the default unless the merchant has a reason and has read Shopify's explanation.
- Some apps also run **server pixels**. Identity features that add customer details to events need Shopify Network Intelligence.
- Ad blockers and browser privacy features (such as Safari's tracking protection) reduce what third-party pixels see. They do not reduce Shopify's own order records.
- App pixels cannot be removed from Customer events. Uninstalling the app removes them.

Sources: https://help.shopify.com/en/manual/promoting-marketing/pixels ; https://help.shopify.com/en/manual/promoting-marketing/pixels/overview ; https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels ; https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels

## Consent and the cookie banner

Do this before connecting pixels if the store sells into the EEA, the UK, or another region the merchant's advisor says needs consent.

1. **Privacy policy first.** Settings > Policies (or the Customer privacy page) must have a privacy policy before the banner can be used. Policy text: `policies-and-compliance`.
2. **Open Settings > Customer privacy.** It holds the privacy policy link, the **cookie banner** and the **data sharing opt-out page**.
3. **Automated settings.** On by default for new stores. With automated settings, Shopify configures the banner for visitors in the UK and EEA when the store has active markets there. The merchant can turn automated settings off to set regions by hand.
4. **Opt-out page and GPC.** Where the data sharing opt-out page is used, a browser's Global Privacy Control signal is treated as an opt-out.
5. **Third-party banner (CMP).** If the merchant uses another banner app, it must cover the same regions as Shopify's settings and pass consent through Shopify's **Customer Privacy API**. If it does not, pixels can stay "awaiting consent" or run without the right consent. Ask the banner app's support to confirm the integration; do not guess.
6. **Google Consent Mode v2.** For visitors in the EEA, Google uses data for personalised ads only with Consent Mode v2 and valid consent. The Google & YouTube app is the simpler route. A custom pixel that sends to Google needs Consent Mode code added by hand.
7. **What to expect.** With the banner on, Shopify records fewer sessions in those regions and the conversion rate there can look different. That is a measurement change, not lost sales. Compare like with like.

Not legal advice. The merchant decides which regions need consent, ideally with a qualified advisor.

Sources: https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings ; https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings ; https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/understanding-customer-privacy-settings

## Meta pixel and Conversions API (Facebook & Instagram channel)

**App:** Facebook & Instagram, developer Meta. Listing: "Free to install. Additional charges may apply." https://apps.shopify.com/facebook (checked 2026-12). Ads are paid separately in Meta.

**What changed on 2026-11-11.** The Standard, Enhanced and Maximum data-sharing levels were removed. Connecting a pixel in the channel now turns on browser events plus Conversions API (server events). Stores that had saved **Standard or "off" before 2026-11-11 do not send Conversions API events**, and reconnecting the dataset does not reset that.

**Steps (merchant):**

1. If the channel is not installed: install Facebook & Instagram from the App Store (yes first) and follow the setup to connect the Meta business account, Facebook Page and ad account.
2. Go to **Sales channels > Facebook & Instagram > Settings > Share data settings** and connect a pixel (Meta now calls it a dataset).
3. If Standard or "off" was saved before 2026-11-11: remove the Facebook & Instagram channel, reinstall it, complete setup and connect the dataset again. **Warn first:** reinstalling can affect the Facebook Shop, Instagram Shopping and the product catalog sync. This is an uninstall plus an install, so it needs a yes, and it is best done when no Meta campaign is in a critical week.
4. **Remove duplicates.** Old Meta pixel code pasted into `theme.liquid` must come out (theme edit rules: pending or unpublished copy, before and after screenshots, yes). Meta pixels that were set up on the old Preferences page were converted into custom pixels in Customer events; disconnect or delete them once the channel pixel works.
5. **Verify.** Meta Events Manager > your dataset > Overview. Open an event's details and confirm events are received from the server (Conversions API) as well as the browser. Then run the test order in [verification.md](verification.md#test-order-checklist).

Events the channel sends automatically: PageView, ViewContent, Search, AddToCart, InitiateCheckout, AddPaymentInfo, Purchase.

Meta's own "Test events" tool could not be read when this file was written (Meta's pages refused automated reading): verify before relying on it.

Sources: https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing ; https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-pixel ; https://help.shopify.com/en/manual/promoting-marketing/pixels/pixel-migration

## Google Analytics 4 and Google Ads conversions (Google & YouTube channel)

**App:** Google & YouTube, developer Google LLC. Listing: "Free to install. Additional charges may apply." https://apps.shopify.com/google (checked 2026-12). Merchant Center is not needed for GA4 alone; it is needed for free listings and Shopping ads (see `google-shopping-feed`).

**Steps (merchant):**

1. Install the Google & YouTube channel (yes first) and connect the Google account.
2. **GA4 (`G-` tag):** in the app, Overview > "Just want to set up Google Analytics 4" > Get started, then connect the GA4 property. Google calls connecting the property the recommended way. The other way is Settings > Google tags > Manage in the app.
3. **Google Ads (`AW-` tag), only if running Google Ads:** connect the Google Ads account in the app. Purchase, add to cart and checkout started become the suggested default conversion actions.
4. **One tag only.** Remove legacy `gtag.js` or Google Tag Manager code from the theme, and any custom pixel in Customer events that sends to the same GA4 property or Ads account. Two tags count the same visit or purchase twice.
5. **Verify.** Use Google Tag Assistant on the storefront to see one GA4 tag firing. Then GA4 > Reports > Realtime shows users active in the last 30 minutes; with debug mode on (Tag Assistant turns it on), Admin > Data display > DebugView shows events one by one.

Besides the standard events, the app also sends `view_item_list`, `remove_from_cart`, `view_cart` and `add_shipping_info`.

Sources: https://help.shopify.com/en/manual/reports-and-analytics/google-analytics/migrating-to-google-analytics-4 ; https://support.google.com/google-ads/answer/12183125 ; https://support.google.com/analytics/answer/9271392 ; https://support.google.com/analytics/answer/7201382

## TikTok pixel (TikTok app)

**App:** TikTok, developer TikTok Inc., listed as "1-click TikTok Pixel integration". Listing: "Free to install. Additional charges may apply." https://apps.shopify.com/tiktok (checked 2026-12).

**Steps (merchant), verify before relying on this:** TikTok's own help pages could not be read when this file was written, and Shopify's TikTok help covers TikTok Shop rather than the pixel. The outline is:

1. Install the TikTok app (yes first).
2. Connect TikTok For Business and the Business Center account inside the app.
3. Set up or connect the pixel inside the app.
4. Verify in TikTok Events Manager, then with the test order.

Follow the app's own screens if they differ, and note the real steps in the plan.

Source: https://apps.shopify.com/tiktok ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/tiktok (TikTok Shop, not the pixel)

## Finding and removing old tracking code

Old setups often left pixel code in the theme, which double counts once an app pixel runs. Read first, change nothing:

- **Surface C:** `shopify theme pull` into a scratch folder, then search: `grep -rnE "fbq\(|connect\.facebook\.net|gtag\(|googletagmanager\.com|ttq\.|analytics\.tiktok\.com" layout snippets sections`.
- **Surface A:** the same `grep` through `theme_bash` (read only; do not commit anything).
- **Surface B:** the connector's theme read, if it has one; otherwise ask the merchant or a developer.
- **Surface D:** see the public HTML signs in [verification.md](verification.md#public-html-signs-surface-d).

For each hit, show the file and lines and say which platform it belongs to. Removing it is a theme edit: keep it pending or on an unpublished copy, take before and after screenshots, and wait for a yes. Never remove code the merchant cannot identify without asking who added it.

## Other platforms

Pinterest, Snapchat and other ad platforms with a Shopify app: install the platform's own app (yes first), connect the account, confirm the app pixel appears in Customer events, verify in the platform's events tool and with the test order. Prefer the app over a hand-made custom pixel.
