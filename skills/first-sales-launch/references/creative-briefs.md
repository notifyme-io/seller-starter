# Creative briefs

How `first-sales-launch` writes ad and post briefs from the store's real product data, and which claims it must never make. Shared rules: [guardrails.md](guardrails.md) (G7 claims checks, G8 pricing). Legal rules carry a source and the date checked (2026-12). Not legal advice.

## 1. Gather facts first (no facts, no brief)

For each product, collect and list:

- Title, description, product type, options and variants, materials or specs (from the product and its metafields).
- Price, compare-at price (use only if it meets G8), currency.
- Stock status per variant (in stock only).
- Shipping facts from the shipping settings and policy (where it ships from, typical delivery time as stated by the merchant).
- Return policy facts.
- Real reviews the customer allowed to be reused, quoted exactly, with the reviewer's first name or initials only if the merchant has permission.
- The merchant's own story (why they made it), in their words from the profile.
- Images and videos that exist, and which are the merchant's own.

If a fact is missing, ask the merchant or leave it out. Never fill gaps with guesses.

## 2. Brief template

```
CREATIVE BRIEF <id>  (draft, <date>)
Product:          <title> (<handle>), in stock on <date>: yes
Goal:             <first sale / retarget visitors / creator gift>
Platform/format:  <Meta single image / Reel / TikTok video / Pin / carousel>
Buyer:            <who, in one line, from the profile>
Main promise:     <one sentence, supported by FACT #>
Facts used:       #1 <fact> (source: product description)
                  #2 <fact> (source: shipping policy)
                  #3 <review quote> (source: review <id>, reuse permission: yes)
Hooks (3):        H1 <hook>  [FACT #1]
                  H2 <hook>  [FACT #2]
                  H3 <hook>  [FACT #3]
Primary text:     <up to 2 short paragraphs>
Headline:         <short>
Call to action:   <Shop now / Learn more>
Visual:           <shot list from existing photos, or what the merchant or creator should film>
Disclosure:       <none / "Ad" upfront + platform label (paid partnership, branded content)>  (creators and affiliates must disclose; "#gifted" alone is not enough in the UK)
Link:             <URL with UTM>
Claims check:     passed / held for human review (reason)
```

## 3. Hooks grounded in product facts

Every hook names the fact it comes from. Patterns that work without inventing anything:

| Pattern | Built from | Example shape |
|---|---|---|
| Problem then product | A use case in the description | "Tired of <problem the description names>? <Product> <what it does>." |
| Specific detail | A material, size or spec | "<Material> <thing>, made to <stated purpose>." |
| How it is made | The merchant's story | "We <real step the merchant does> so that <real benefit>." |
| Answer a real question | FAQ, policy | "Ships from <real place> in <stated time>." |
| Real customer words | An allowed review, exact quote | "\"<exact quote>\" <initial>." |
| Show, do not tell | Existing video or photo | "Watch <product> <do the thing>." |

Write 3 hooks per brief. Vary the pattern so the test compares ideas, not wording.

## 4. Banned claim types (always)

| Banned | Why | Source (checked 2026-12) |
|---|---|---|
| Invented reviews, testimonials, reviewers, star ratings, "customers say" | Illegal to write or spread fake reviews; AI-written reviews count | 16 CFR 465.2 https://www.law.cornell.edu/cfr/text/16/465.2 ; UK DMCC Act Sch. 20 para 13 https://www.legislation.gov.uk/ukpga/2024/13/schedule/20 |
| Rewards only for positive reviews or posts | Banned review incentive | 16 CFR Part 465, section 465.4 (part at https://www.law.cornell.edu/cfr/text/16/465.2) |
| Hidden creator or affiliate relationships | Material connections must be disclosed; advertiser must tell creators to disclose and monitor | 16 CFR 255.5 Examples 7 and 11 https://www.law.cornell.edu/cfr/text/16/255.5 |
| Fake "was" prices or trivial discounts; EU price cuts without the 30-day lowest price | Former price must be real; EU 30-day rule | 16 CFR 233.1 https://www.law.cornell.edu/cfr/text/16/233.1 ; § 11 PAngV https://www.gesetze-im-internet.de/pangv_2022/__11.html |
| Fake urgency or scarcity ("ends tonight" with no real end, evergreen timers, "only 2 left" when untrue) | Banned in all cases in the UK | UK DMCC Act Sch. 20 paras 7 and 20 |
| Cure, disease, weight-loss, appearance-change claims | Banned if false; ad platform policies restrict them | UK DMCC Act Sch. 20 para 19 ; TikTok ad policies https://ads.tiktok.com/help/article/tiktok-advertising-policies-ad-creatives-landing-page-prohibited-content |
| "Free" when it is not | Banned | UK DMCC Act Sch. 20 para 23 |
| Look-alike branding of another maker | Misleading imitation | UK DMCC Act Sch. 20 para 15 |
| "Best", "#1", "best-selling", "as seen on", certifications or awards without proof the merchant can show | Misleading claim; unsupported (judgment, covered by the deceptive practice rules above) | TikTok ad policies (misleading content) |
| Before/after images implying results the product has not been shown to give | Misleading and often health or appearance related | UK DMCC Act Sch. 20 para 19 ; TikTok ad policies |
| Housing, credit or finance, jobs, politics, alcohol, health products without human review | Meta special ad categories and platform rules | https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category/ |

**Hold, do not send:** any brief that trips a row above goes to a "held for human review" list with the reason. The agent never publishes it.

## 5. AI in creative

- Default: no AI avatars or synthetic people presented as customers or creators. Merchants report AI avatar ads "get scrolled past almost immediately" (merchant comment, https://www.reddit.com/r/ecommerce/comments/1xpn34t/), and a synthetic "customer" is also a fake testimonial risk.
- OK with the merchant's yes: resizing and reformatting the merchant's own photos, background clean-up that does not change the product, text overlays, B-roll, caption variations.
- Never alter the product's look, size, colour or results in an image.
- Label AI-made media where a platform requires it (check the platform's rules at the time).

## 6. Video when the Meta MCP cannot help

The official Meta Ads MCP only creates single-image link ads (https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors, checked 2026-12). For video, write a shot list for the merchant or a creator:

```
SHOT LIST <brief id>
0-2s   Hook on screen: <H1>, product visible
2-8s   Product doing <fact #1>, close-up
8-12s  <fact #2> shown, e.g. packing, material, size in hand
12-15s Call to action + store name; no price claims that may change
Captions on, 9:16, natural light, merchant's own voice if comfortable
```
