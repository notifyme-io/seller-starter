# Speed report template

Copy everything below the line into `seller-starter/speed-report.md` and fill it from `speed-before.json` and `speed-after.json` ([measure.md](measure.md) M5). Rules:

- Every number comes from a measurement in those files, with its tool and date. Leave a cell as "not measured" rather than estimating.
- Write "within noise" next to any change smaller than the larger run-to-run spread (measure.md M3).
- Field data taken sooner than its window allows is "will not move yet" (Shopify reports: up to 36 hours delay; CrUX: 28 days).
- No `*.myshopify.com` domain and no preview links. Page paths only.
- No promised scores, load times or sales effects.

---

# Store speed report: [store name]

Before: [date] | After: [date or "not yet"] | Surface: [A to E] | Theme tested: [name, live or unpublished copy]

## In short

- Real visitors (field data, [source], [range]): [for example "mobile LCP poor, INP good, CLS good; desktop all good"]
- Lab tests ([tool], 3 runs per page): [one line per page, median before and after, "within noise" where it applies]
- Changed: [number] fixes applied, [number] waiting for you
- Next step for you: [one action]

## Real visitors (field data)

| Device | Metric | Before (P75) | Rating | After (P75) | Rating |
|---|---|---|---|---|---|
| Mobile | LCP | | | will not move yet | |
| Mobile | INP | | | | |
| Mobile | CLS | | | | |
| Desktop | LCP | | | | |
| Desktop | INP | | | | |
| Desktop | CLS | | | | |

Ratings: good, moderate or poor, using Shopify's bands (LCP 2500 / 4000 ms, INP 200 / 500 ms, CLS 0.1 / 0.25). Worst page types: [list].

Re-read on: [date agreed with the merchant].

## Lab tests

| Page | Strategy | Before runs | Before median (spread) | After runs | After median (spread) | Change |
|---|---|---|---|---|---|---|
| Home `/` | Mobile | | | | | |
| Home `/` | Desktop | | | | | |
| Product `[path]` | Mobile | | | | | |
| Product `[path]` | Desktop | | | | | |
| Collection `[path]` | Mobile | | | | | |
| Collection `[path]` | Desktop | | | | | |

Lab LCP medians (ms), same layout: [table or "see JSON"]. Lab scores come from a test machine, vary between runs, and are not what shoppers feel.

## What we found

| Id | Finding | Page | Metric | Evidence | State before | State after |
|---|---|---|---|---|---|---|

## Fixes

| Rank | Fix | Route | Status | How to undo |
|---|---|---|---|---|
| 1 | | agent after yes / merchant / Sidekick / developer | done / waiting / declined | |

## Still needs you

- [Admin path or Sidekick prompt, one per line, grouped by admin page]

## Advice we skipped on purpose

- [Generic tool advice that Shopify already handles, with one line on why]

## Method

- Pages: [paths]. Strategies: mobile and desktop. Runs: 3 per page and strategy, median and spread kept.
- Tools: [PSI API with Lighthouse version / pagespeed.web.dev / merchant screenshots]; field source: [Shopify web performance reports / CrUX via PSI / none].
- Theme files changed: [paths], logged in `seller-starter/action-log.md`.
- Sources: Shopify Help web performance pages and shopify.dev theme performance guide, checked 2026-12.
