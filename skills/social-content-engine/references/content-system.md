# Content system

Templates `social-content-engine` uses to turn real product data into posts: pillars, the shoot repurposing map, hooks, captions, alt text, links, disclosure and reply drafts. Everything here is judgment unless a source is given. Shared rules: [guardrails.md](guardrails.md) (G7 claims, G8 pricing).

## 1. Pillars

Pick 3 to 5. Each pillar must come from something real in the store or the merchant's life.

| Pillar | Real input | Example post ideas |
|---|---|---|
| Product in use | Description, options, dimensions, materials | Hands using it; what fits inside; how it looks on a shelf |
| Made by / why we started | The merchant's own story | Workspace tour; packing an order; the first sketch |
| Questions answered | FAQ, size chart, shipping and return policy | "How does sizing run?" carousel quoting the size chart; "When will it arrive?" quoting the shipping policy |
| Proof | Reviews and creator posts used with permission | Screenshot of a real review with the customer's OK; a creator's post re-shared with permission |
| Stock moments | Live inventory, restock date, preorder setup | "Back in stock" after a real restock; "preorders open" only if set up |

No proof pillar until there is real, permissioned proof. Ask `reviews-and-social-proof` for it.

## 2. Shot list (per hero product)

1. Hero still on a plain background.
2. 3 detail close-ups (material, stitching, label, texture).
3. Scale shot (in a hand, next to a common object).
4. In use, 2 or 3 settings.
5. Every colour or option side by side (only options that are in stock).
6. Packing the order, with the real packaging.
7. The maker's hands at work (if the merchant makes it).
8. 3 to 5 vertical clips of 5 to 15 seconds: unboxing, in use, a detail pan, before and after only if the product truly does that.

Shoot vertical when in doubt; a vertical clip can be cropped for a square feed post more easily than the other way round (judgment). Photo technique belongs to `product-photos`.

## 3. Repurposing map

| One asset | Becomes |
|---|---|
| One in-use clip | Instagram Reel, TikTok (finished by the merchant), YouTube Short, video Pin. Same clip, caption rewritten per platform |
| Hero still + 3 details | Instagram carousel, 2 or 3 Pins (different titles and boards), Facebook post |
| Size chart or FAQ | Carousel, Pin, pinned comment answer, Story with a question sticker |
| Packing clip | Story, "behind the scenes" Reel or TikTok |
| A real review (with permission) | Quote card for feed and Pin, with the reviewer's first name or initials only as they agreed |
| A restock (when real) | Story plus one feed post on the day it happens |

Rule: one shot can feed several posts, but do not post the identical caption everywhere. Adapt length, tone and the call to action per platform.

## 4. Hook formulas (each tied to a source fact)

Write the source next to every hook. If there is no source fact, there is no hook.

| Formula | Example | Source fact needed |
|---|---|---|
| Show the job | "Everything this bag fits" | Dimensions or capacity in the description |
| Answer the question | "How does sizing run? Here is the chart" | Size chart |
| Show the making | "Each one is poured by hand" | The merchant confirms it is handmade |
| Name the detail | "Look at the seam on the inside" | A real detail visible in the shot |
| Compare honestly | "Small vs large, side by side" | Both options exist and are in stock |
| Real moment | "Back in stock today" | Restock happened today, stock is live |

Banned hooks unless proven today: "selling fast", "almost gone", "only X left", "best seller", "customers love", "viral", "#1", any number of sales or reviews, "was $X".

## 5. Caption template

```
Only if gifted, paid or affiliate: "Ad" first, plus the platform label switched on
Hook line (source: <fact>)
1 to 3 short lines of real detail from the product page
One clear next step: "Link in bio" / "Tap the link" / "Shop the size you need"
Link: https://<store>/products/<handle>?utm_source=<platform>&utm_medium=social&utm_campaign=<yyyy-mm>-<topic>
A few relevant hashtags (check current platform guidance)
```

UTM values: `utm_source` is the platform in lower case (`instagram`, `tiktok`, `pinterest`, `facebook`, `youtube`), `utm_medium=social` (YouTube descriptions use `utm_medium=video`), `utm_campaign` is `<yyyy-mm>-<topic>`, lowercase with hyphens (for example `2027-01-week1` or `2027-02-restock-olive`). Platforms that only allow a bio link: put the UTM on the bio link with `utm_content=bio-link` and change `utm_campaign` per month. The convention and UTM reporting belong to `tracking-and-analytics` (`references/utm-conventions.md`).

## 6. Claims check (run on every post before showing it)

- Every claim traces to the product page, the store's policies, or something the merchant confirmed. Write the source.
- No invented reviews, ratings, results, testimonials or customer quotes. No AI faces posing as customers (G7).
- No numbers that are not real today: sales, followers, stock counts, ratings.
- Scarcity and urgency only when true today, and re-checked the day before posting (G8).
- "Was" prices and "X% off" only when G8 allows it (real previous price, EU 30-day lowest price rule).
- Hold for the merchant's review: health, disease, "cure", weight-loss, appearance-change and "free" claims (G7).
- Never imply Shopify or a platform endorses the store.

## 7. Alt text

One plain sentence that says what is in the image, for someone who cannot see it: "Olive canvas tote bag on a wooden chair, holding a laptop and a water bottle." No hashtags or sales language in alt text.

## 8. Disclosure

- Paid, gifted or affiliate content: Instagram's "Paid partnership" label, TikTok's branded content setting, plus "Ad" at the start of the caption where a label is not available or not prominent, saying what was received ("Ad: <Store> sent me this for free"). "Gifted", "PR" or "paid partnership" text alone is not enough under the UK ASA and CMA guidance (full rules: `creator-collabs` `references/disclosure-rules.md`). Tell creators to disclose too (G7; 16 CFR 255.5, https://www.law.cornell.edu/cfr/text/16/255.5, checked 2026-12).
- The merchant posting about their own store in communities says they own it.
- No fake followers, likes, views or engagement pods (16 CFR 465.8, https://www.law.cornell.edu/cfr/text/16/465.8, checked 2026-12).

## 9. Reply drafts (the merchant sends)

| Comment type | Draft pattern |
|---|---|
| Product question | Answer with the exact fact and where it is on the product page. "Yes, it is 38 cm wide, it fits a 13-inch laptop. Sizes are on the product page." |
| Shipping question | Quote the shipping policy, do not promise a date the policy does not support. |
| Complaint about an order | "Sorry about this. Please send us a DM with your order number and we will sort it out." The merchant handles it privately. |
| Praise | Short, personal thank-you. Ask before re-sharing: "Can we share your photo on our page?" |
| Asks for a discount | Only mention an offer that already exists, with its real end date. Otherwise a friendly no. |
| Spam, scams, abuse | Do not reply. Tell the merchant to hide, delete or report it in the app. |

Never promise refunds, replacements, discounts or delivery dates in a draft. Those are the merchant's decision.
