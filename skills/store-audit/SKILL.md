---
name: store-audit
description: "Audit a Shopify store for launch readiness and trust, fix what is safe after the merchant says yes, and prove it with a before/after HTML report. Use when a merchant says \"audit my store\", \"check my store\", \"is my store ready to launch\", \"why does my store look fake or like a scam\", \"what should I fix first\", \"roast my store\", \"make my store look legit\", \"check my SEO\", \"is my store ready for Google Shopping or ChatGPT\" or \"score my store\". Runs 64 checks across trust, policies, payments, shipping, product data, images, SEO and structured data, Merchant Center and AI-channel eligibility, conversion, speed, accessibility and tracking. Names blockers first and the top 3 fixes, applies approved quick fixes (alt text, SEO fields, categories, menus, theme settings) on a preview store, one item at a time on a connected store, or as ready-to-paste Sidekick prompts, and hands bigger fixes to the skill that owns them. Never invents specs, reviews or claims. The score is a heuristic, not a Shopify metric."
---

# Store Audit

Answers "is my store ready, and what do I fix first?" with evidence. It runs one checklist across the whole store (not just SEO), names the blockers and the top 3 fixes in plain words, fixes what is safe after a yes, and re-runs the same checks to produce a before/after report the merchant can open offline.

Shopify already gives a lot of this away: the setup guide on the admin Home page, Sidekick (which can make most single fixes), and the Agentic channel's Catalog preview for AI-channel listings. Point to them when they do the job; this skill adds the cross-store checklist, the order of work and the proof.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Reading is free; writing needs a yes.** Say what you are about to read. Show every change as old value, new value and source before writing (G1).
- **One batch yes with item opt-out** for alt text, SEO fields, categories and theme settings. **A yes per item** for legal text, product specs, prices and "was" prices (G2, G8). More than one record, or records the merchant did not name: list how many and which first.
- **Never invent** specs, materials, results, reviews, a founder story, ship-from countries or barcodes (G7). AI text is written only from facts in the store or the merchant's answers, and the merchant can edit or reject any of it.
- **No money moves and no blocked settings:** payments, taxes, domains, the plan and theme publishing stay with the merchant (G5).
- **Log** every proposed and executed change in `seller-starter/action-log.md` (G4). If a write fails after sending, do not resend: read the record back and report.
- **No made-up numbers.** The score is "heuristic, not a Shopify metric". No conversion lift promises, no industry benchmarks. Policy drafts are "not legal advice" (G11).
- Never show a preview store's `*.myshopify.com` domain to the merchant or put it in a file.

## Step 0: Detect the surface

Use [references/surfaces.md](references/surfaces.md), then tell the merchant in one sentence what you can and cannot do.

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Full read through `graphql_query` and `theme_bash`; fixes through `graphql_mutation` and theme edits after a yes; screenshots with `theme_screenshot`. The store is password-locked, so public fetch and PageSpeed are not possible yet, and legal policies cannot be read (scope denied): ask the merchant. |
| B. Existing store, hosted connector | Read products, collections, inventory and theme; fix products one at a time (title, description, images, prices, SKUs, options); other writes through the raw Admin API fallback, one confirmation each. Public fetch and PageSpeed if you have web access. |
| C. Existing store, Shopify AI Toolkit | Read with `shopify store execute` (only the scopes the audit needs); writes with `--allow-mutations` per approved item; theme checks on a pulled copy. |
| D. No Shopify tools | Public storefront fetch and PageSpeed only. Every fix becomes a Sidekick prompt or admin path. A password-protected store cannot be audited this way: ask the merchant to share screenshots or connect. |
| E. Sidekick | Ready-to-paste prompts for fixes the merchant runs in the admin. |

Load `seller-starter/profile.md` if it exists (what they sell, where they ship, target channels, autonomy setting). If missing, ask at most 3 questions: what you sell and who makes it (your own make or resold brands), which countries you sell to, and whether you plan to use Google Shopping or AI shopping channels.

On A, load Shopify's skills first: `use_skill` `admin-graphql` before GraphQL, and `editing-themes` before any theme read or edit. If Shopify's skills say something different from this file, follow Shopify.

## Step 1: Before snapshot

Run all 64 checks in [references/checklist.md](references/checklist.md), in its run order (blockers first). Reads are in [references/queries.md](references/queries.md).

- Mark each check `ok`, `warn`, `bad`, `na` (does not apply, say why) or `unknown` (could not read, say what blocked it). Never guess a state.
- Count, do not dump: "4 of 12 products have no images", then name the worst few.
- Known traps (verified 2026-12-20): the variant `barcode` field is deprecated (use `barcodes`); the search filter `product_publication_status:...-rejected` is silently ignored; `inventory_total:<=0` also matches untracked products that are still buyable; `media_type` is not a valid search field; on a store with shipping options by market (`marketDrivenShipping` true), shipping zones do not show what checkout offers (SH1). Details in queries.md.
- Save the result as a snapshot in the format in [references/before-after.md](references/before-after.md) (`seller-starter/before.json` when you can write files).

Then take screenshots of the same 3 pages (home, one product, `/collections/all`) on desktop and mobile, and run PageSpeed 3 times per page if the store is public. See before-after.md, steps 2 and 3.

## Step 2: Tell the merchant what you found (short)

Lead with what matters, not the full table:

1. **Blockers** (the store cannot take or keep orders safely until these are fixed): name each, in one line, with who fixes it.
2. **Top 3 fixes** after the blockers: highest weight first, in plain words, each with why it matters and who does it. Merchants ask for "the first 2-3 things" (https://community.shopify.com/t/how-can-i-get-my-first-sales-for-my-shopify-store/707119, checked 2026-12).
3. **Score and grade**, labelled "heuristic score, not a Shopify metric". Offer the full check table on request or in the report.

Be honest and kind. Say what is already good. Do not call a store "ready" while a blocker is open.

## Step 3: Fix plan (dry run, nothing changes yet)

Build one table of proposed changes: check id, product or page, field, old value, new value, source of the new value, who applies it.

Sort each item into one route:

| Route | Examples | How |
|---|---|---|
| Agent applies after a yes | Image alt text, SEO title and description, product type, category, vendor, option names, menu links, contact or about page from the merchant's answers, theme settings (A) | Batch yes with item opt-out; per-item yes for specs |
| Hand off to the skill that owns it | Description rewrites, size charts and product FAQs (`product-page-optimizer`); photos and shot lists (`product-photos`); prices and "was" prices (`pricing-strategy`); policies and claims review (`policies-and-compliance`); shipping rates and the ship-from line (`shipping-setup`); sold-out products (`inventory-and-preorders`); full map in [references/checklist.md](references/checklist.md), "Go deeper" | Name the skill and the check ids in the plan; that skill shows its own drafts and asks its own yes |
| Merchant only, in the admin | Domain, payments, taxes, removing the password, accepting channel terms, real photos, real barcodes, installing a reviews app | Exact admin path (labels can move; search the admin if a path does not match) |
| Sidekick prompt | Anything the surface cannot write (D), or that Sidekick does better | One ready-to-paste prompt in a code block, with what the merchant should see |

Writing rules for any AI-drafted text:
- Use only facts already in the store (title, options, existing description, metafields) or given by the merchant. If a fact is missing, ask; do not fill the gap.
- Plain, specific words. No health, results or "best" claims (TR11, G7). No keyword stuffing in alt text.
- Show the merchant they can edit any line or turn off AI-written text entirely.

Sold-out products (PD9, PD10): list them and hand off to `inventory-and-preorders`, which decides per product and carries the app options and disclosure rules. Do not change stock settings or status from the audit.

Ask for the yes. Log the proposal (G4) before anything is applied.

## Step 4: Apply what was approved

- **A:** `graphql_mutation` for product, file and page writes (mutations in queries.md); theme changes with `theme_bash` then `theme_commit` only after before/after screenshots and a yes (a preview store commit is live at once and has no undo). Never publish a theme without a separate yes.
- **B:** connector named actions, one item at a time: write, read back, log. Raw Admin API fallback only with a confirmation each time. A stop partway leaves a clear record.
- **C:** `shopify store execute --allow-mutations`, one approved item per call, read back, log.
- **D and E:** give Sidekick prompts and admin paths, grouped by admin page so the merchant can work through them in one pass. Ask them to say when they are done.

If a write returns an error or an unclear result, stop, read the record, tell the merchant what you found and log it. Do not resend.

Sidekick prompt pattern (fill the brackets with real values from the audit):

```
For these products: [titles], write image alt text that describes what each photo shows plus the product name. Do not add claims or keywords. Show me every change before saving.
```

## Step 5: After snapshot

Re-run exactly the same checks, screenshots and PageSpeed runs with the same pages, viewports, products and run count. Save `seller-starter/after.json`. If the merchant is fixing things by hand (D, E), agree when to re-run, for example after they say "done".

## Step 6: Report

Fill [assets/report-template.html](assets/report-template.html) as described in before-after.md and save it as `seller-starter/audit-report.html`. It shows: score before and after with the change, blockers, top 3 fixes, a card per group, a filterable table of all checks, product field diffs (old struck through, new highlighted), screenshots side by side, speed with run-to-run spread, "Still needs you" with admin paths and Sidekick prompts, and the method with file hashes.

In chat, summarise in 5 lines or fewer: score before and after (heuristic), blockers closed and still open, what changed, what still needs the merchant, where the file is. Speed changes smaller than the run spread are "within noise". Never claim the fixes will raise sales.

If you cannot write files, give the summary plus the "Still needs you" list in chat.

## Step 7: Hand off

Every check group has an owner skill for the deeper fix; the full map is the "Go deeper" table in [references/checklist.md](references/checklist.md). Put each open item's owner in the report's "Still needs you" list. The usual ones:

- Product copy, size charts, product FAQs (TR8, PD2, PD3, SE1, SE2): `product-page-optimizer`.
- Photos (IM1 to IM3, TR8 photos): `product-photos`.
- Prices and "was" prices (PD1, PD11): `pricing-strategy`. Discounts and offers: `offers-and-discounts`.
- Policies, claims and consent (LG, TR11): `policies-and-compliance`.
- Shipping rates and ship-from (SH1, TR9): `shipping-setup`; new countries: `international-selling`.
- Sold-out products (PD9, PD10): `inventory-and-preorders`.
- Reviews (TR4, TR5): `reviews-and-social-proof`. Contact and support (TR2): `customer-support-setup`. About page and story (TR10): `brand-and-positioning`.
- Look and feel (TR6, TR7, AX1): `store-redesign`. Speed (SP1, SP2): `store-speed-check`.
- Search (SE3 to SE10): `seo-starter`. Google Shopping (MC, PD6): `google-shopping-feed`. AI shopping channels (AG): `ai-shopping-visibility`.
- Measurement (TK1): `tracking-and-analytics`. Signup and email (CV2): `lifecycle-flows`, `email-campaigns`.
- Visitors but no sales (CV1): `sales-funnel-doctor`. No visitors yet: `first-sales-launch` (it reuses this audit's blockers list).
- Re-check monthly or after big changes: `weekly-growth-review`.

## References

- [references/checklist.md](references/checklist.md): the 64 checks, how to detect each per surface, pass rules, severity, fix route, source, and which skill owns each deeper fix.
- [references/queries.md](references/queries.md): GraphQL reads, theme greps, public fetch, PageSpeed, fix mutations and the schema traps found on 2026-12-20.
- [references/before-after.md](references/before-after.md): run order, snapshot JSON, scoring formula, report data block, credibility rules.
- [assets/report-template.html](assets/report-template.html): the offline before/after report (ships with sample data).
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.

Sources checked 2026-12. Schema notes were verified against a live Shopify preview store on 2026-12-20; anything marked "verify before relying on this" was not confirmed on a primary page.
