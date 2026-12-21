# Store audit checklist (version 2026-12)

64 checks in 13 groups. 58 come from the Seller Starter R3 research (each block says which, as "R3 #n"); 6 are new trust checks from what merchants and shoppers say in public threads (R10) and from the claims guardrail (G7).

**Checked 2026-12** (sources read 2026-12-20). Fields and search filters marked "verified 2026-12-20" were run against a live Shopify preview store. Thresholds marked "judgment, not a platform figure" are our own defaults: show them as such and let the merchant disagree.

## How to read a check

- **ID**: group prefix plus number. Stable: the report and snapshots use it.
- **Why**: one line, in plain words, for the merchant.
- **Detect**: how to read it on each surface (see [surfaces.md](surfaces.md)). `Q1` to `Q12` are queries in [queries.md](queries.md). Letters:
  - `A` = Shopify MCP preview store, `B` = hosted connector, `C` = Shopify AI Toolkit, `D` = public storefront fetch, `T` = theme file grep (`theme_bash` on A, `shopify theme pull` then grep on C), `H` = ask the merchant or have them look.
  - On B, prefer the connector's named actions; use the raw Admin API fallback only with a confirmation each time.
  - On a preview store (A), the storefront is password-locked, so `D` checks become `T` greps plus `theme_screenshot`.
- **Pass**: what `ok`, `warn` and `bad` mean. Use `na` when the check does not apply (say why) and `unknown` when you could not read it (say what blocked you). Never guess a state.
- **Severity and weight**: blocker 8, high 5, medium 3, low 1. See the scoring rules in [before-after.md](before-after.md).
- **Fix**: `auto (A)` = the agent can apply it on a preview store after the merchant's yes; `draft` = the agent writes a draft and the merchant approves each item; `Sidekick` = a ready-to-paste prompt for Shopify's admin assistant; `merchant` = only the merchant can do it, in the admin path given. Admin labels can move; if a path does not match, search the admin.
- **Source**: R3 number, R10 thread or guardrail.

## Run order

Run blockers first, so a store that cannot take an order hears that before anything else:

1. Blockers: PY1, PY3, SH1, PD1, LG1, LG2, LG3, TR2, TR5, TR11.
2. Trust and legal (TR, LG), then payments and shipping (PY, SH).
3. Catalog (PD, IM), then SEO and structured data (SE).
4. Channels: Merchant Center (MC) and agent readiness (AG).
5. Conversion, speed, accessibility and tracking (CV, SP, AX, TK).

## Go deeper: which skill owns each fix

The audit finds and lists. It may apply the small batch fixes marked `auto (A)` after a yes (alt text, SEO fields, category, vendor, option names, menu links, theme toggles). Anything bigger goes to the skill that owns it, in the report's "Next steps" and in Step 7 of SKILL.md:

| Check | Hand off to |
|---|---|
| TR1, TR3 | merchant (domain and email are money or account steps) |
| TR2 | `customer-support-setup` (contact page, email, help channels) |
| TR4 | `reviews-and-social-proof` |
| TR5 | `reviews-and-social-proof` (fake reviews or social proof); `offers-and-discounts` (fake timers or deadlines) |
| TR6, TR7 | `store-redesign` |
| TR8 | `product-page-optimizer` (own words); `product-photos` (own photos) |
| TR9 | `shipping-setup` |
| TR10 | `brand-and-positioning` (the story); the audit may create the page after a yes |
| TR11 | `policies-and-compliance` (claims review); `product-page-optimizer` (rewrite the copy) |
| LG1 to LG6 | `policies-and-compliance` |
| PY1 to PY3 | merchant (plan and payments are human steps); `sales-funnel-doctor` for a checkout walk-through |
| PY4 | `store-redesign` (theme setting) |
| SH1 | `shipping-setup`; `international-selling` for new target countries |
| SH2 | merchant; `international-selling` for duties and cross-border tax settings |
| PD1, PD11 | `pricing-strategy` |
| PD2, PD3, PD4, PD5, PD7 | `product-page-optimizer` (per product); the audit may batch PD4, PD5 and PD7 after a yes |
| PD6 | `google-shopping-feed` |
| PD8 | `store-redesign` (theme) |
| PD9, PD10 | `inventory-and-preorders` |
| PD12 | the audit (menu fix after a yes) |
| IM1 to IM3 | `product-photos`; the audit may batch IM3 alt text after a yes |
| SE1, SE2 | `product-page-optimizer` (per product) or `seo-starter` (store-wide) |
| SE3 to SE10 | `seo-starter` |
| AG1 to AG7 | `ai-shopping-visibility` |
| MC1 to MC3 | `google-shopping-feed` |
| CV1 | `sales-funnel-doctor` (where shoppers drop off); `store-redesign` (theme settings) |
| CV2 | `lifecycle-flows` (signup and automated emails); `email-campaigns` (sends) |
| SP1, SP2 | `store-speed-check` |
| AX1 | `store-redesign`; `store-speed-check` for the PageSpeed runs |
| TK1 | `tracking-and-analytics` |

## Blockers (any open blocker caps the grade at D and shows "Blocked")

| ID | Blocker |
|---|---|
| PY1 | Store is password protected (not counted on a preview store, see PY1) |
| PY3 | No payment provider active |
| SH1 | Ships to no country |
| PD1 | An active variant is priced at 0 |
| LG1, LG2, LG3 | Refund, privacy or terms policy missing |
| TR2 | No way to contact the store |
| TR5 | Fake urgency, fake stock counts or fake reviews |
| TR11 | Unrealistic or health claims |

---

## TR. Trust and legitimacy

Strangers decide in seconds whether a new store is real. Public "why no sales" threads list the same signs again and again: "Myshopify domain, basic generic dropshipping, gmail... reasons you would never ever buy" (https://community.shopify.com/t/how-can-i-get-my-first-sales-for-my-shopify-store/707119, checked 2026-12).

### TR1. Custom domain with SSL
- Why: a `.myshopify.com` address reads as "not a real business" to many shoppers.
- Detect: A/B/C `Q1` `primaryDomain { host sslEnabled }`. D: the URL the merchant gives you.
- Pass: ok = host does not end in `.myshopify.com` and `sslEnabled` is true. bad = host ends in `.myshopify.com`. On A, note that preview stores always use the myshopify host until saved.
- Severity: high (5).
- Fix: merchant, Settings > Domains (buying or connecting a domain is a money step, G5).
- Source: R3 #3; R10 JTBD 2.

### TR2. Contact email and a contact page (blocker)
- Why: shoppers, payment providers and sales channels expect a way to reach the store.
- Detect: A/B/C `Q1` `contactEmail`; `Q5` pages with a handle or title like "contact"; `Q6` footer or main menu link to it. D: `/pages/contact`, footer links.
- Pass: ok = a real contact email and a contact page linked from the footer or menu. warn = one of the two, or the email is a placeholder (preview stores use an address ending in `@previewstore.invalid`). bad = neither.
- Severity: blocker (8).
- Fix: email: merchant, Settings > Store details. Page: auto (A) or draft (B/C) a contact page plus a footer link, after a yes. D/E: Sidekick prompt "Create a Contact page with a contact form and add it to my footer menu."
- Source: R3 #4.

### TR3. Business email, not free webmail
- Why: a gmail or hotmail contact address is one of the most cited "looks like a scam" signs.
- Detect: A/B/C `Q1` `contactEmail` and `email`. D: emails shown on the contact page or footer.
- Pass: ok = the domain matches the store domain or is a business domain. warn = free webmail (gmail, yahoo, hotmail, outlook, icloud, proton and similar). na = no custom domain yet (fix TR1 first).
- Severity: medium (3).
- Fix: merchant, set up an address on the store's own domain with their domain or email provider, then Settings > Store details.
- Source: new, R10 JTBD 2 (Community 707119).

### TR4. Product reviews shown on product pages
- Why: shoppers look for other buyers' experiences before trusting a new store.
- Detect: T grep for review app blocks or snippets with whole words only (`grep -rniwE "reviews?|rating|judgeme|stamped|loox|yotpo|okendo" templates blocks snippets sections`; a plain `review` also matches `preview_image`) and read each hit in context; D: product page HTML for a reviews widget or `aggregateRating` in JSON-LD. H if unclear.
- Pass: ok = a reviews widget on product pages. warn = no widget yet. Note "reviews come after first orders" when the store has no orders.
- Severity: medium (3).
- Fix: merchant installs a reviews app of their choice from the Shopify App Store. Never write, import or "improve" reviews, and never show reviews from another store or marketplace as your own (G7).
- Source: R3 #49; R10 JTBD 2.

### TR5. No fake urgency or fake social proof (blocker)
- Why: fake countdown timers, invented stock counts and invented reviews break consumer law in many places and the Theme Store rules.
- Detect: T (grep only `templates`, `snippets`, `blocks` and `sections`, see Q8, then read each hit in context; `assets` and `locales` match on library code and unused strings) and D: search for timers that reset, "only N left" text not tied to real inventory, "N people are viewing", "sold in the last N hours" pop-ups, review widgets showing reviews on a store with no orders. H: ask the merchant whether each one is real.
- Pass: ok = none, or each one is real (a real deadline, real stock read from inventory, real reviews). bad = any that is not real.
- Severity: blocker (8).
- Fix: auto (A) remove the theme block after a yes and a before/after screenshot; otherwise merchant switches it off in the app or theme editor (Online Store > Themes > Customize).
- Source: R3 #50; G7, G8.

### TR6. Social links, trust badges, announcement bar
- Why: small cues that a real business is behind the store.
- Detect: T: `settings_data.json` social link settings, announcement bar block; D: footer and header HTML.
- Pass: ok = social links that work and an announcement bar or header message with a true statement (for example real shipping terms). warn = missing. A badge that claims something untrue (a fake "secure" seal, an award the store never won) counts under TR5.
- Severity: low (1).
- Fix: auto (A) theme setting after a yes; Sidekick or Online Store > Themes > Customize.
- Source: R3 #51.

### TR7. Not the default "unstyled" look
- Why: "if your site is primarily arial or times then it comes off as default and amateur" (https://www.reddit.com/r/shopify/comments/1ticr2x/, checked 2026-12).
- Detect: T: grep `config/settings_data.json` for font settings (keys usually contain `font`; exact names differ per theme). If its `current` block is empty (`{}`) or has no font keys, the theme runs on its defaults: read the `default` of each font setting in `config/settings_schema.json` instead. Look for system fonts such as Arial, Helvetica, Times or plain `serif` / `sans-serif`. D: `font-family` in the page CSS. Add a screenshot and let the merchant judge.
- Pass: ok = a chosen font pairing. warn = body and headings in Arial, Times or a bare system font. This is a judgment call, not a platform rule.
- Severity: low (1).
- Fix: hand to the `store-redesign` skill, or Online Store > Themes > Customize > Theme settings > Typography.
- Source: new, R10 JTBD 2.

### TR8. Own words and own photos, not pasted supplier content
- Why: supplier text pasted word for word and generic AI filler read as a copied store ("Your website looks like AI slop", https://www.reddit.com/r/ecommerce/comments/1x3blvs/, checked 2026-12).
- Detect: A/B/C `Q2` `descriptionHtml`; D: product HTML. Look for: identical paragraphs across products; supplier phrases ("100% brand new and high quality", "Package included:", "Note: due to the light and screen difference", machine-translated size charts); images or links hosted on supplier domains (for example `alicdn.com`); filler with no product facts. H: ask whether photos are their own or the supplier's. Also look at each photo: flag one that shows a different product from the title (for example a wood-wick jar on a cotton-wick candle page), and make sure alt text describes what the photo really shows, never what the product is supposed to look like.
- Pass: ok = descriptions written for this store with concrete facts, at least some own photos. warn = some products with supplier text. bad = most products.
- Severity: high (5).
- Fix: hand the rewrites to `product-page-optimizer`, which writes only from facts the merchant confirms (material, size, what is in the box, care), one product at a time, each shown as a diff. The merchant can edit or reject any AI text. Real photos are the merchant's job; `product-photos` plans the shot list. "Too polished can read as fake just as easily as too rough" (https://www.reddit.com/r/ecommerce/comments/1vo1wv0/): keep the tone plain.
- Source: new, R10 JTBD 2; G7.

### TR9. Where orders ship from is stated
- Why: shoppers want to know delivery time and whether customs fees may apply ("make it clear you are shipping from the US", https://www.reddit.com/r/ecommerce/comments/1x3blvs/).
- Detect: shipping policy (`Q9` on B/C, `/policies/shipping-policy` on D, H on A), product pages, FAQ page (`Q5`). Search for "ships from", "dispatched from", a country name, delivery times.
- Pass: ok = ship-from country or region and delivery time stated in the shipping policy or on product pages. warn = only one of the two, or only in the policy. bad = neither.
- Severity: medium (3).
- Fix: draft one plain sentence from the merchant's real answer, after a yes. Never state a ship-from country or time the merchant has not confirmed.
- Source: new, R10 JTBD 2.

### TR10. About page
- Why: a short, true story of who runs the store is a strong trust cue for a new brand.
- Detect: A/B/C `Q5` pages with handle or title like "about", "our story"; `Q6` menu link. D: `/pages/about` and footer links.
- Pass: ok = published about page linked from the menu or footer. warn = exists but not linked, or only a template placeholder. bad = none.
- Severity: medium (3).
- Fix: draft from the merchant's own answers (who, where, why). Never invent a founder, a story, a team or numbers (G7). auto (A) create the page after a yes; Sidekick prompt otherwise.
- Source: new, R10 JTBD 2.

### TR11. No unrealistic or health claims (blocker)
- Why: claims to cure, treat, slim or guarantee results put the store, its ads and its payment account at risk.
- Detect: scan product descriptions, SEO fields, page bodies and image alt text (`Q2`, `Q5`; D: page text) for "cure", "treat", "heal", "prevent", "detox", "lose weight", "burn fat", "anti-aging", "clinically proven", "FDA approved", "doctor recommended", "guaranteed results", "100% effective", "miracle". H: confirm each hit in context.
- Pass: ok = none, or each claim is backed by evidence the merchant can show. bad = any claim held for human review under G7.
- Severity: blocker (8).
- Fix: merchant removes or substantiates. The agent may draft a softer, factual alternative per item, but never publishes health claims (G7). Not legal advice.
- Source: new, G7; R10 JTBD 9 (store shutdowns and payout holds).

## LG. Legal and policies

`Q9` (`shopPolicies`) needs the `read_legal_policies` scope. On the Shopify MCP preview store this scope was denied (verified 2026-12-20), so on A ask the merchant or have them open Settings > Policies. On D, fetch the public policy pages.

### LG1. Refund and return policy (blocker)
- Why: required by sales channels and AI shopping channels, and the first thing a cautious shopper checks.
- Detect: B/C `Q9` type `REFUND_POLICY`; D `/policies/refund-policy`; A: H.
- Pass: ok = present with real terms (return window, condition, who pays return shipping). warn = present but under about 300 characters of text (judgment, not a platform figure) or still template text with placeholders. bad = missing.
- Severity: blocker (8).
- Fix: draft for approval, item by item, with "not legal advice". Settings > Policies offers templates to start from (verify before relying on this). On B/C, writing uses `shopPolicyUpdate` only after a per-item yes; on A it may be scope-blocked.
- Source: R3 #5.

### LG2. Privacy policy (blocker)
- Why: a legal requirement in most places and required by AI shopping channels.
- Detect: as LG1, type `PRIVACY_POLICY`, `/policies/privacy-policy`.
- Pass: ok = present. bad = missing.
- Severity: blocker (8).
- Fix: as LG1.
- Source: R3 #6.

### LG3. Terms of service (blocker)
- Why: required by AI shopping channels; sets the rules of sale.
- Detect: as LG1, type `TERMS_OF_SERVICE`, `/policies/terms-of-service`.
- Pass: ok = present. bad = missing.
- Severity: blocker (8).
- Fix: as LG1.
- Source: R3 #7.

### LG4. Shipping policy with times and costs
- Why: shoppers and Google expect delivery times and costs before checkout.
- Detect: as LG1, type `SHIPPING_POLICY`, `/policies/shipping-policy`.
- Pass: ok = present and mentions delivery times and costs. warn = present but missing times or costs. bad = missing.
- Severity: high (5).
- Fix: draft from the merchant's real rates (Settings > Shipping and delivery) and real handling time. Per-item yes.
- Source: R3 #8.

### LG5. Policies linked in the footer
- Why: a policy nobody can find does not build trust.
- Detect: A/B/C `Q6` footer menu items whose `url` contains `/policies/`; D: footer links on the home page.
- Pass: ok = refund, privacy, terms and shipping all linked. warn = some linked. bad = none linked.
- Severity: high (5).
- Fix: auto (A) add menu items after a yes (look up `menuUpdate` with `graphql_schema` first); otherwise Content > Menus > Footer menu, or a Sidekick prompt.
- Source: R3 #9.

### LG6. Marketing consent at checkout decided
- Why: collecting email and SMS consent at checkout is how a store legally builds a list.
- Detect: A/B/C `Q1` `marketingSmsConsentEnabledAtCheckout`; H for email consent (Settings > Checkout > Marketing options).
- Pass: ok = the merchant has made a choice for email and SMS. warn = not reviewed. This is a decision, not a right answer.
- Severity: low (1).
- Fix: merchant, Settings > Checkout. Consent rules: G6. Not legal advice.
- Source: R3 #58.

## PY. Checkout and payments readiness

### PY1. Store not password protected (blocker)
- Why: a password page hides the store from shoppers, Google and AI channels.
- Detect: D: the home page loads without redirecting to `/password`. B/C: fetch the public URL if you can, otherwise H (Online Store > Preferences > Password protection). A: `na` with the note "preview stores stay password-locked until saved; re-check after saving". Removing the password needs a paid plan (R3).
- Pass: ok = home page returns the store. bad = redirects to `/password`.
- Severity: blocker (8). Not counted on A.
- Fix: merchant, Online Store > Preferences (needs a paid plan; G5, the agent does not change the plan).
- Source: R3 #1.

### PY2. No outstanding setup steps
- Why: Shopify's own readiness flag.
- Detect: A/B/C `Q1` `setupRequired`; also list `alerts { description action { title url } }`.
- Pass: ok = `false` and no alerts. warn = alerts present. bad = `true`.
- Severity: medium (3).
- Fix: merchant follows the setup tasks on the admin Home page; Sidekick can walk through them.
- Source: R3 #2.

### PY3. A payment provider is active (blocker)
- Why: no payments, no sales.
- Detect: A/B/C `Q1` `paymentSettings { supportedDigitalWallets }` is only a partial signal; there is no reliable read for "a provider is active". H: the merchant confirms in Settings > Payments. D: H, or the checkout walk-through in sales-funnel-doctor.
- Pass: ok = the merchant confirms an active provider. bad = none. unknown until confirmed.
- Severity: blocker (8).
- Fix: merchant only (payments are blocked for agents, G5): Settings > Payments.
- Source: R3 #10.

### PY4. Express checkout buttons on product and cart
- Why: wallet buttons (Shop Pay, Apple Pay, Google Pay, PayPal) remove form filling on phones.
- Detect: T grep for `payment_button` and `dynamic_checkout` (setting names vary by theme; verify in your theme); D: product page HTML for the dynamic checkout button container. `Q1` `supportedDigitalWallets` shows which wallets Shopify supports for the store.
- Pass: ok = present on product pages and cart. warn = on one of the two. bad = none.
- Severity: medium (3).
- Fix: auto (A) theme setting after a yes; otherwise Online Store > Themes > Customize > product template.
- Source: R3 #11.

## SH. Shipping and tax

### SH1. Ships to the countries the store sells to (blocker)
- Why: if no shipping zone covers a shopper's country, checkout stops at the shipping step.
- Detect: A/B/C `Q1` `shipsToCountries`, `countriesInShippingZones { countryCodes includeRestOfWorld }`, and `features { marketDrivenShipping }` (see Q1 notes). If `marketDrivenShipping` is true, the store uses shipping options by market: the zones and rates in shipping profiles are ignored at checkout, so the zone list may not show what checkout really offers. Then do not grade from zones: mark `unknown`, ask the merchant what Markets > the market > Shipping shows, or hand off to `shipping-setup`, which reads market shipping options. D: H.
- Pass: ok = at least one zone (or market shipping option) with rates, covering every country the merchant markets to. warn = rates exist but miss a target country. bad = ships nowhere.
- Severity: blocker (8).
- Fix: `shipping-setup` (rates, zones or market shipping options; `international-selling` for new countries). The merchant approves every rate.
- Source: R3 #12; `shipping-setup` (shipping options by market, run on a preview store 2026-12-21).

### SH2. Taxes reviewed
- Why: tax registration is the merchant's legal duty; wrong settings surprise shoppers at checkout.
- Detect: A/B/C `Q1` `taxesIncluded`, `taxShipping` as evidence only. H: the merchant confirms they reviewed Settings > Taxes and duties.
- Pass: ok = merchant confirms. unknown until then.
- Severity: medium (3).
- Fix: merchant only (taxes are blocked for agents, G5). Suggest a local tax advisor. Not legal or tax advice.
- Source: R3 #13.

## PD. Product data quality

All PD checks read `Q2` (active products, paged). Report counts ("4 of 12 products"), list the worst items, never paste customer data.

### PD1. No active variant priced at 0 (blocker)
- Why: a zero price is either a mistake that gives stock away or a listing channels reject.
- Detect: `Q2` `variants.price` equal to 0 on active products. D: `/products.json` variant prices.
- Pass: ok = none. bad = any (list them).
- Severity: blocker (8).
- Fix: `pricing-strategy` works out each price with the merchant (price changes need a yes, G8). Free samples belong in a discount (`offers-and-discounts`), not a 0 price.
- Source: R3 #14.

### PD2. Description length
- Why: thin descriptions leave shoppers and AI answers with nothing to go on.
- Detect: `Q2` `descriptionHtml` with tags stripped; count characters.
- Pass: ok = 300 characters or more. warn = 80 to 299. bad = under 80. (Thresholds from R3: judgment, not a platform figure.)
- Severity: high (5).
- Fix: draft from verified facts only (existing description, options, metafields, what the merchant tells you). Never add materials, sizes, results or certifications that are not in the source. One diff per product; per-item yes for anything that states a spec.
- Source: R3 #18.

### PD3. Description has structure
- Why: headings and lists make specs easy to scan for people and to extract for AI.
- Detect: `descriptionHtml` contains `<h2>`, `<h3>`, `<ul>` or `<ol>`.
- Pass: ok = at least one heading or list. warn = plain paragraphs only.
- Severity: low (1).
- Fix: draft (restructure existing facts only).
- Source: R3 #19.

### PD4. Product type and standard category set
- Why: the category drives Google product category, tax hints and AI catalog matching.
- Detect: `Q2` `productType` and `category { id fullName }`.
- Pass: ok = both set on every active product. warn = category missing on some. bad = missing on most.
- Severity: medium (3).
- Fix: auto (A) `productUpdate` with `category` set to the id after a yes; Sidekick otherwise. Find the id with `query { taxonomy { categories(first: 10, search: "<product type>") { nodes { id fullName isLeaf } } } }` and pick the most specific match where `isLeaf` is true (for a candle: `Home & Garden > Decor > Home Fragrances > Candles`).
- Source: R3 #20.

### PD5. Vendor or brand set
- Why: Google uses it as the `brand` attribute.
- Detect: `Q2` `vendor`.
- Pass: ok = set, and the real brand when reselling another brand. warn = empty, or the store name on products the store did not make.
- Severity: low (1).
- Fix: auto (A) `productUpdate` after a yes; draft otherwise.
- Source: R3 #21.

### PD6. Barcodes (GTIN) on variants
- Why: Google strongly recommends GTINs for branded goods.
- Detect: `Q2` `barcodes(first: 5) { nodes { type value } }` per variant. The old `barcode` field is deprecated and the Shopify MCP refuses queries that use it (verified 2026-12-20).
- Pass: ok = every variant of branded resale goods has a barcode, or the merchant confirms the products are their own make (then `na` for those). warn = some. bad = none on branded resale goods.
- Severity: medium (3).
- Fix: draft, the merchant supplies real codes. Never invent or "generate" a barcode.
- Source: R3 #22.

### PD7. Variant options have real names
- Why: an option called "Title" with values like "Default Title" confuses shoppers and Google variant grouping.
- Detect: `Q2` products where `hasOnlyDefaultVariant` is false and an option is named "Title" or values are meaningless.
- Pass: ok = real names ("Size", "Color"). bad = any product with real variants under a placeholder name.
- Severity: medium (3).
- Fix: auto (A) after a yes (rename the option; look the mutation up with `graphql_schema` first); B: connector "rename options".
- Source: R3 #23.

### PD8. Variant links open the right variant
- Why: ads and AI agents link to `?variant=<id>`; the page must show that variant.
- Detect: D: open `/products/<handle>?variant=<id>` for a non-default variant and confirm the selected option. A: `theme_screenshot` of that path.
- Pass: ok = the selected option matches. bad = it shows the first variant.
- Severity: low (1).
- Fix: theme fix (A, after a yes) or report to the theme developer.
- Source: R3 #24.

### PD9. No active product fully sold out with no restock path
- Why: a sold-out product left active is a dead end for shoppers, ads and AI agents.
- Detect: `Q2`. A product counts as sold out only when `tracksInventory` is true AND every variant has `availableForSale` false. Do not rely on the search filter `inventory_total:<=0` alone: it also returns products that do not track stock and are still buyable (verified 2026-12-20). D: `/products/<handle>.js` `available` false.
- Pass: ok = none, or each sold-out product offers a restock path (back-in-stock signup or a clear restock date). warn = some with no path. bad = most of the catalog.
- Severity: high (5).
- Fix: list the products and hand off to `inventory-and-preorders`, which decides per product with the merchant: keep the page with a back-in-stock signup, take honest preorders with a real ship date, or retire it. Do not change `inventoryPolicy` or status from the audit. Pause ads on these products (`paid-ads-builder`).
  - If you name an app here, follow the app rules and disclosure in `inventory-and-preorders` Step 6. Never put an app name in a Sidekick prompt.
- Source: R3 #25.

### PD10. Sold-out variants offer back-in-stock or preorder
- Why: a shopper who wanted a sold-out size has no way to say so.
- Detect: D or T: on a sold-out variant, look for a signup form or button ("Notify me", "Email me when available", "Preorder"). na if nothing is sold out.
- Pass: ok = every sold-out variant shows one. warn = some. bad = none.
- Severity: medium (3).
- Fix: hand off to `inventory-and-preorders` (same app rules as PD9). Installing any app is the merchant's choice and needs a yes.
- Source: R3 #26.

### PD11. Honest compare-at ("was") prices
- Why: a "was" price that is lower than the price, or was never really charged, misleads shoppers and breaks pricing law in many places.
- Detect: `Q2` `compareAtPrice` versus `price`. H: ask whether each "was" price was really charged (US: for a reasonably substantial, recent period; EU: the lowest price of the last 30 days, G8).
- Pass: ok = empty, or above the price and confirmed real. bad = at or below the price, or not confirmed real.
- Severity: high (5).
- Fix: list them and hand off to `pricing-strategy`; clearing or changing a "was" price needs a yes (G8). Not legal advice.
- Source: R3 #27; G8.

### PD12. Menus link only to live products and pages
- Why: a menu link to a draft or unpublished item is a dead click.
- Detect: `Q6` menu items with a `resourceId`; check each product or page status (`Q2`, `Q5` `isPublished`). D: follow menu links, look for 404.
- Pass: ok = none broken. bad = any.
- Severity: medium (3).
- Fix: auto (A) after a yes, or Content > Menus.
- Source: R3 #28.

## IM. Images

### IM1. Every active product has an image
- Why: products without images are not eligible for most channels and rarely sell.
- Detect: `Q2` `mediaCount { count }`. The search filter `media_type:none` is not a valid field (it returns a search warning, verified 2026-12-20), so count per product.
- Pass: ok = 100% have at least one image. bad = any without.
- Severity: high (5).
- Fix: merchant adds real photos; `product-photos` writes the shot list and the image fix list. AI tools may change the setting of a photo, never the product itself (G7).
- Source: R3 #15.

### IM2. Three or more images per product
- Why: shoppers want to see the product from several angles, in use, and at real size.
- Detect: `mediaCount.count`.
- Pass: ok = 3 or more. warn = 1 or 2. (Threshold from R3: judgment, not a platform figure.)
- Severity: medium (3).
- Fix: merchant shoots them; `product-photos` plans which shots each product needs.
- Source: R3 #16.

### IM3. Image alt text
- Why: screen readers and image search depend on it.
- Detect: `Q2` `media.nodes.alt`; report the share of images with empty alt.
- Pass: ok = 100%. warn = 50% to 99%. bad = under 50%. (Judgment, not a platform figure.)
- Severity: medium (3).
- Fix: auto (A) `fileUpdate(files: [{id, alt}])` with the MediaImage id, after one batch yes with item opt-out. Alt text says what the image shows plus the product name, nothing more (no claims, no keyword stuffing). Sidekick otherwise.
- Source: R3 #17.

## SE. SEO and structured data

### SE1. SEO title per product
- Why: it is the clickable line in search results.
- Detect: `Q2` `seo.title`. If empty, Shopify falls back to the product title.
- Pass: ok = set, unique across products, about 60 characters or less (judgment, not a platform figure). warn = empty (fallback in use) or too long. bad = duplicates across products.
- Severity: medium (3).
- Fix: auto (A) `productUpdate` `seo.title` after a yes; draft otherwise.
- Source: R3 #29.

### SE2. Meta description per product
- Why: the text under the title in search results.
- Detect: `Q2` `seo.description`.
- Pass: ok = 50 to 160 characters (judgment, not a platform figure). warn = empty or out of range.
- Severity: low (1).
- Fix: as SE1, written from the product's real facts.
- Source: R3 #30.

### SE3. Home page meta description
- Why: what search engines show for the store itself.
- Detect: A/B/C `Q1` `description`; D: `<meta name="description">` on `/`.
- Pass: ok = present. warn = empty.
- Severity: low (1).
- Fix: merchant or Sidekick, Online Store > Preferences.
- Source: R3 #31.

### SE4. Canonical tag
- Why: tells search engines which URL is the original.
- Detect: T grep `canonical` in `snippets/` and `layout/`; D: `<link rel="canonical">`.
- Pass: ok = present and pointing to the page itself.
- Severity: low (1).
- Fix: theme (A, after a yes).
- Source: R3 #32.

### SE5. Exactly one H1 per page
- Detect: D: count `<h1>` on home, product and collection pages. T: grep templates, blocks, snippets and sections for `<h1` and `tag: 'h1'` (themes often pass the heading tag to a snippet); skip hits inside doc comments such as `@example` blocks. On A the store is password-locked, so use `theme_screenshot` of each page to see which headings render. A visually hidden (`sr-only`) H1 counts as one H1.
- Pass: ok = 1. warn = 0 or more than 1.
- Severity: low (1).
- Fix: theme (A, after a yes).
- Source: R3 #33.

### SE6. Not hidden from search engines
- Why: a stray `noindex` removes pages from Google.
- Detect: D: `<meta name="robots" content="noindex">` or an `X-Robots-Tag` header on home and product pages. T: grep `noindex`.
- Pass: ok = none on home, product and collection pages. bad = present.
- Severity: high (5).
- Fix: theme or app setting (A after a yes; merchant otherwise).
- Source: R3 #34.

### SE7. sitemap.xml and robots.txt reachable
- Detect: D: `/sitemap.xml` and `/robots.txt` return 200. A: `na` (locked preview).
- Pass: ok = both 200.
- Severity: low (1).
- Fix: Shopify manages these; if missing, the password is probably on (PY1).
- Source: R3 #35.

### SE8. Page language set
- Detect: T: `layout/theme.liquid` has `<html lang="{{ request.locale.iso_code }}">` or similar; D: `<html lang>`. If the store sells in several languages, check hreflang links too.
- Pass: ok = present.
- Severity: low (1).
- Fix: theme (A, after a yes).
- Source: R3 #36.

### SE9. Product structured data (JSON-LD)
- Why: search engines and AI agents read price, availability and images from it.
- Detect: T: grep `structured_data` (many current themes output `{{ product | structured_data }}`); D: parse `<script type="application/ld+json">` for `Product` or `ProductGroup` with `offers.price`, `availability`, `image`.
- Pass: ok = present and the values match the page. warn = present but missing price or availability. bad = none.
- Severity: medium (3).
- Fix: theme (A, after a yes).
- Source: R3 #37.

### SE10. Organization or WebSite structured data on home
- Detect: as SE9, on `/`.
- Pass: ok = present. warn = missing.
- Severity: low (1).
- Fix: theme (A, after a yes).
- Source: R3 #38.

## AG. Agent readiness (AI shopping channels)

Shopify's own Agentic channel (Sales channels > Agentic) and its Catalog preview are the authority here; these checks only summarise. For the full per-product listing checks and fixes, hand off to `ai-shopping-visibility` (its `references/listing-checks.md` has the fuller, sourced per-product detail).

### AG1. Basic catalog eligibility
- Why: Shopify Catalog, which feeds the AI shopping channels, lists products only when the basics are present.
- Detect: derived from IM1, PD1, LG1, LG2, LG3 plus a title on every active product. Also PD4: Catalog leaves out products it classifies as Uncategorized, and some categories (for example alcohol, tobacco and vaping, weapons and ammunition, adult content; full list in `ai-shopping-visibility` AV4) are excluded entirely.
- Pass: ok = all met. warn = products with no category (at risk of Uncategorized). bad = any basic missing (name which).
- Severity: high (5).
- Fix: fix the underlying checks; `ai-shopping-visibility` for the rest. Excluded categories cannot be fixed with data: tell the merchant plainly.
- Source: R3 #39; https://help.shopify.com/en/manual/shopify-catalog/requirements and https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts (both checked 2026-12).

### AG2. Sells direct to consumers
- Detect: H. Catalog leaves out B2B-only products, and a B2B-only store gets an ineligibility message in Sales channels > Agentic.
- Pass: ok = sells to consumers. na = B2B by choice.
- Severity: low (1).
- Fix: merchant.
- Source: R3 #40; Catalog requirements page above (checked 2026-12).

### AG3. Sells to the countries the AI channels need (only if those channels are a target)
- Why: ChatGPT and Microsoft Copilot need the store to sell to US customers (the store itself can be based anywhere). Google AI Mode and Gemini are different: only their agentic checkout is limited, rolling out to shoppers in the US, Canada and Australia. Shoppers elsewhere can still discover the products through Google Merchant Center and are sent to the online store to pay.
- Detect: `Q1` `shipsToCountries` contains `US` for ChatGPT and Copilot. For Google, check that the store sells to the countries it targets and that products reach Merchant Center (MC3); `US`, `CA` or `AU` matters only for agentic checkout in the chat. On a store with shipping options by market, see SH1.
- Pass: ok = covers the channels the merchant wants. warn = Google is a target but the store sells to none of US, CA or AU (discovery still works; no agentic checkout). na = the merchant does not target those channels.
- Severity: low (1).
- Fix: merchant; `shipping-setup` and `international-selling`.
- Source: R3 #41; https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt and https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google (both checked 2026-12).

### AG4. Agentic channel status
- Why: the Agentic channel is active by default for eligible stores; the merchant does not need to turn it on. It needs Catalog-eligible products and the Terms of service, Privacy policy and Return and refund policy filled in under Settings > Policies.
- Detect: H: the merchant opens Sales channels > Agentic and reads the status message next to Shopify Catalog. Do not look for it in `Q4` publications: it is managed in Sales channels > Agentic, not in that list.
- Pass: ok = active, no ineligibility message. warn = a message (quote it). unknown until the merchant looks.
- Severity: medium (3).
- Fix: merchant fixes what the message names (accepting channel terms is a human step); `ai-shopping-visibility`.
- Source: R3 #42; https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts (checked 2026-12-21).

### AG5. No products rejected or needing action on a channel
- Detect: H: the merchant opens Sales channels > Google & YouTube and Sales channels > Agentic and reads the product status lists. Do not trust the search filter `product_publication_status:<app id>-rejected` or `-needs_action`: on the test store it was silently ignored and returned every product, even for a made-up app id (verified 2026-12-20).
- Pass: ok = none. warn = some, with the reasons the channel gives. unknown until the merchant looks.
- Severity: medium (3).
- Fix: fix what the channel names.
- Source: R3 #43.

### AG6. Products that cannot use direct checkout are known
- Why: bundles, made-to-order personalised items and subscription-only products may be excluded from AI direct checkout (verify before relying on this).
- Detect: `Q2` `requiresSellingPlan` true (subscription only); H for bundles and personalised items.
- Pass: report-only. ok = listed for the merchant. na = none.
- Severity: low (1).
- Fix: none needed; set expectations.
- Source: R3 #44.

### AG7. llms.txt and agents.md
- Why: Shopify serves `/agents.md`, `/llms.txt` and `/llms-full.txt` for every store automatically, with the same content, and says no third-party app is needed.
- Detect: D: fetch `/agents.md` and `/llms.txt` on the primary domain. T: `ls templates` for a custom `agents.md.liquid`, `llms.txt.liquid` or `llms-full.txt.liquid` that overrides the default. A: `na` (locked preview).
- Pass: report-only. ok = served (default or an up-to-date custom template). warn = a custom template that is out of date.
- Severity: low (1).
- Fix: none required. Never recommend an app or a custom file for this; an advanced custom template is `ai-shopping-visibility`'s call.
- Source: R3 #45; https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products and https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid (checked 2026-12, as cited in `ai-shopping-visibility`).

## MC. Google Merchant Center and AI-channel product data

### MC1. Required product attributes present
- Why: Google requires id, title, description, link, image link, availability and price for every item.
- Detect: derived from `Q2`: title, description (PD2), a product URL (`onlineStoreUrl`; on a locked preview store use `onlineStorePreviewUrl`), an image (IM1), price (PD1), availability.
- Pass: ok = 100% of active products. bad = any missing.
- Severity: medium (3).
- Fix: fix the underlying checks.
- Source: R3 #46; https://support.google.com/merchants/answer/7052112 (checked 2026-12).

### MC2. Conditional attributes
- Why: brand plus GTIN (or MPN), condition for used goods, and variant grouping help listings get approved and matched.
- Detect: derived: PD5 vendor, PD6 barcodes, PD7 option names; H for condition (used or refurbished).
- Pass: ok = met for the products they apply to. warn = partly.
- Severity: medium (3).
- Fix: fix the underlying checks; `google-shopping-feed` for brand, GTIN and `identifier_exists` rules.
- Source: R3 #47; Google product data specification (link above).

### MC3. Google & YouTube channel connected
- Detect: `Q4`: "Google & YouTube" appears in publications when installed; it was absent on the test store, where it was not installed. H: the merchant confirms Merchant Center is linked and product sync is on.
- Pass: ok = installed and linked. warn = not installed.
- Severity: medium (3).
- Fix: merchant installs the free channel; account creation and verification with Google are human steps. `google-shopping-feed` walks through setup and fixes disapprovals.
- Source: R3 #48; https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements (checked 2026-12).

## CV. Conversion elements

### CV1. Basic shopping tools
- Detect: D or T: search, cart, quantity input, breadcrumbs or a clear back path, related products, colour swatches where colours exist.
- Pass: ok = present. warn = two or more missing.
- Severity: low (1).
- Fix: auto (A) theme settings after a yes; Online Store > Themes > Customize. Bigger layout changes: `store-redesign`; where shoppers drop off: `sales-funnel-doctor`.
- Source: R3 #52.

### CV2. Email signup and Shop follow
- Detect: D or T: newsletter form (footer or popup), Shop "Follow" button.
- Pass: ok = a signup form. warn = none.
- Severity: low (1).
- Fix: theme setting; signup and automated emails via `lifecycle-flows`, one-off sends via `email-campaigns`. Consent rules: G6.
- Source: R3 #53.

## SP. Speed

PageSpeed Insights (PSI) runs only on public URLs, so on a locked preview store these checks are `na` until the store is saved. Always run 3 times per URL and strategy and keep the median (see [before-after.md](before-after.md)).

### SP1. Mobile performance score
- Detect: D: PSI mobile for home, one product and one collection page.
- Pass: ok = median 60 or more. warn = 40 to 59. bad = under 40. 60 is the average bar Shopify sets for themes in its Theme Store, not a rule for stores (https://shopify.dev/docs/storefronts/themes/store/requirements, checked 2026-12); the 40 line is judgment, not a platform figure.
- Severity: medium (3).
- Fix: hand off to `store-speed-check`, which finds the causes (images, apps, fonts, scripts) and proves the change with before/after runs. Theme edits only after a yes.
- Source: R3 #54.

### SP2. Third-party scripts and app bloat
- Detect: D: count external script hosts in the home page HTML; PSI "reduce unused JavaScript" and "third-party" audits. H: list of installed apps.
- Pass: report-only with counts. warn = apps the merchant no longer uses still load scripts.
- Severity: low (1).
- Fix: merchant uninstalls unused apps (app changes need a yes); `store-speed-check` lists leftover app code.
- Source: R3 #55.

## AX. Accessibility

### AX1. Accessibility basics
- Detect: D: PSI accessibility score (median of the same 3 runs); T or D: inputs with labels, text contrast, tap targets.
- Pass: ok = 90 or more. warn = 75 to 89. bad = under 75. 90 is a Theme Store bar for themes (same source as SP1); the 75 line is judgment, not a platform figure.
- Severity: medium (3).
- Fix: partial, theme edits (A after a yes) or `store-redesign`; `policies-and-compliance` covers the accessibility basics as a legal topic (not legal advice).
- Source: R3 #56.

## TK. Tracking

### TK1. Measurement in place
- Why: without it, nobody can tell which channel sells.
- Detect: `Q4` publications and installed channels (Facebook & Instagram, Google & YouTube, TikTok); D: page source for pixel scripts. Do not use `webPixel` for this: it needs the `read_pixels` scope and only returns the calling app's own pixel (verified 2026-12-20). H: the merchant checks Settings > Customer events.
- Pass: ok = at least Shopify Analytics plus one channel pixel where the merchant advertises. warn = advertising with no pixel. na = no ads planned.
- Severity: medium (3).
- Fix: merchant connects the channel apps; `tracking-and-analytics` runs the measurement check and a test order.
- Source: R3 #57.

---

## Map to R3

| R3 # | ID | R3 # | ID | R3 # | ID |
|---|---|---|---|---|---|
| 1 | PY1 | 21 | PD5 | 41 | AG3 |
| 2 | PY2 | 22 | PD6 | 42 | AG4 |
| 3 | TR1 | 23 | PD7 | 43 | AG5 |
| 4 | TR2 | 24 | PD8 | 44 | AG6 |
| 5 | LG1 | 25 | PD9 | 45 | AG7 |
| 6 | LG2 | 26 | PD10 | 46 | MC1 |
| 7 | LG3 | 27 | PD11 | 47 | MC2 |
| 8 | LG4 | 28 | PD12 | 48 | MC3 |
| 9 | LG5 | 29 | SE1 | 49 | TR4 |
| 10 | PY3 | 30 | SE2 | 50 | TR5 |
| 11 | PY4 | 31 | SE3 | 51 | TR6 |
| 12 | SH1 | 32 | SE4 | 52 | CV1 |
| 13 | SH2 | 33 | SE5 | 53 | CV2 |
| 14 | PD1 | 34 | SE6 | 54 | SP1 |
| 15 | IM1 | 35 | SE7 | 55 | SP2 |
| 16 | IM2 | 36 | SE8 | 56 | AX1 |
| 17 | IM3 | 37 | SE9 | 57 | TK1 |
| 18 | PD2 | 38 | SE10 | 58 | LG6 |
| 19 | PD3 | 39 | AG1 | new | TR3, TR7, TR8, TR9, TR10, TR11 |
| 20 | PD4 | 40 | AG2 | | |

## Sources

- Seller Starter research R3 (store audit) and R10 (merchant pains), 2026-12-20.
- Shop object: https://shopify.dev/docs/api/admin-graphql/latest/objects/Shop
- Products query: https://shopify.dev/docs/api/admin-graphql/latest/queries/products
- Theme Store requirements: https://shopify.dev/docs/storefronts/themes/store/requirements
- Google product data specification: https://support.google.com/merchants/answer/7052112
- Google & YouTube channel requirements: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements
- Shopify agentic shopping: https://www.shopify.com/blog/agentic-shopping
- Shopify agentic storefronts: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts (checked 2026-12-21), plus its `chatgpt`, `google` and `products` sub-pages
- Shopify Catalog requirements: https://help.shopify.com/en/manual/shopify-catalog/requirements
- agents.md template: https://shopify.dev/docs/storefronts/themes/architecture/templates/agents-md-liquid
- Shipping options by market (`ShopFeatures.marketDrivenShipping`): https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopFeatures
- Merchant threads: https://community.shopify.com/t/how-can-i-get-my-first-sales-for-my-shopify-store/707119 ; https://www.reddit.com/r/shopify/comments/1ticr2x/ ; https://www.reddit.com/r/ecommerce/comments/1x3blvs/ ; https://www.reddit.com/r/ecommerce/comments/1vo1wv0/
- Live schema checks against a Shopify MCP preview store, 2026-12-20.
