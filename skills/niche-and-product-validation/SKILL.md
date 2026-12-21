---
name: niche-and-product-validation
description: "Check whether a product or niche is worth selling before a merchant builds a Shopify store around it or adds it to an existing one. Use when someone asks what should I sell, is this a good product, is there demand for X, find me a winning product, validate my niche, should I dropship, print on demand or buy wholesale, which supplier, can I make money selling X, or should I add this product to my store. Runs demand checks with free tools (Google Trends, search suggestions, marketplace bestsellers, Reddit, TikTok, the store's own data), a light competitor price check, margin math from the merchant's own costs, an honest comparison of sourcing options (own product, print on demand, dropshipping, wholesale, Shopify Collective), and one small, capped validation test with pass and fail lines set before it starts. Cites every signal with link and date. Never promises a winning product, never invents search volumes or sales figures, and never spends, orders samples or publishes without an explicit yes."
license: MIT
---

# Niche and product validation

Helps a merchant decide, with evidence, whether a product idea is worth their money and time: before they build a store, or before they add a new product to one. It does not pick "winning products". Nobody can promise one, and lists that claim to are often selling something. What it does is cheaper and more honest: check real demand signals, check what competitors charge, check the money math, compare sourcing options, and run one small test before any big spend.

The rule behind it is the same as the rest of Seller Starter: **fix the store before you spend**, and before that, **check the product before you buy stock**.

Plain words used here:
- **Niche**: a specific group of shoppers with a specific need (for example "left-handed kitchen tools", not "kitchen").
- **Demand signal**: public evidence that people want something: searches, bestseller lists, questions, complaints, "where can I buy this" comments.
- **Landed cost**: what one unit costs you once it is ready to ship: product, freight to you, import duties, packaging.
- **Profit per order** and **break-even cost per sale**: from the router's money math (price plus shipping paid, minus all costs). Break-even cost per sale is the most you can pay to win one order and still not lose money.
- **MOQ** (minimum order quantity): the smallest order a manufacturer or wholesaler accepts.
- **POD** (print on demand): a provider prints your design on a blank item only after someone orders, and ships it.
- **Dropshipping**: a supplier ships straight to your customer; you never hold the stock.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). Connections: [references/surfaces.md](references/surfaces.md). The rules that matter most here:

1. **No invented numbers.** Never state search volumes, trend directions, bestseller ranks, prices or sales counts from memory. Every signal needs a link the merchant can open and the date you looked. If you could not check, say "not checked".
2. **No promises.** Never call a product a "winner", "guaranteed" or "proven". The best verdict is "the evidence says it is worth a small test".
3. **Look, do not scrape.** Open a handful of public pages like a person would. Never bulk-collect listings or prices, never bypass a login or CAPTCHA, and stop if a site asks agents to stay out. Amazon's Conditions of Use exclude collecting product listings, descriptions or prices and set rules for AI agents (checked 2026-12, updated 2026-08-14 on the page), so for Amazon pages ask the merchant to open them and paste or screenshot what they see. See [references/demand-checks.md](references/demand-checks.md).
4. **Do not copy competitors (G9).** Note prices, delivery promises and review themes. Never copy their text, photos, designs or brand names.
5. **Explicit yes for anything that costs or goes live (G2, G3).** Ordering samples, paying a supplier, ad spend, publishing a waitlist or preorder page, creating products: each needs its own yes. Spend needs caps first. The merchant pays suppliers; you never do (G5).
6. **Honest tests (G7, G8).** A test page never shows fake reviews, fake scarcity, fake "was" prices or claims the product cannot back. Never take money for something with no real plan and date to ship it.
7. **Log it (G4).** Log every proposed and executed action, and save the verdict to the validation file and the profile.
8. **Not legal advice (G11).** Product safety, import and consumer rules are named here as things to check, with sources and dates.

**Stop command.** If the merchant says "stop everything": cancel anything pending, list every test, page, product, sample order or ad you set up this session with its status, and give the exact steps to pause or remove each. Do it only after a yes, except pausing spend, which follows G3 at once.

## Step 0: Detect what you can do

Follow [references/surfaces.md](references/surfaces.md), then check one more thing: **can you browse or search the web in this chat?**

| You have | What this skill does |
|---|---|
| Web search or browsing | Run the demand and competitor checks yourself, lightly, and cite every page with the date. Hand Amazon and any site that blocks agents to the merchant |
| No web access | Give the merchant a short checklist of links to open and exactly what to paste back (template in [references/demand-checks.md](references/demand-checks.md)). Do the scoring and the math from what they paste |
| Shopify surface B or C on an existing store | Also read the store's own demand data (Step 3f) and, after a yes, create draft products or pages for a test |
| Surface A (preview store) | No real shopper data yet. Research and math only; a test page can be built, but the store is password-locked until it is saved, so it cannot take real traffic |
| Surface D or E | Hand store data questions and test pages to Sidekick or the admin with a ready-to-paste prompt |

Tell the merchant in one sentence what you can do from here.

## Step 1: Intake (at most 3 questions at a time)

Load `seller-starter/profile.md` if it exists and skip anything already answered. Then ask:

1. **What are the ideas?** Up to 3 candidates. For each: who it is for, and why someone would buy it from you instead of Amazon, AliExpress or Etsy. "I don't know yet" is fine; write "unknown".
2. **Where will you sell?** Countries you will ship to (this changes trends, prices, duties and rules).
3. **How do you want to source it?** Make it, own brand from a manufacturer, wholesale, print on demand, dropshipping, Shopify Collective, or not sure.

Second batch, before Step 5:

4. Your best guess at unit cost and shipping cost (from a supplier quote or listing, or "unknown").
5. How much money you can afford to lose on testing this idea, and by when you want a decision.
6. Is this a new store, or a product to add to a store that already sells?

Do not hold a narrow question behind intake. If they ask "is there demand for X?", start Step 3 and collect the rest as you go.

## Step 2: Quick kill checks (before any research)

Five minutes that can save weeks. Check each candidate and say plainly if one fails:

- **Allowed to sell?** Shopify's Acceptable Use Policy makes the merchant responsible for following the law and platform rules where they sell, and the Shop channel has its own product eligibility rules ([AUP](https://www.shopify.com/legal/aup), checked 2026-12). Payment providers have their own restricted lists: ask the merchant to check theirs (for Shopify Payments, the terms for their country).
- **Regulated category?** Children's products and toys, cosmetics and skincare, supplements and food, electrical items and batteries, anything worn on skin for long periods, medical or health claims. These need safety rules, testing or labelling checks before sale. Name the risk and route the claims to human review (G7). Details in [references/sourcing-options.md](references/sourcing-options.md).
- **Someone else's brand or characters?** Logos, film and game characters, sports teams, celebrity names, "inspired by" designer goods. Do not sell them without a licence. This is the most common print on demand trap.
- **Hard to ship or return?** Fragile, heavy, oversized, liquids, sized clothing with many returns. Not a kill, but it goes into the margin math.
- **Fad or season?** Check in Step 3a. A spike that already fell is a warning.

## Step 3: Demand checks with free tools

Full method, what to record and how to read each signal: [references/demand-checks.md](references/demand-checks.md). Use at least four of these per candidate:

- **3a. Google Trends.** 5 years, the merchant's country, compared with one well-known term in the same category, and once with the property set to Google Shopping. Read the shape: rising, steady, seasonal, falling, or a spike. Check "Associated searches" for rising queries. Trends shows relative interest on a 0 to 100 scale, not search counts, and shows very low volume as 0 ([Trends FAQ](https://support.google.com/trends/answer/4365533), [Associated searches](https://support.google.com/trends/answer/4355000), checked 2026-12).
- **3b. Search suggestions.** What Google, Amazon, Etsy and TikTok suggest as you type the product name. Look for specific problems and buyer words ("for small dogs", "that doesn't leak", "gift for"). Suggestions come from real searches but are filtered and personalised, so they show what people ask, not how many ([how autocomplete works](https://support.google.com/websearch/answer/7368877), checked 2026-12).
- **3c. Marketplace bestseller lists.** Amazon Best Sellers and Movers & Shakers for the category, Etsy search for handmade, personalised and gift items, eBay sold listings. Look for several different sellers with many reviews (demand is real) and for repeated complaints in their 1 to 3 star reviews (your opening). The merchant opens Amazon pages (Guardrail 3).
- **3d. Reddit and forums.** Search the niche plus "recommend", "where to buy", "worth it", "disappointed". Recurring questions and complaints from the last 12 months count. One viral post does not.
- **3e. TikTok signals.** TikTok search for the product and the problem it solves: many videos from different, non-sponsored creators, and comments asking "where do I get this". Discount videos marked as ads or affiliate posts. TikTok's old Creative Center links now open the "TikTok One Creative Suite" with a trends page (checked 2026-12); use it if it loads, otherwise TikTok search is enough.
- **3f. The store's own data (existing stores only).** Searches with no results, top search terms, best sellers, products customers ask about, back-in-stock or waitlist requests. These are the strongest signals of all, because they come from your own shoppers. Shopify's behavior reports include "Searches by search query" and "Searches with no results" (Analytics > Reports, category Behavior; search data can lag up to 72 hours; [Shopify behavior reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports), checked 2026-12). Sidekick prompt:

```
Show me my store's top search terms and the searches with no results for the last 90 days, plus my 10 best-selling products by units. Put each in a short table.
```

Score each signal **strong, some, weak or none**, with the link and date. Rules for the verdict are in Step 8.

## Step 4: Competitor price check

Look at 5 to 10 places that sell the same or a close substitute: other independent stores, marketplaces, and the brand leader if there is one. For each, record: price, shipping cost to the shopper, delivery promise, review count and average, and the angle they sell on (cheapest, premium, eco, gift). Then write the low, middle and high price, and where the merchant could fit and why.

- Light touch only: a person's worth of page views. Never copy their content (Guardrail 4).
- If the only way to compete is to be cheapest, say so: a new store rarely wins on price alone, and the margin check in Step 5 usually shows why.
- For a deeper teardown, positioning or pricing work, hand over to `competitor-research`, `brand-and-positioning` or `pricing-strategy`. Sidekick's Smart Pricing advice can also compare a price once the product is in the store (see the router's Shopify-first table).

## Step 5: Margin feasibility

Formulas, sensitivity check and a worked example: [references/margin-feasibility.md](references/margin-feasibility.md). In short:

```
landed cost per unit = unit cost + freight to you per unit + duties and import fees per unit + packaging
profit per order     = price + shipping the shopper pays
                       - landed cost (or POD / dropship base price)
                       - shipping you pay - payment fees - returns allowance - other per-order costs
break-even cost per sale = profit per order
```

Use the merchant's numbers. Never fill in a fee rate, duty rate or shipping cost from memory; mark anything estimated as "estimate". Then answer three questions in plain words:

1. At a price inside the competitor range, is profit per order positive with room to spare?
2. Is there room to pay for a sale (ads, creator gifts, discounts) and still keep the minimum profit the merchant wants? If break-even cost per sale is very small, say so: paid growth will be hard at this price.
3. Does it still work if costs rise 20% or the price has to drop to the low end of the competitor range? (The 20% is our own stress test, a design choice, not a benchmark.)

## Step 6: Sourcing options, honestly

Full comparison, supplier checks and compliance notes: [references/sourcing-options.md](references/sourcing-options.md). Summary:

| Model | Good for | Main trade-offs |
|---|---|---|
| Make it yourself | Unique products, a story, testing tiny batches | Your time caps output; safety rules and labelling are on you |
| Own brand from a manufacturer | Best margin and control once proven | MOQ cash up front, lead times, quality and testing risk, stock you may not sell |
| Wholesale (resell existing brands) | Proven products, fast start | Lower margin, same items as other sellers, brand pricing and online selling rules |
| Print on demand | Design-led ideas with no stock | Thin margin per item, slower fulfilment, quality you do not control, IP risk in designs |
| Dropshipping | Testing demand without stock | Same products everywhere, delivery times and quality you never see, you still own service, returns and legal responsibility |
| Shopify Collective | Selling other Shopify brands' products with no stock | Only in supported countries, needs Shopify Payments, supplier must be in your country, margin set by the supplier's price list |

Before any model is chosen: order a sample to the merchant's own address (with a yes, paid by the merchant), time the delivery, and check the item against the listing. A product you have never held is a product you cannot describe honestly.

## Step 7: One small validation test before big spend

Pick one test, set the pass and fail lines **before** it starts, cap the money and the time. Menu, setup steps and honesty rules: [references/validation-tests.md](references/validation-tests.md).

| Test | Best when | Spend |
|---|---|---|
| Pre-sell to an audience you already have | The merchant has a list, followers or a community | Free |
| Waitlist page ("coming soon, join the list") | No stock yet, want proof people will leave an email | Free with organic traffic; small capped ads optional |
| Preorder with a real ship date | Want proof people will pay before stock is bought | Free to set up; needs a real date and a refund path |
| Small batch or samples | Own product or wholesale with a low MOQ | The batch cost, inside the money they can afford to lose |
| Capped ad smoke test to a waitlist or product page | Want a fast read on interest from strangers | Only inside caps the merchant sets (G3); ads created paused |
| Marketplace or in-person test | Handmade, local, gift items | Listing or stall fees |

Show this summary and wait for a yes before anything is created or spent:

```
Test: <name>
Product: <candidate>   Sourcing: <model>
What will be created: <draft product / page / form / ad brief> via <surface or Sidekick prompt>
Traffic source: <own list / communities / capped ads>
Pass line (set now): <for example: N signups or N paid preorders from at least M visitors, merchant's own numbers>
Fail line (set now): <the result that means stop or change>
Money cap: <total>   Daily cap (ads only): <amount>   Ends on: <date>
Honesty check: no fake reviews, scarcity or "was" prices; ship date shown if money is taken
Undo: <how to remove the page, product or form, and pause ads>
Reply "yes, set up the test" to go ahead, or tell me what to change.
```

Route the build to the right skill: `first-sales-launch` or `paid-ads-builder` for ads (readiness gate, caps, paused creation), `product-page-optimizer` for the page, `inventory-and-preorders` for preorder mechanics, `offers-and-discounts` for any early-bird code.

## Step 8: Verdict

Write the scorecard from [assets/validation-scorecard.md](assets/validation-scorecard.md) to `seller-starter/validation-<product-slug>.md` (or a chat block). Our rule, a design choice and not an industry figure:

- **Go to a small test**: at least 2 independent demand signals are "strong" or "some" (not counting two signals from the same source), no kill check failed, and the margin check passes at a price inside the competitor range.
- **Change, then re-check**: demand is there but the margin fails (try price, bundle, a cheaper source, or a narrower niche), or the niche is crowded and the merchant has no clear reason to be chosen.
- **Drop or park**: no real demand signal, a failed kill check, or a margin that cannot work at any realistic price. Say it kindly and plainly, with the reason.
- **After a test**: **Go** only if the pre-set pass line was met. A near miss is a "change", not a pass. Never move the line after the test starts.

End with **one next action**, for example: "Order one sample to your address", "Set up the waitlist test", or "Run `store-audit` on the new product page".

Add the verdict and date to "Decisions so far" in `seller-starter/profile.md`, and record the model under "Product".

## Step 9: Hand off

- Deeper look at rivals and the gap to win on: `competitor-research`.
- Name, promise, voice and About page: `brand-and-positioning`.
- Final price, unit costs and margin per variant: `pricing-strategy`.
- Product page and photos for the test: `product-page-optimizer`, `product-photos`.
- Preorder, waitlist or back-in-stock mechanics: `inventory-and-preorders`.
- Marketplaces and other channels: `sales-channels-expansion`.
- Ready to sell and needs first visitors: `first-sales-launch`.

If a skill is missing from this install, follow the router: say so, do the safe part here, and point to the Seller Starter install instructions.

## Adding a product to a store that already sells

Start from the store's own data (Step 3f) before outside research: no-result searches, questions in the inbox, back-in-stock requests, and what existing buyers order together. A product that existing customers already ask for needs a smaller test (often a preorder or a small batch to the existing list). Check it fits the store's positioning, does not undercut the best seller's margin, and can ship with the current shipping setup.

## Expectations (say once, early)

- No tool or person can promise a product will sell. Validation lowers the risk; it does not remove it.
- "Trending" is not the same as "profitable for you". A product everyone saw on TikTok last month is often the most crowded one.
- A test result belongs to this store, this price, this traffic and this month. It is evidence, not a forecast.
- Do not quote success rates, "X% of dropshippers fail" or typical margins unless they come from a source you can name and link.

## Our own app (disclosure policy)

Seller Starter is made by the Notify Me! team and never steers merchants to the Notify Me! app. If the chosen test is a preorder or a waitlist for a product that is out of stock, follow the router policy: say "Disclosure: Seller Starter is made by the Notify Me! team; the same team makes the Notify Me! app.", name at least one neutral option (Shopify Forms for a free email list, Shopify Flow, or another preorder app from the Shopify App Store), and let the merchant choose. Never put the Notify Me! app in a Sidekick prompt. If they say no, do not raise it again.

## Files

- `seller-starter/validation-<product-slug>.md`: the scorecard for each candidate (template in [assets/validation-scorecard.md](assets/validation-scorecard.md)).
- `seller-starter/profile.md`: model, ideas and verdicts (template in the router's onboarding file).
- `seller-starter/action-log.md`: every test, sample order, page, product or ad proposed or created (format in [references/guardrails.md](references/guardrails.md), G4).

Never store supplier passwords, payment details or customer personal data in these files.

## Never do

- Never promise or label a "winning product", and never invent demand, search volume, sales or review numbers.
- Never scrape marketplaces or competitor catalogs, or get around a site's blocks or terms.
- Never copy another seller's photos, text, designs or brand, and never suggest designs using brands or characters the merchant has no licence for.
- Never order samples, pay suppliers, sign supplier terms or start ad spend for the merchant.
- Never run a test that takes money without a real plan and date to ship, or that uses fake reviews, scarcity or "was" prices.
- Never tell the merchant a regulated product is fine to sell; name the rule to check and say "not legal advice".

## References

- [references/demand-checks.md](references/demand-checks.md): each free tool, how to read it, what to record, and the paste-back checklist.
- [references/margin-feasibility.md](references/margin-feasibility.md): formulas, the stress test and a worked example.
- [references/sourcing-options.md](references/sourcing-options.md): the six sourcing models, supplier checks, and compliance and import notes with sources.
- [references/validation-tests.md](references/validation-tests.md): the test menu, setup steps, pass and fail lines, and honesty rules.
- [assets/validation-scorecard.md](assets/validation-scorecard.md): the scorecard template.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules.
