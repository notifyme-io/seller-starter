# Before and after: snapshots, score and report

How to take the two snapshots, score them the same way, and fill [../assets/report-template.html](../assets/report-template.html). The method follows the Seller Starter R3 research (2026-12-20). The score is a **heuristic score, not a Shopify metric**: say so wherever it appears.

## Run order

1. **Before snapshot.** Run every check in [checklist.md](checklist.md) in its run order. Save `before.json`.
2. **Screenshots.** Same pages and viewports both times:
   - A: `theme_screenshot` with `viewport: "both"` for `/`, one `/products/<handle>` and `/collections/all`.
   - B: the connector's screenshot tool for the same pages.
   - C: the theme preview link (`shopify theme open`) plus any screenshot tool the merchant allows.
   - D: a browser at 1440 px and 390 px wide on the same 3 public URLs, or ask the merchant for screenshots.
   - If you cannot save image files, keep captions and leave `src` empty; the report shows a placeholder.
3. **Speed.** PSI mobile and desktop for the same 3 URLs, 3 runs each (queries.md Q12). Public URLs only: on a locked preview store, mark SP1, SP2 and AX1 `na`.
4. **Fix plan (dry run).** One row per change: check id, record, field, old value, new value, source of the new value (merchant answer, existing product data, template, AI draft from listed facts). Ask for one yes for the batch with item-level opt-out. Legal text, product specs, prices and "was" prices need a yes per item (G2, G8).
5. **Apply.**
   - A: `graphql_mutation`, and `theme_bash` then `theme_commit` for theme changes (after before/after screenshots and a yes).
   - B and C: one item at a time; read it back; log it.
   - D and E: hand over Sidekick prompts and admin paths; wait for the merchant to say they are done.
6. **After snapshot.** Re-run the identical checks, screenshots and PSI: same URLs, viewports, run count and products. Save `after.json`.
7. **Report.** Fill the template, save it as `seller-starter/audit-report.html` next to `before.json` and `after.json` (or show the summary in chat if you cannot write files).

If the merchant stops after step 1, render the report with `after: null`: it becomes a plain audit report.

## Snapshot JSON (identical schema before and after)

```json
{
  "schema_version": 1,
  "checklist_version": "2026-12",
  "run": "before",
  "store_label": "Store name from Shop.name",
  "surface": "A",
  "taken_at": "2026-12-20T10:05:00Z",
  "urls": { "home": "/", "product": "/products/<handle>", "collection": "/collections/all" },
  "checks": [
    {
      "id": "IM3", "group": "IM", "title": "Image alt text",
      "severity": "medium", "weight": 3, "state": "bad",
      "detail": "31 of 40 images have no alt text",
      "evidence": "Q2 media.alt, 12 active products",
      "fix_route": "auto (A)", "admin_path": "Products > [product] > Media"
    }
  ],
  "scores": { "overall": 58, "grade": "D", "blockers_open": 1, "by_group": { "IM": 22 } },
  "products": [
    {
      "id": "gid://shopify/Product/1", "handle": "linen-apron", "title": "Linen apron",
      "fields": {
        "seo_title": "", "seo_description": "", "description_text_len": 64,
        "image_count": 2, "alt_missing": 2, "category": "", "vendor": "Store name",
        "product_type": "", "barcode_pct": 0, "price_min": "38.00", "compare_at_issue": false
      }
    }
  ],
  "psi": [
    {
      "page": "home", "url": "https://<public store>/", "strategy": "mobile",
      "runs": [54, 61, 57], "median": 57, "spread": 7,
      "accessibility": 88, "lcp_ms_median": 4100, "crux": { "available": false }
    }
  ],
  "screenshots": [
    { "page": "home", "viewport": "mobile", "src": "screens/before-home-mobile.png", "caption": "Home, 390 px" }
  ]
}
```

Rules:
- `store_label` is the store name. **Never** put a preview store domain (the `*.myshopify.com` address of an unsaved store) anywhere in a snapshot or report.
- `state` is one of `ok`, `warn`, `bad`, `na`, `unknown`. `detail` says what was found in plain words; `evidence` says where it came from so the merchant can check it.
- Include all 64 checks in both snapshots, with `na` or `unknown` where needed, so the two runs line up.
- `spread` = highest run minus lowest run. `median` = the middle of the 3 runs.
- No customer personal data (G10). Product data only.

## Score (heuristic, not a Shopify metric)

- Weights: blocker 8, high 5, medium 3, low 1.
- Credit: `ok` 1, `warn` 0.5, `bad` 0. `na` and `unknown` are left out of the score but listed in the report.
- Score = 100 x sum(weight x credit) / sum(weight of scored checks), rounded to a whole number. Same formula per group.
- Grade: A 90 and up, B 75 to 89, C 60 to 74, D under 60.
- Any blocker in state `bad` caps the grade at D and shows "Blocked", whatever the number.
- `blockers_open` = count of blocker checks in state `bad`.
- A blocker check in state `unknown` (for example policies or payments that a preview store cannot read) makes the grade provisional. The report lists those checks by id and says the grade can still drop to "Blocked" once the merchant confirms them. Say the same in chat: never present a provisional grade as final.

These weights and grade lines are our own design choice (judgment, not a platform figure). The report template recomputes the score from the checks with this formula and shows a note if the stored `scores` disagree, so a hand-edited score cannot slip through.

## Report data block

The template reads one JSON object from `<script type="application/json" id="audit-data">`:

```json
{
  "sample": false,
  "store_label": "Store name",
  "generated_at": "2026-12-20T11:30:00Z",
  "before": { "...": "snapshot" },
  "after": { "...": "snapshot, or null for an audit-only report" },
  "top_fixes": [
    { "check_id": "LG1", "title": "Add a refund policy", "why": "...", "who": "Merchant approves the draft" }
  ],
  "changes": [
    { "product": "Linen apron", "field": "Image alt text (1 of 2)", "old": "", "new": "Linen apron in sage, front view", "source": "AI draft from product title and photo, approved by merchant", "check_id": "IM3" }
  ],
  "still_needs_you": [
    { "check_id": "PY3", "title": "Confirm a payment provider is active", "why": "...", "where": "Settings > Payments", "sidekick_prompt": "" }
  ],
  "method": {
    "notes": ["Same 3 URLs, viewports and 3 PSI runs before and after."],
    "hashes": { "before": "sha256:...", "after": "sha256:..." }
  }
}
```

- `top_fixes`: at most 3, blockers first, then highest weight. Merchants ask for "the first 2-3 things" (https://community.shopify.com/t/how-can-i-get-my-first-sales-for-my-shopify-store/707119).
- `changes`: one row per field actually changed, with the real old and new values. Long text is fine; the template collapses it.
- `still_needs_you`: every check still `bad`, `warn` or `unknown` that only the merchant can fix, with the admin path and, where Sidekick can do it, a ready-to-paste prompt. Never name Notify Me! or any other app by the Notify Me! team in a Sidekick prompt.
- `hashes`: SHA-256 of the exact `before.json` and `after.json` bytes, if you can compute it (for example `sha256sum before.json` or `node -e` with `crypto`). If you cannot, write `"not computed"`. Never make one up.

## Filling the template

1. Copy `assets/report-template.html` to `seller-starter/audit-report.html`.
2. Replace everything between `<script type="application/json" id="audit-data">` and its closing `</script>` with your JSON. Set `"sample": false`. If any text contains `</script`, write it as `<\/script`.
3. Open it in a browser if you can, check the header score, the blockers and one product diff, then tell the merchant where the file is.

The template is one offline file: inline CSS and JavaScript, no fonts, scripts or images from the internet. Screenshots load from the relative paths or data URIs you give.

## Credibility rules

- Same URLs, viewports, products, run counts and checklist version before and after. Never compare a lab score with a field score.
- A speed change smaller than the run-to-run spread is "within noise" (the template labels it).
- CrUX field data covers 28 days: "28-day field data, will not move yet".
- Never claim a conversion, sales or revenue lift from these fixes. The report shows what changed, not what it will earn.
- Show evidence for every check so the merchant can verify it, and let them edit or turn off any AI-written text.
