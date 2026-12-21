# Causes and fixes

Each finding below says how to detect it on each surface, what the fix is, who applies it, which metric it touches, and the Shopify source. Run them in this order. Ids are stable so `speed-before.json` and `speed-after.json` line up.

Detection keys: **T** = theme files (A with `theme_bash`, B by reading files through the connector, C on a `shopify theme pull` copy). **H** = public page HTML (any surface, public store only). **P** = PageSpeed Insights audits (measure.md M2). **M** = the merchant reads it in the admin, or Sidekick (E).

Main sources (all checked 2026-12):
- S1 https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance
- S2 https://shopify.dev/docs/storefronts/themes/best-practices/performance (and its sub-pages named below)
- S3 https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/apps
- S4 https://shopify.dev/docs/apps/build/marketing-analytics/pixels

Shopify says the biggest factors in store speed are the theme, the installed apps, and third-party code such as tag managers (S1). Look there first.

## The theme grep bundle (T)

On A, run this as one `theme_bash` call (the tool is rate limited, and some scripts that join commands with `;` or `||` are rejected, so it uses one command per line). On C, run it in the pulled theme folder (needs `jq` for the section count). On B, read the same files through the connector and look for the same patterns.

```bash
echo "== APP1 scripts before </head> without defer or async (line numbers in layout/theme.liquid)"
awk '/<\/head>/{exit} /<script|script_tag/ && !/defer|async|application\/(ld\+)?json/ {print NR": "$0}' layout/theme.liquid
echo "== APP2 snippets and sections rendered from the layout"
grep -nE "\{%-? *(render|include|section|sections) " layout/theme.liquid
echo "== APP2 and APP4 outside hosts named in theme code"
grep -rhoE "https?://[A-Za-z0-9.-]+" layout snippets sections blocks 2>/dev/null | sort | uniq -c | sort -rn | head -40
echo "== APP3 app embeds in settings_data (format: verify on the theme you read)"
grep -oE '"type": *"shopify://apps/[^"]*"' config/settings_data.json | sort | uniq -c
echo "== APP4 analytics and tag managers hard-coded in the theme"
grep -rnoE "googletagmanager\.com|gtag\(|connect\.facebook\.net|fbq\(|analytics\.tiktok\.com|static\.hotjar\.com|clarity\.ms" layout snippets sections 2>/dev/null
echo "== APP6 A/B test anti-flicker code"
grep -rnE "async-hide|anti-flicker|antiflicker" layout snippets 2>/dev/null
echo "== IMG1 lazy loading and fetchpriority"
grep -rnE "loading: *'lazy'|loading=\"lazy\"|fetchpriority" sections snippets blocks 2>/dev/null | head -40
echo "== IMG3 hero images set as CSS backgrounds"
grep -rnE "background(-image)?: *url\(" sections snippets 2>/dev/null | head -20
echo "== IMG4 old img_url filter or full-size images"
grep -rnE "img_url|'master'" sections snippets 2>/dev/null | head -20
echo "== FNT1 fonts loaded from outside Shopify"
grep -rnE "fonts\.googleapis|fonts\.gstatic|use\.typekit" layout snippets sections 2>/dev/null
echo "== FNT2 font_face without font_display"
grep -rn "font_face" layout snippets 2>/dev/null | grep -v font_display
echo "== FNT3 preloads"
grep -rnE "preload_tag|rel=\"preload\"" layout snippets 2>/dev/null
echo "== SEC1 sections per JSON template"
for f in templates/*.json
do
  printf '%s ' "$f"
  sed '/^\/\*/,/\*\//d' "$f" | jq '.order | length'
done
echo "== FAKE1 fake-speed fingerprints"
grep -rnE 'Chrome-Lighthouse|Moto G|Linux x86_64|\\x4c\\x69\\x6e\\x75\\x78|navigator\.userAgent' layout snippets sections 2>/dev/null
```

A grep hit is a lead, not a verdict. Open the file at the line, read the code around it, and only then mark the finding. Empty output means "not found by this pattern", which is `ok` only if you also looked at the file.

On C, also run `shopify theme check` and note these checks (https://shopify.dev/docs/storefronts/themes/best-practices/performance/theme-check-tool, checked 2026-12): `ParserBlockingScript`, `RemoteAsset`, `ImgWidthAndHeight`, `CdnPreconnect`, `PaginationSize`, `AssetPreload`. `AssetSizeCSS` and `AssetSizeJavaScript` are off by default; turn them on in `.theme-check.yml` as that page shows if you want file-size warnings.

## Apps and third-party scripts

### APP1. Scripts that block the page from showing
- What: a `<script src>` in the `<head>` without `defer` or `async` (or Liquid's `script_tag` filter) makes the browser stop and wait for it before showing anything.
- Detect: T: grep bundle APP1; Theme Check `ParserBlockingScript`. P: the render-blocking audit lists the file and its wait time. H: `<script src=` tags in `<head>` without `defer` or `async`.
- Fix: add `defer`, or load the script later (on interaction) when it is not needed for the first view. If an app put it there, check whether the app offers an app embed or app block instead, or ask the app's support. Test after: add to cart, variant picker, menu, search.
- Metric: LCP, FCP, TBT. Route: agent after a yes (theme code), or the app's support.
- Source: S2 (remove render-blocking apps; use `defer` or `async`).

### APP2. Leftover code from uninstalled apps
- What: uninstalling an app does not always remove the code it added to the theme (S1), so the store keeps loading scripts for an app it no longer uses.
- Detect: M: ask for the installed app list (Settings > Apps and sales channels). T: grep bundle APP2, then match snippet names and outside hosts against that list; anything that matches no installed app is a lead. H: view the page source and search for the old app's name or domain.
- Fix: remove the `render` or `include` line and, once nothing else uses it, the snippet. Paste the removed code into the action log entry so it can be put back.
- Metric: LCP, TBT. Route: agent after a yes.
- Source: S1; S2 (audit and remove third-party scripts: check `layout/theme.liquid`, `snippets/` and render tags, then the page source, after an uninstall).

### APP3. App embeds that are on but not needed
- What: apps can hook into a theme through app blocks (placed in a section), app embeds (added before `</head>` or `</body>` on every page) or code put into theme files (S3). Each embed that is on loads on every page.
- Detect: M or E: Online Store > Themes > Customize > the App embeds icon lists each embed with a toggle. T: grep bundle APP3 (in Online Store 2.0 themes embeds appear in `config/settings_data.json` as blocks whose `type` starts with `shopify://apps/`, with a `disabled` flag: verify on the theme you read before relying on it).
- Fix: turn off embeds the merchant does not use, in the theme editor or with the Sidekick prompt in R3. Prefer the editor or Sidekick over editing `settings_data.json` by hand.
- Metric: LCP, TBT, sometimes CLS. Route: merchant or Sidekick (a theme change: yes first).
- Source: S3; Sidekick can turn app embeds on or off from the theme editor (same page).

### APP4. Duplicate analytics, pixels and tag managers
- What: the same tool (for example Google tag or Meta pixel) loaded twice, once by an app or Settings > Customer events and once hard-coded in the theme; or a tag manager container full of tags nobody uses.
- Detect: M: Settings > Customer events lists app pixels and custom pixels. T: grep bundle APP4. H: count script hosts in the page source.
- Fix: keep one route per tool, usually the official app's pixel. App pixels run in a strict sandbox and custom pixels in a looser one (S4). Remove hard-coded duplicates from the theme after a yes; the merchant removes custom pixels and cleans the tag manager container. Check with the merchant who uses each tool before removing it, and hand tracking questions (which route to keep, Conversions API, consent) to `tracking-and-analytics`.
- Metric: TBT, INP. Route: agent (theme code) and merchant (pixels, tag manager).
- Source: S1 (tag managers); S2 (duplicate analytics is common bloat); S4.

### APP5. Scripts on every page that only one page needs
- What: for example a reviews widget or size chart script loaded on the home page and collections.
- Detect: T: a snippet rendered from `layout/theme.liquid` whose content only makes sense on one template. P: the same third-party file appears on all three tested pages.
- Fix: wrap the render in a template check, for example `{% if template.name == 'product' %} ... {% endif %}`, or use the app's app block on that template instead.
- Metric: LCP, TBT on the pages that do not need it. Route: agent after a yes.
- Source: S2 (audit and remove third-party scripts: conditional loading).

### APP6. A/B test anti-flicker code with no test running
- What: snippets that hide the page until a testing tool loads. Shopify advises removing them when no test is running (S2).
- Detect: T: grep bundle APP6. M: ask whether a test is running now.
- Fix: remove after a yes. Route: agent. Metric: LCP.

## Images

### IMG1. The main image is lazy-loaded or not marked as important
- What: the LCP image (usually the hero or the first product photo) should load first. Shopify: never lazy-load it, and give it `fetchpriority="high"` (S2). Liquid's `image_tag` loads images eagerly in the first 3 sections and lazily from section 4 on (S2), so a hard-coded `loading: 'lazy'` in a top section overrides that.
- Detect: P: the LCP element audit names the element. T: find the first section in `templates/index.json` (and the main product section), open its file, look for `loading: 'lazy'` or `loading="lazy"` on its first image (grep bundle IMG1).
- Fix: `loading: 'eager'` and `fetchpriority: 'high'` on that one image only. Do not add `fetchpriority` to many images, and preload at most 1 or 2 resources (S2).
- Metric: LCP. Route: agent after a yes.

### IMG2. The main image is hidden by an animation, slideshow or popup
- What: fade-in or reveal-on-scroll effects on the first section, a slideshow as the hero, or a popup covering the page on load can delay or take over the LCP (S2). Shopify also notes that animations and page transitions can slow pages (S1).
- Detect: P: the LCP element is a popup or a slide that is not the first visible one. M or T: theme settings for animations (names vary by theme), popup app settings.
- Fix: turn off reveal animations for the first section; show the popup later or on exit; use a single image instead of a slideshow if the merchant agrees.
- Metric: LCP. Route: merchant, Sidekick or agent after a yes.

### IMG3. The hero image is a CSS background
- What: images set with CSS `background-image` are found late and cannot use responsive sizes (S2).
- Detect: T: grep bundle IMG3 in the first sections.
- Fix: render it with `image_url` and `image_tag`; for different mobile and desktop images use `<picture>` (S2). Route: agent after a yes, or developer for complex sections. Metric: LCP.

### IMG4. Images much larger than they are shown
- What: a 4000 px photo in a 400 px slot. Shopify already compresses JPGs and serves WebP, so the fix is size, not format (S1).
- Detect: P: the image sizing audit. T: grep bundle IMG4 (the older `img_url` filter, `'master'`), and images without `widths` or `sizes`.
- Fix: `image_url` with a width close to the displayed size plus `image_tag` with `widths` and `sizes`, which builds the `srcset` for you (S2). For new uploads, follow Shopify's product media guidance (https://help.shopify.com/en/manual/products/product-media, linked from S1; not re-read for this skill), or hand photo sizing and re-uploads to `product-photos`. Route: agent after a yes. Metric: LCP.

### IMG5. Images and app widgets without reserved space
- What: images without width and height, and app widgets that appear after load, push the page around (CLS).
- Detect: T: Theme Check `ImgWidthAndHeight`. P: the layout shift audit lists the shifting elements.
- Fix: `image_tag` adds width and height for you; for app-injected content, reserve space with a `min-height` on its container (S2). Route: agent after a yes. Metric: CLS.

## Fonts

### FNT1. Fonts loaded from Google Fonts or another font host
- Detect: T: grep bundle FNT1. H: requests to `fonts.googleapis.com`.
- Fix: pick the same or a close font from the theme's typography settings (Shopify's font library is served from Shopify's CDN), or use a system font (S2). Font choice is a design decision: show the merchant before and after screenshots. Route: merchant or Sidekick for settings, agent for code. Metric: LCP, CLS.

### FNT2. Font faces without `font-display`
- What: the `font_face` filter adds no `font-display` unless you pass one (S2), so text can stay invisible while the font loads.
- Detect: T: grep bundle FNT2.
- Fix: `{{ settings.type_body_font | font_face: font_display: 'swap' }}` (same for heading fonts). Size-adjust descriptors can reduce the jump when the font swaps in (S2). Route: agent after a yes. Metric: LCP, CLS.

### FNT3. Too many fonts, weights or preloads
- Detect: T: grep bundle FNT3; count font families and weights in theme settings.
- Fix: fewer weights; preload at most 1 or 2 resources, for example the body font with `font_url | preload_tag: as: 'font'` (S2). Route: agent or merchant. Metric: LCP.

## Sections, pages and Liquid

### SEC1. Too many sections on a page
- What: Shopify advises against adding too many sections to page templates (S1). A JSON template can hold up to 25 sections (S2, JSON templates). Shopify gives no "right" number, so report counts, not a pass mark.
- Detect: T: grep bundle SEC1. Note heavy sections below the fold: videos, sliders, social feeds, product carousels.
- Fix: the merchant decides which sections earn their place; hide or remove the rest after a yes, or hand to `store-redesign`. Route: merchant, Sidekick or agent after a yes. Metric: LCP, TBT.

### SEC2. Large collections without pagination
- Detect: T: Theme Check `PaginationSize`; the collection section's products-per-page setting. M: how many products the main collection has.
- Fix: turn on pagination or lower products per page (S1). Route: merchant or Sidekick (theme setting). Metric: LCP, TBT on collection pages.

### LIQ1. Slow Liquid or content built by JavaScript
- What: nested Liquid loops slow the server render; content that only appears after JavaScript runs delays the page (S2).
- Detect: Shopify's Theme Inspector for Chrome profiles Liquid render time (S2, testing for performance). Usually a developer task.
- Fix: developer brief (R4). Metric: server time, LCP.

### THM1. The theme itself
- What: an old version of a theme, or a heavily customised one, can be slow. Shopify's free themes are built for performance and Shopify Support may help with them (S1).
- Detect: M: theme name, version and last update in Online Store > Themes.
- Fix: update the theme, or test a free Shopify theme on an unpublished copy with the same protocol (measure.md M4). A theme change is a design project: hand to `store-redesign`. Never recommend a theme switch from a lab score alone.

## Fake speed

### FAKE1. Code that games the speed score
- What: Shopify documents "performance" services that make test tools see a different page: sniffing for test tools (`Chrome-Lighthouse`, `Moto G`, `Linux x86_64`, sometimes written in hex such as `\x4c\x69\x6e\x75\x78`), a transparent full-screen image that becomes the "LCP", or holding back all scripts until the first tap. These are sold as apps and as freelance gigs (S2, fake performance apps).
- Detect: T: grep bundle FAKE1, focusing on `layout/theme.liquid`, `snippets/meta-tags.liquid` and `snippets/social-meta-tags.liquid`; Theme Check `RemoteAsset` and `ParserBlockingScript` can point at the injection. P: the PSI screenshot looks broken or empty, or the LCP element is something shoppers never see. M3 in measure.md: a 20-point gap between PSI and DevTools Lighthouse.
- Fix: remove the code after a yes and keep a copy in the action log; the merchant cancels the service or app. Tell the merchant plainly that the lab score may drop, because the old score was not measuring the page shoppers see, and that field data is the honest number.
- Rank: always first. Route: agent (code) and merchant (cancel).

## Advice that does not apply on Shopify

Generic speed tools often say these. Shopify already handles them for every store (S1), so do not put them on the fix list, and tell the merchant why when a tool raises them:

- Server response or hosting upgrades, a CDN, browser caching, gzip or Brotli compression, minifying files.
- "Serve images in next-gen formats": Shopify already converts images to WebP where the browser supports it.
- Removing `{{ content_for_header }}`: themes need it; load first-paint resources above it instead (S2).
- Third-party uptime monitors showing the store slow at peak times: Shopify gives real shoppers priority (S1).

## R1. Ranking rubric

No predicted gains. Rank by evidence, metric and effort:

1. **Find the failing metrics.** From field data (measure.md M1 or CrUX in M2): which of LCP, INP, CLS is moderate or poor, on which device and page type. With no field data, use the lab medians and say so.
2. **Tie each finding to a metric.** A finding that touches no failing metric goes to "worth doing later", not the top 3.
3. **Sort into tiers:**
   - Tier 0: FAKE1, whenever found.
   - Tier 1: fixes for a failing metric that are small and easy to undo: an app embed off, leftover app code removed, the LCP image set to eager with high priority, an anti-flicker snippet removed, pagination on.
   - Tier 2: theme code edits of medium size: `defer`, conditional loading, fonts, image sizes, reserved space.
   - Tier 3: bigger work: removing or replacing an app the merchant uses, section changes, developer Liquid work, a theme update or switch.
4. **Within a tier:** product and collection pages before home (Shopify weights them 40% and 43% against 17% for home in its own benchmark, S2 testing for performance); the larger blocking time first. Shopify's render-blocking guide puts unused or duplicate apps, apps with a built-in Shopify alternative, and scripts blocking for over 500 ms at the top, and scripts under 100 ms at the bottom (S2, remove render-blocking apps).
5. **Effort label** for each row: setting, small theme edit, app change, developer.

## R2. Measuring one script's cost

When the merchant asks "is this app what makes it slow?": in Chrome DevTools, Network panel, right-click a request from that app's domain and block the domain, reload, and run Lighthouse in DevTools 3 times with and 3 times without it (S2, audit and remove third-party scripts). This is a merchant or developer task on their own computer; report it with the same median and spread rules as measure.md M3.

## R3. Sidekick prompts

Fill the brackets with real names from the inventory. Ask the merchant to paste the result back so you can log it (G4).

```
In my live theme, open App embeds and list which ones are turned on. Turn off the [app name] embed only. Show me the change before saving.
```

```
In my live theme's settings, find any setting for animations, reveal on scroll or page transitions and tell me what each is set to. Turn off [setting name] only after I confirm.
```

```
On my [collection] page template, how many products are shown per page and is pagination on? Change it to [number the merchant chose] and show me before saving.
```

```
On my home page template, list the sections in order. Hide [section names] and show me a preview before saving.
```

```
In my theme's typography settings, which fonts and weights are used for headings and body text? Change the [heading or body] font to [font the merchant picked from Shopify's font library] and show me a preview before saving.
```

## R4. Developer brief (for LIQ1, complex sections, app code)

```
Store speed fix request
Finding: [id and plain description]
Evidence: [field metric and device, lab medians and spread, audit name, file and line]
Where: [file paths, template, section]
What good looks like: [for example "the hero image is not lazy-loaded and has fetchpriority high"]
Do not: publish the theme; change design or copy; add a speed app
Test on: an unpublished copy, compared with a preview of the live theme, 3 runs each (Shopify's testing guide: https://shopify.dev/docs/storefronts/themes/best-practices/performance/testing-for-performance)
```
