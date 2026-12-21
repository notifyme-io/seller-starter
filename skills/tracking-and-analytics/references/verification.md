# Verification: test order, platform checks and queries

How to prove tracking works, and the read-only queries the agent can run. Every admin step is the merchant's (G5). All sources checked 2026-12 unless marked otherwise.

## Test-order checklist

Copy this into the chat or the plan and tick it off with the merchant.

**Before**

- [ ] Steps 2 (consent) and 3 (channel apps) done for every channel in scope.
- [ ] Payment method for the test chosen (merchant, Settings > Payments):
  - **Shopify Payments:** test a single checkout from the checkout preview bar. Live sales keep running. Single-checkout test mode does not cover store credit, gift cards or Shop Cash, and express wallets such as Apple Pay, Google Pay and Shop Pay may have limited support. A common test card is Visa `4242424242424242`.
  - **Store-wide test mode:** blocks real card orders while on. Shopify says not to use it on a store that is in production.
  - **Bogus test gateway** (other card providers): search "Bogus" in Settings > Payments. Other card providers must be deactivated first, so only on a store with no live sales. Card number `1` approves, `2` declines, `3` simulates a gateway failure. The order must be above the equivalent of US$1.
  - **Manual payment methods only** (bank transfer, cash on delivery): these cannot be tested. The fallback is a real small order the merchant cancels and refunds afterwards; payment fees may not be returned.
- [ ] Auto-fulfillment apps paused for the test.
- [ ] Customer email for the test ends in `@example.com`.

**During**

1. Merchant opens **Settings > Customer events**, picks one pixel, clicks **Test**. The **Shopify Pixel Helper** opens with the storefront. It checks one pixel at a time; repeat the order or the steps for each pixel if needed.
2. If it shows "Pixel is awaiting consent", accept the cookie banner or click "Give consent to continue test".
3. Open a tagged link: `https://<your-domain>/products/<handle>?utm_source=test&utm_medium=test&utm_campaign=tracking-check`.
4. View the product, add to cart, start checkout, fill in the test details, pay, reach the thank you page.

**Read the Pixel Helper**

| Shopify event | Usually shown in the platform as | Expected |
|---|---|---|
| `page_viewed` | PageView / page_view | Green dot |
| `product_viewed` | ViewContent / view_item | Green dot |
| `product_added_to_cart` | AddToCart / add_to_cart | Green dot |
| `checkout_started` | InitiateCheckout / begin_checkout | Green dot |
| `payment_info_submitted` | AddPaymentInfo / add_payment_info | Green dot when the pixel uses it |
| `checkout_completed` | Purchase / purchase | Green dot on the thank you page |

A green dot means the event was sent; a red dot means an error (open it for the message). The platform-side names in the middle column are a guide; each app maps events its own way.

**After**

- [ ] **Meta:** Events Manager > dataset > Overview. Events show from the browser and, for Conversions API, from the server (open an event's details).
- [ ] **GA4:** Reports > Realtime, or Admin > Data display > DebugView with Tag Assistant connected.
- [ ] **TikTok:** TikTok Events Manager (steps not verified, see setup guides).
- [ ] **Shopify:** the order is marked as a test. Its customer journey shows `tracking-check` once ready (up to 24 hours).
- [ ] If a platform does not show the test purchase: the Pixel Helper result still proves Shopify sent `checkout_completed`. Mark that platform "unknown" and re-check after the first real order. Whether test-gateway orders reach each ad platform as a purchase was not confirmed when this file was written.
- [ ] **Clean up (merchant):** archive the test order (Orders > open it > More actions > Archive), turn test mode off, reactivate any provider that was switched off, turn auto-fulfillment back on.

Facts: test orders do not show in sales reports or payouts but can still count in conversion rate. The Pixel Helper does not work on headless stores or stores in private mode.

Sources: https://help.shopify.com/en/manual/checkout-settings/test-orders ; https://help.shopify.com/en/manual/checkout-settings/test-orders/payments-test-mode ; https://help.shopify.com/en/manual/checkout-settings/test-orders/processing-test-order ; https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/testing ; https://support.google.com/analytics/answer/9271392 ; https://support.google.com/analytics/answer/7201382

## Admin API reads (surfaces A, B, C)

Read-only. If a query is rejected, check field names with `graphql_schema` (A) or the connector, and treat a refused scope as "unknown". On surface C run them with `shopify store execute` (no `--allow-mutations`).

**Installed sales channels** (channel apps appear by name):

```graphql
query Channels {
  publications(first: 20) { nodes { name } }
}
```

**Where recent orders came from:**

```graphql
query OrderSources {
  orders(first: 25, reverse: true, sortKey: CREATED_AT) {
    nodes {
      name
      createdAt
      test
      customerJourneySummary {
        ready
        daysToConversion
        customerOrderIndex
        firstVisit { source sourceType referralCode utmParameters { source medium campaign content } }
        lastVisit { source sourceType referralCode utmParameters { source medium campaign content } }
      }
    }
  }
}
```

Skip orders with `test: true`. Report counts only (for example "14 of 25 orders show a last visit source; 6 show UTM values"), never customer details. `ready: false` means Shopify has not finished building the journey yet. Many orders with no source usually mean untagged links, visits blocked by consent, or orders created outside the online store.

**Pixels:** there is no Admin API read for all installed pixels. The `webPixel` query returns only the calling app's own pixel, so the merchant reads Settings > Customer events.

Sources: https://shopify.dev/docs/api/admin-graphql/latest/objects/CustomerJourneySummary ; https://shopify.dev/docs/api/admin-graphql/latest/objects/CustomerVisit ; https://shopify.dev/docs/api/admin-graphql/latest/queries/webPixel

## ShopifyQL reports

`shopifyqlQuery` needs the `read_reports` scope and Level 2 protected customer data access. On the preview MCP (A) the reports scope was refused on 2026-12-20. If it is refused elsewhere, give the merchant the Sidekick prompt instead (Surface E).

```graphql
query Report($q: String!) {
  shopifyqlQuery(query: $q) {
    tableData { columns { name dataType displayName } rows }
    parseErrors
  }
}
```

Pass one of these as `q`. If `parseErrors` is not empty, fix the field named in the error, or fall back to Sidekick.

**Funnel this month against the period before** (Shopify's documented example, shortened):

```
FROM sessions
SHOW sessions, online_store_visitors, sessions_with_cart_additions,
  sessions_that_reached_checkout, sessions_that_completed_checkout, conversion_rate
WHERE human_or_bot_session = 'human'
TIMESERIES day
DURING this_month
COMPARE TO previous_period
```

**Sessions by UTM** (did tagged links arrive?):

```
FROM sessions
SHOW sessions, sessions_that_completed_checkout, conversion_rate
WHERE human_or_bot_session = 'human'
GROUP BY utm_source, utm_medium, utm_campaign
DURING last_month
ORDER BY sessions DESC
LIMIT 50
```

**Sales by referring channel, last click** (Shopify's documented example):

```
FROM sales
SHOW total_sales
GROUP BY referring_channel WITH LAST_CLICK_ATTRIBUTION
DURING last_month
ORDER BY total_sales__last_click DESC
```

**Landing pages and devices:**

```
FROM sessions
SHOW sessions, conversion_rate
WHERE human_or_bot_session = 'human'
GROUP BY landing_page_path
DURING last_month
ORDER BY sessions DESC
LIMIT 20
```

Swap `landing_page_path` for `session_device_type` or `referrer_source` for the other views. The sessions schema also lists `utm_content`, `utm_term`, `referring_channel` and `marketing_channel`.

Notes: session metrics changed with a measurement update on 2026-09-21 to 23, so do not compare across those dates without saying so. Attribution can take up to 24 hours.

Sources: https://shopify.dev/docs/api/admin-graphql/latest/queries/shopifyqlQuery ; https://shopify.dev/docs/api/shopifyql/latest ; https://shopify.dev/docs/api/shopifyql/latest/schemas/sessions_and_behavior/sessions ; https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/acquisition-reports

## Public HTML signs (surface D)

**Observation, not documented by Shopify, unverified.** Use it only as a hint, then confirm in Settings > Customer events.

Fetch the merchant's own home page HTML (only their store) and look for:

- `webPixelsConfigList: [...]`. Each entry has `"type":"APP"` (an app pixel) or `"type":"CUSTOM"` (a custom pixel), plus `runtimeContext`, `privacyPurposes` and a `configuration` string. Count APP and CUSTOM entries.
- Configuration keys hint at the platform: `pixel_id` (often Meta), `pixelCode` (often TikTok), IDs starting `G-` (GA4) or `AW-` (Google Ads). The same `G-` or `AW-` ID in both an APP and a CUSTOM entry hints at a duplicate.
- Each APP entry has an `apiClientId` number. No public documentation maps these numbers to apps, so do not guess which app it is.
- Script tags outside that list that load `connect.facebook.net`, `googletagmanager.com` or `analytics.tiktok.com` hint at code pasted into the theme or added by an app embed.

Never publish or share pixel IDs from another store, and only fetch the merchant's own storefront (surfaces file, D).
