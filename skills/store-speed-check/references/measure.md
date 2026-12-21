# Measure: field data, lab data, noise and snapshots

How to take the before and after measurements so they can be compared honestly. Shopify's own rule for theme performance: **use field data to find problems, lab data to debug them, and field data to confirm the fix** (https://shopify.dev/docs/storefronts/themes/best-practices/performance/testing-for-performance, checked 2026-12).

Words used here:
- **Field data:** speed measured on real visitors' devices. Slow to change, but it is what shoppers feel.
- **Lab data:** one test machine loading a page under fixed conditions (PageSpeed Insights, Lighthouse). Fast to repeat, good for finding causes, but it is not what shoppers feel.
- **LCP** (Largest Contentful Paint): how long until the biggest thing on screen, usually the main image, shows. **INP** (Interaction to Next Paint): how long the page takes to react to a tap or click. **CLS** (Cumulative Layout Shift): how much the page jumps around while loading. **TBT** (Total Blocking Time): a lab stand-in for INP, because a test machine does not tap.
- **P75** (75th percentile): the value that 3 out of 4 visits are at or better than. Core Web Vitals are judged at P75, per device (https://web.dev/articles/vitals, checked 2026-12).

## M1. Shopify's web performance reports (field, every surface)

Source: https://help.shopify.com/en/manual/online-store/web-performance/web-performance-dashboard (checked 2026-12).

What it is: real-visitor LCP, INP and CLS at P75, split by desktop and mobile, from visits in Chromium-based browsers and Firefox.

Where: a summary sits on the admin **Online Store** page (the Themes page), with a date picker (Today, Last 7 days, Last 30 days). Clicking an LCP or INP figure opens the Over Time report. All web performance reports are under **Analytics > Reports**: search for "contentful", "next" or "cumulative" to find them. Report types: **Over Time**, **Page URL** and **Page Type**. The Over Time charts mark events such as app installs, theme updates and new code, which helps tie a change in speed to its cause.

Limits to tell the merchant:
- Data can be delayed up to 36 hours, and only the last 90 days are kept.
- The staff account needs the Reports permission. A store in private mode, or a new or low-traffic store, may show no data. That is "no field data", not "fast".
- On surface A, the preview MCP has no reports scope, and a new store has no visitors anyway: mark field data `na`.

What to ask the merchant (they read it, you never drive the admin, G5):

```
In your Shopify admin, open Online Store. Near the top there is a web performance summary. Set the date to "Last 30 days" and tell me LCP, INP and CLS for mobile and for desktop (a screenshot is fine). Then open Analytics > Reports, search "contentful", open the LCP report by page type and tell me which page types are in "moderate" or "poor".
```

Record the date range and the date you read it. Use the same range length in the after snapshot.

## M2. PageSpeed Insights (lab, plus CrUX field data when the store is public)

Source: https://developers.google.com/speed/docs/insights/v5/get-started (checked 2026-12).

Pages: the same 3 every time, by path: home `/`, the top product (ask the merchant or use their best seller), and the main collection. Shopify benchmarks these 3 page types and weights them product 40%, collection 43%, home 17% (testing-for-performance page above). Use the weighting only if you show a combined number, and label it.

Runs: 3 per page and strategy (mobile and desktop), so 18 runs per snapshot. Keep every run, the median and the spread. Shopify notes that a single Lighthouse run can vary by 5 to 10 points (testing-for-performance page above).

### The call

```
GET https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<url-encoded page>&strategy=mobile&category=performance
```

Then `strategy=desktop`. An API key is optional for occasional use. **Never ask the merchant for one** (G5) and never use one they paste.

Fields to keep from each response:

```
jq '{
  score: ((.lighthouseResult.categories.performance.score // 0) * 100 | round),
  lcp_ms: .lighthouseResult.audits["largest-contentful-paint"].numericValue,
  tbt_ms: .lighthouseResult.audits["total-blocking-time"].numericValue,
  cls: .lighthouseResult.audits["cumulative-layout-shift"].numericValue,
  lighthouse_version: .lighthouseResult.lighthouseVersion,
  crux_page: .loadingExperience,
  crux_site: .originLoadingExperience
}' psi-home-mobile-1.json
```

To find causes, list the audits whose names point at blocking code, third parties and the LCP element. Audit names change between Lighthouse versions, so match loosely:

```
jq '.lighthouseResult.audits | to_entries[]
  | select(.key | test("render-blocking|third-part|unused-javascript|lcp|largest-contentful|layout-shift|font"))
  | {id: .key, title: .value.title, shown: .value.displayValue}' psi-home-mobile-1.json
```

### CrUX field data inside the PSI response

- `loadingExperience` is field data for that exact page; `originLoadingExperience` is for the whole site. Either can be missing when there is not enough traffic. Missing means "not enough data", never "fast".
- Metric keys include `LARGEST_CONTENTFUL_PAINT_MS`, `INTERACTION_TO_NEXT_PAINT` and `CUMULATIVE_LAYOUT_SHIFT_SCORE`, each with `percentile` (P75) and `category`. In PSI responses the CLS percentile has been an integer equal to CLS x 100 (5 means 0.05): verify against its `category` before you write it down.
- CrUX covers the last 28 days, rolling (https://developer.chrome.com/docs/crux/api, checked 2026-12). Label it "28-day field data, will not move yet" in any after snapshot taken sooner than 28 days after the fix.
- The standalone CrUX API needs a Google Cloud API key, so this skill does not use it (G5). The CrUX data inside PSI is enough.

### When the free quota is used up

On 2026-12-21 a keyless PSI call returned HTTP 429 "Quota exceeded ... Queries per day": the keyless quota is shared, so expect this. In order:

1. Wait and retry later (the quota is per day). Do not loop.
2. If you have a browser tool, open https://pagespeed.web.dev/, enter the page, and read the mobile and desktop results. Run each page 3 times. This is a public Google page, not the Shopify admin, so G5 does not block it.
3. Ask the merchant to do the same on https://pagespeed.web.dev/ and send screenshots of the score and the metric list for each run, or the numbers.

Whichever tool you use for the before snapshot, use the same one for the after snapshot. Record it as `tool`.

## M3. Ratings, comparisons and noise

Ratings used by Shopify's reports, matching web.dev (both checked 2026-12):

| Metric | Good | Moderate (needs improvement) | Poor |
|---|---|---|---|
| LCP | 2500 ms or less | over 2500 and up to 4000 ms | over 4000 ms |
| INP | 200 ms or less | over 200 and up to 500 ms | over 500 ms |
| CLS | 0.1 or less | over 0.1 and under 0.25 | 0.25 or more |

The PSI performance score (0 to 100) is a lab score. For context only: Shopify requires themes in its Theme Store to average at least 60 across home, product and collection pages on desktop and mobile (https://shopify.dev/docs/storefronts/themes/best-practices/performance, checked 2026-12). That is a bar for themes, not a rule or a target for stores. The `store-audit` skill grades its SP1 check from it.

Rules:
- `median` is the middle of the 3 runs; `spread` is the highest run minus the lowest. Do this per page and strategy, for the score and for lab LCP.
- A change in median smaller than the larger of the two spreads (before and after) is **within noise**. Say so; do not call it an improvement or a regression.
- Never compare a lab number with a field number, or PSI field data with Shopify's report. They measure different visitors (Shopify's includes Firefox). Pick one field source and keep it.
- If PSI on pagespeed.web.dev and Lighthouse in Chrome DevTools differ by 20 points or more on the same page, look for fake-speed code (causes-and-fixes.md FAKE1). Shopify names this gap as a warning sign (https://shopify.dev/docs/storefronts/themes/best-practices/performance/fake-performance-apps, checked 2026-12).
- Third-party uptime or speed monitors can show the store as slow during traffic peaks because Shopify gives real shoppers priority (https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance, checked 2026-12). Do not use them as the before or after number.

## M4. Testing a theme that is not live yet

Shopify benchmarks themes through a **preview link** of the theme, which Lighthouse can load without the store password, with `?pb=0` added to hide the preview bar (testing-for-performance page above).

- B: the merchant gets a preview link from Online Store > Themes > the theme's menu > Preview, then the share option. C: `shopify theme share` or `shopify theme push --unpublished`, then `shopify theme open` prints the preview link.
- A: try the preview link from `store_info` once. If PageSpeed shows a password page, mark lab speed `na` for the store and work from theme code only.
- Preview pages are not streamed the way the live store is, so compare **preview against preview**: the live theme's preview and the fixed copy's preview, same pages, same run count. Do not compare a preview of the copy with the live store URL.
- Never write a preview link into a file or the report. Refer to it as "preview of [theme name]".

## M5. Snapshot JSON (same shape before and after)

Save as `seller-starter/speed-before.json` and `seller-starter/speed-after.json`.

```json
{
  "schema_version": 1,
  "run": "before",
  "store_label": "Store name",
  "surface": "B",
  "taken_at": "2026-12-21T10:05:00Z",
  "theme": { "name": "Theme name", "version": "if known", "tested_as": "live store | preview of live theme | preview of unpublished copy" },
  "pages": { "home": "/", "product": "/products/<handle>", "collection": "/collections/<handle>" },
  "field": {
    "source": "shopify_reports | crux_via_psi | none",
    "shopify_reports": {
      "available": true, "range": "Last 30 days", "read_on": "2026-12-21",
      "mobile": { "lcp_p75_ms": null, "inp_p75_ms": null, "cls_p75": null },
      "desktop": { "lcp_p75_ms": null, "inp_p75_ms": null, "cls_p75": null },
      "worst_page_types": []
    },
    "crux_via_psi": { "available": false, "page": {}, "site": {}, "note": "28-day rolling window" }
  },
  "lab": [
    {
      "page": "home", "strategy": "mobile", "tool": "psi_api | pagespeed.web.dev | merchant_screenshots",
      "lighthouse_version": "from the response",
      "runs": [ { "score": null, "lcp_ms": null, "tbt_ms": null, "cls": null } ],
      "median_score": null, "spread_score": null, "median_lcp_ms": null, "spread_lcp_ms": null
    }
  ],
  "findings": [
    {
      "id": "APP2", "state": "bad", "page": "all", "metric": "LCP, TBT",
      "detail": "2 snippets from an uninstalled reviews app still render in layout/theme.liquid",
      "evidence": "theme grep, line numbers"
    }
  ]
}
```

Rules:
- Use `null` for values you could not read, never 0, and say why in `detail` or `note`.
- Store paths, not full URLs. Never a `*.myshopify.com` domain, never a preview link (G10 and SKILL.md guardrails).
- `findings` use the ids in [causes-and-fixes.md](causes-and-fixes.md), with the same ids before and after so they line up.
- No customer data of any kind.
