---
name: store-speed-check
description: "Find out why a Shopify store is slow, fix the causes the merchant approves, and prove it with honest before/after numbers. Use when a merchant says \"my store is slow\", \"speed up my store\", \"my PageSpeed score is low\", \"fix my Core Web Vitals\", \"LCP, INP or CLS is poor\", \"do I have too many apps\", \"is this speed app worth it\", \"why did my site get slower\" or \"site speed\". Reads Shopify's own web performance reports (real-visitor LCP, INP and CLS), then PageSpeed Insights lab runs and Chrome UX Report field data when the store is public. Inventories app scripts and leftover app code, app embeds, image sizes and lazy loading, fonts, pixels and tag managers, section count and fake-speed tricks. Ranks fixes by the metric they help, evidence and effort, applies approved theme edits as pending edits or on an unpublished copy, and gives Sidekick prompts and admin paths for the rest. Re-measures the same way and calls any change smaller than the run-to-run spread noise. Never promises a score or a sales lift."
license: MIT
---

# Store Speed Check

Answers "why is my store slow, and what do I fix first?" with measurements, not guesses. It reads real-visitor speed first, uses lab tests only to find causes, ranks a short fix list, fixes what is safe after a yes, then measures again the same way and reports the difference honestly, including when the difference is noise.

Shopify already gives a lot of this away: the **web performance reports** (real visitors, by device, page and page type, with app installs and theme changes marked on the chart), a fast CDN, image compression and WebP, caching and minification on every store, and Sidekick, which can turn app embeds on or off. Point to them when they do the job; this skill adds the cause hunt, the order of work and the proof.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Reading is free; writing needs a yes.** Say what you are about to read. Show every theme change as file, old code, new code and reason before writing (G1).
- **Theme changes stay pending or go to an unpublished copy,** with desktop and mobile screenshots before and after. Committing on a preview store, or publishing any theme, needs its own yes (G1, G2).
- **Apps:** uninstalling or installing an app needs a yes and is done by the merchant in the admin (gate table). Never recommend a "speed app" that promises a score.
- **No credentials.** Never ask for a PageSpeed or Google Cloud API key, an app login or a store password (G5). If a free route is rate limited, wait or let the merchant run the test.
- **Log** every proposed and executed change in `seller-starter/action-log.md` (G4). If a write fails after sending, do not resend: read the file back and report.
- **No made-up numbers.** Never promise a score, a load time or a sales lift. Every number in a report comes from a measurement you or the merchant took, with the tool and date. A change smaller than the run-to-run spread is "within noise" (G11).
- Never show a preview store's `*.myshopify.com` domain to the merchant or put it in a file. Do not write preview links into files either: they work like a key to an unpublished theme.

## Step 0: Detect the surface

Use [references/surfaces.md](references/surfaces.md), then tell the merchant in one sentence what you can and cannot do.

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read and grep the theme with `theme_bash`; screenshots with `theme_screenshot`; theme fixes as pending edits, committed after screenshots and a yes (a commit is live at once). Reports and pixels scopes are refused and a new store has no visitors, so there is no field data. PageSpeed only if a preview link from `store_info` opens without a password page; otherwise mark lab speed `na` and work from the theme code. |
| B. Existing store, hosted connector | Read and edit any theme (edits stay pending until committed), screenshots. The merchant reads the web performance reports. PageSpeed and public HTML if you have web access. |
| C. Existing store, Shopify AI Toolkit | `shopify theme pull`, then `shopify theme check` and greps on the local copy; fixes pushed to an unpublished theme for testing. The merchant reads the web performance reports. PageSpeed if you have web access. |
| D. No Shopify tools | Public page HTML, PageSpeed Insights (with CrUX field data inside it) or pagespeed.web.dev. Every fix becomes a Sidekick prompt, an admin path or a brief for a developer. A password-protected store cannot be tested this way: ask for screenshots or to connect. |
| E. Sidekick | Ready-to-paste prompts, for example to turn app embeds off or change a theme setting. Reports stay in the admin for the merchant to read. |

Load `seller-starter/profile.md` if it exists. If missing, ask at most 2 questions: which pages matter most (the best-selling product and main collection), and whether any app or code was added around the time the store got slower.

On A, load Shopify's `editing-themes` skill with `use_skill` before any theme read or edit. If Shopify's skills say something different from this file, follow Shopify.

## Step 1: Before snapshot (measure first)

Follow [references/measure.md](references/measure.md). The rule is Shopify's own: **use field data to find problems, lab data to debug them, and field data to confirm the fix.**

1. **Field data (real visitors).** Ask the merchant to open the web performance reports and read out, for mobile and desktop, LCP, INP and CLS at the 75th percentile for the last 30 days, plus the worst page types. Exact path and what to ask: measure.md M1. If the store is public, also read the CrUX field data that PageSpeed Insights returns (page level and whole-site level). Pick one field source as "the" field number and keep it for the after snapshot.
2. **Lab data (a test machine).** PageSpeed Insights, mobile and desktop, 3 runs each, on the same 3 pages: home, the top product and the main collection. Keep every run, the median and the spread. measure.md M2 has the call, the fields to keep, and what to do when the free quota is used up (it often is).
3. **Theme facts.** Which theme and version, when it was last updated, and which theme the store has live.
4. Save it all as `seller-starter/speed-before.json` in the format in measure.md M5.

Grade each metric with Shopify's own bands (same as Google's): LCP good at 2500 ms or less, poor over 4000 ms; INP good at 200 ms or less, poor over 500 ms; CLS good at 0.1 or less, poor at 0.25 or more. Never compare a lab number with a field number, and never call a store "fast" or "slow" from a single run.

If field data is good on every metric, say so plainly. Shopify's advice is not to worry about single days or pages in moderate or poor while the overall metric is good. A low lab score alone is not an emergency.

## Step 2: Find the causes (inventory)

Run the detections in [references/causes-and-fixes.md](references/causes-and-fixes.md) in its order. Mark each `ok`, `warn`, `bad`, `na` (say why) or `unknown` (say what blocked it). Count, do not dump.

- **Apps and scripts:** scripts that block rendering, app embeds that are on, leftover code from apps that were uninstalled (uninstalling does not remove it), duplicate analytics or tag managers, app scripts on every page that only one page needs, A/B test anti-flicker code with no test running.
- **Images:** the main (LCP) image lazy-loaded or hidden behind an animation, a hero set as a CSS background, images far larger than they are shown, missing width and height.
- **Fonts:** Google Fonts loaded from Google instead of Shopify's CDN, no `font-display: swap`, many families and weights.
- **Pixels and tag managers:** custom pixels and tag manager containers in Settings > Customer events, and tags also hard-coded in the theme.
- **Sections and pages:** home page section count, heavy animations, large collections without pagination, nested Liquid loops.
- **Fake speed tricks:** code that detects test tools or puts a fake image in front of the page to game the score. Treat these as the first fix: the score they produce is not real.

Tie each finding to the metric it hurts and the page where the lab run shows it (for example "render-blocking script from a review app, home and product, mobile LCP").

## Step 3: Tell the merchant, then plan (dry run, nothing changes yet)

Lead with what matters, in plain words:

1. **How the store is doing for real visitors** (field data, by device). If there is no field data, say why (new store, low traffic, private mode).
2. **Top 3 fixes**, each with: what it is, which metric and page it should help, who does it, and how hard it is. No predicted points or seconds.
3. **What not to do:** advice that does not apply on Shopify (server, CDN, caching, compression, "convert to WebP"), and paid "speed boosters" that game the score.

Then build one ranked fix table with the rubric in causes-and-fixes.md R1: finding id, page, metric, evidence, change (file, old, new, or setting), route, effort, how to undo.

| Route | Examples | How |
|---|---|---|
| Agent applies after a yes | Remove leftover app code, defer a script, stop lazy-loading the LCP image, add `fetchpriority`, swap a Google Fonts link for a Shopify font, add width and height, load an app script only on the template that needs it (A, B, C) | Batch yes with item opt-out; screenshots before and after |
| Merchant only, in the admin | Uninstall an app, remove a custom pixel, change a tag manager container, remove sections they no longer want, publish the fixed theme | Exact admin path (labels can move; search the admin if a path does not match) |
| Sidekick prompt | Turn an app embed off, change a theme setting (D, E, or when it is quicker) | One ready-to-paste prompt in a code block, with what the merchant should see |
| Developer | Theme rebuilds, custom app code, nested Liquid loops in a custom section | A short brief: finding, evidence, file, what good looks like, Shopify doc link |

Removing an app or section the merchant still wants is not your call: ask what each one is for before proposing removal. Ask for the yes. Log the proposal (G4) before anything is applied.

## Step 4: Apply what was approved

- **A:** `theme_bash` for the pending edits, then `theme_screenshot` (it shows pending edits) on desktop and mobile for the changed pages, compare with the before screenshots, and `theme_commit` only after a yes. A commit on a preview store is live at once and has no undo.
- **B:** edit an unpublished copy if the merchant made one (Online Store > Themes > the live theme's menu > Duplicate), otherwise keep the edits pending on the live theme. Screenshot, show, get a yes, commit. Publishing the copy is a separate yes and the merchant's click. Warn that changes made in the theme editor of the live theme after the copy was made are not in the copy.
- **C:** edit the pulled copy, run `shopify theme check` again, then `shopify theme push --unpublished` (or `shopify theme share`) and test that theme. `shopify theme publish` only after a separate yes.
- **D and E:** give Sidekick prompts, admin paths and developer briefs, grouped by admin page. Ask the merchant to say when they are done, and what they changed, so you can log it.

One change at a time where you can, so the after numbers can be tied to it. Write, read the file back, log. If a write returns an error or an unclear result, stop, read the file, tell the merchant and log it. Do not resend.

Sidekick prompt pattern (fill the brackets with real names from the inventory):

```
In my live theme, open App embeds and list which ones are turned on. Turn off the [app name] embed only. Show me the change before saving.
```

More prompts are in causes-and-fixes.md R3.

## Step 5: After snapshot

Re-run exactly the same lab protocol: same 3 pages, same strategies, same tool, 3 runs each, on the theme that now has the fixes (the live theme, or the unpublished copy compared with a preview of the live theme, measure.md M4). Save `seller-starter/speed-after.json`.

Field data moves slowly. Shopify's reports can lag up to 36 hours and CrUX is a 28-day rolling window, so a fix shows there only after days or weeks. Say "field data will not move yet" and agree a date to re-read it (for example in `weekly-growth-review` 4 weeks after the change). On the Shopify report's Over Time chart, the theme change appears as an annotation, which helps tie the change to the line.

## Step 6: Report

Fill [references/report-template.md](references/report-template.md) and save it as `seller-starter/speed-report.md`. It shows: field data before (and after, or "not yet"), lab medians before and after with every run and the spread, the inventory, each fix with its status and how to undo it, what still needs the merchant, and the method (tools, dates, pages, run counts).

In chat, summarise in 5 lines or fewer: field status, lab medians before and after per page (with "within noise" where the change is smaller than the spread), what changed, what still needs the merchant, where the file is. Never say the store "is now fast" from lab data alone, and never claim the fixes will raise sales.

If you cannot write files, give the summary plus the "Still needs you" list in chat.

End with one next action for the merchant.

## Step 7: Hand off

- Full launch and trust check (speed is one group of it): `store-audit`.
- The fix is a new or rebuilt theme, or the home page needs fewer, better sections: `store-redesign`.
- Before removing any pixel, tag manager or hard-coded tracking tag: check `seller-starter/tracking-plan.md` or hand to `tracking-and-analytics`, so the cleanup does not break conversion tracking or consent.
- Product photos are uploaded far larger than needed, or new photos are coming: `product-photos`.
- Visitors arrive but do not buy: `sales-funnel-doctor` (speed may not be the cause).
- Re-read field data in 4 weeks and watch for new apps slowing the store: `weekly-growth-review`.

## References

- [references/measure.md](references/measure.md): field and lab protocol, the web performance reports, PageSpeed Insights call and fields, the quota fallback, preview links, thresholds, noise rules and the snapshot JSON.
- [references/causes-and-fixes.md](references/causes-and-fixes.md): each cause with how to detect it per surface, the fix and its Shopify source, the ranking rubric, advice that does not apply on Shopify, and Sidekick prompts.
- [references/report-template.md](references/report-template.md): the Markdown report to fill.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.

## Sources checked 2026-12

- Shopify Help, web performance reports: https://help.shopify.com/en/manual/online-store/web-performance/web-performance-dashboard
- Shopify Help, improving online store performance: https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance
- Shopify Help, apps in themes (app blocks and app embeds): https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/apps
- shopify.dev, theme performance best practices: https://shopify.dev/docs/storefronts/themes/best-practices/performance
- Google, PageSpeed Insights API v5: https://developers.google.com/speed/docs/insights/v5/get-started
- Chrome, CrUX API (not used: needs an API key): https://developer.chrome.com/docs/crux/api
- web.dev, Core Web Vitals thresholds: https://web.dev/articles/vitals

Anything marked "verify on the theme you read" was not confirmed on a primary page or a live theme when this skill was written.
