# Validation scorecard: <candidate>

Made by Seller Starter (`niche-and-product-validation`) on <date>. Save as `seller-starter/validation-<product-slug>.md`, one file per candidate. Status: **draft**. Nothing here is live or spending money until the test summary in section 7 is approved with a date. Sources checked 2026-12. Not legal, tax or financial advice.

Rule for every number: write where it came from. Merchant's numbers are marked "merchant", supplier quotes "quote", anything guessed "estimate". Never fill a fee, duty or shipping rate from memory.

## 1. Candidate

| Item | Answer |
|---|---|
| Product or niche | <name, one line> |
| Who it is for | <buyer, in their words> |
| Why buy from us instead of Amazon, AliExpress or Etsy | <reason, or "unknown"> |
| Countries we ship to | <list> |
| Sourcing model | <make it / own brand / wholesale / print on demand / dropshipping / Shopify Collective / not sure> |
| New store or adding to an existing store | <new / existing> |
| Money the merchant can afford to lose on testing | <amount> (merchant) |
| Decision wanted by | <date> |

## 2. Kill checks (Step 2)

| Check | Result | Note |
|---|---|---|
| Allowed to sell (Shopify AUP, payment provider list, where we ship) | <pass / fail / check> | |
| Regulated category (children, cosmetics, supplements, food, electrical, batteries, skin contact, health claims) | <no / yes: which rules to check> | Claims go to human review |
| Someone else's brand, logo or characters | <no / yes: licence?> | |
| Hard to ship or return | <no / yes: why> | Goes into the margin math |
| Fad or season (from Trends shape) | <steady / seasonal / spike / falling> | |

**Kill check result:** <none failed / failed: which one>

## 3. Demand signals (Step 3)

Score: **strong**, **some**, **weak** or **none**. Two signals from the same source count once (for example, Amazon Best Sellers and Amazon autocomplete are one source).

| Check | Score | Link | Date checked | One-line note |
|---|---|---|---|---|
| 3a Google Trends (5 years, our country, plus Shopping property) | | | | <shape: rising / steady / seasonal / falling / spike> |
| 3b Search suggestions (Google, Amazon, Etsy, TikTok) | | | | <buyer words found> |
| 3c Marketplace bestseller lists | | | | <sellers, review counts, repeated complaints> |
| 3d Reddit and forums (last 12 months) | | | | <recurring questions or complaints> |
| 3e TikTok (non-sponsored creators, "where do I get this") | | | | |
| 3f Store's own data (existing stores only) | | | | <no-result searches, requests, waitlists> |

**Independent signals at strong or some:** <count> (sources: <list>)

## 4. Competitor prices (Step 4)

Light touch only. Do not copy their content.

| Seller | Price | Shipping to shopper | Delivery promise | Reviews (count, average) | Angle | Link | Date |
|---|---|---|---|---|---|---|---|
| | | | | | <cheapest / premium / eco / gift / other> | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |
| | | | | | | | |

| Low price | Middle price | High price |
|---|---|---|
| <n> | <n> | <n> |

**Where we could fit and why:** <one or two lines>

## 5. Margin (Step 5)

| Item | Value | Source |
|---|---|---|
| Planned price | <n> | merchant |
| Shipping the shopper pays | <n> | merchant |
| Unit cost (or POD / dropship base price) | <n> | <quote / estimate> |
| Freight to us per unit | <n> | <quote / estimate> |
| Duties and import fees per unit | <n> | <quote / estimate> |
| Packaging per unit | <n> | <quote / estimate> |
| **Landed cost per unit** | <n> | calculated |
| Shipping we pay per order | <n> | <quote / estimate> |
| Payment fees per order | <n> | <merchant's own rate / estimate> |
| Returns allowance per order | <n> | estimate |
| Other per-order costs | <n> | |
| **Profit per order** | <n> | calculated |
| **Break-even cost per sale** (equals profit per order) | <n> | calculated |
| Minimum profit per order the merchant wants to keep | <n> | merchant |
| **Room to pay for a sale** (break-even minus minimum profit) | <n> | calculated |
| Stress test: costs up 20% (our design choice, not a benchmark) | <profit per order> | calculated |
| Stress test: price at the low end of the competitor range | <profit per order> | calculated |
| Upfront cash (samples, first batch, MOQ, setup) | <n> | <quote / estimate> |
| Orders to pay back the upfront cash (upfront cash divided by profit per order) | <n> | calculated |

**Margin check:** <pass / fail> at a price inside the competitor range. <one line on why>

## 6. Sourcing (Step 6)

| Item | Answer |
|---|---|
| Model chosen | <model> |
| Supplier or app | <name and link> |
| Sample ordered to our address | <no / yes on date, paid by the merchant> |
| Sample arrived in | <days> |
| Matches the listing (quality, size, colour, packaging) | <yes / no: what differs> |
| MOQ and lead time | <n units, n days> (quote) |
| Safety, testing or labelling rules to check | <list, or "none found"; verify before relying on this> |
| Supplier check notes | <response time, references, terms; never store passwords or payment details here> |

## 7. Test plan (Step 7)

Pass and fail lines are set **before** the test starts and never moved afterwards.

| Item | Answer |
|---|---|
| Test | <pre-sell / waitlist / preorder with ship date / small batch / capped ad smoke test / marketplace or in-person> |
| What will be created | <draft product / page / form / ad brief> via <surface or Sidekick prompt> |
| Traffic source | <own list / communities / capped ads> |
| Minimum traffic before reading the result | <n visitors or n people reached> (merchant) |
| Pass line | <for example: n signups or n paid preorders from at least m visitors> (merchant) |
| Fail line | <the result that means stop or change> (merchant) |
| Money cap (total) | <n> (merchant) |
| Daily cap (ads only) | <n> (merchant) |
| Starts on / ends on | <date> / <date> |
| Ship date shown (if money is taken) | <date or not applicable> |
| Undo | <how to remove the page, product or form, and pause ads> |
| Approved by merchant | <"yes, set up the test" on date> |

## 8. Result

| Item | Answer |
|---|---|
| Visitors or people reached | <n> |
| Signups, preorders or sales | <n> |
| Money spent | <n> of cap <n> |
| Pass line met? | <yes / no / near miss (counts as no)> |
| What we learned | <one or two lines> |

## 9. Verdict

**Verdict:** <Go to a small test / Go / Change, then re-check / Drop or park> on <date>

**Reason:** <one or two lines, tied to sections 2, 3, 5 and 8>

**One next action:** <for example: order one sample to your address>

Added to "Decisions so far" in `seller-starter/profile.md`: <yes / no>
