# Validation tests: one small test before big spend

A validation test answers one question with real behaviour, not opinions: **will strangers (or your audience) take a real step toward buying this?** Leaving an email is a small step. Paying is the real one. Friends and family are welcome but do not count toward the result.

**Checked 2026-12.** Not legal advice where consent, preorder or consumer rules come up.

## Rules for every test

1. **Pick one test per candidate.** Running three at once makes the result impossible to read.
2. **Set the pass line and the fail line before it starts,** in the merchant's own numbers, and write them in the scorecard. Never move them after the test starts. A near miss is "change and re-test", not "pass".
3. **Cap the money and the time.** Total money cap, daily cap for ads, and an end date. The time box is the merchant's choice; we suggest 2 to 4 weeks as a starting point (a design choice, not a benchmark).
4. **Decide the minimum traffic before judging.** A handful of visitors proves nothing either way. Ask the merchant how many visitors or messages they will wait for before reading the result, and write it down.
5. **Honest page (G7, G8).** No fake reviews, no invented "people are waiting" counts, no countdowns that are not real, no "was" prices. Say clearly when the product is not available yet.
6. **Never take money without a real plan and date to ship.** If money is taken, the store must pass the readiness basics first (refund policy, contact details, shipping settings; see `store-audit`).
7. **Consent first (G6).** Waitlist emails are marketing contacts only with clear consent at signup.
8. **Explicit yes** before creating any page, product, form or ad, and before any spend. Log each one (G4).

## Test menu

### A. Pre-sell to an audience you already have

**When:** the merchant has an email list, followers, a community, past customers or a group they belong to.

**How:**
1. Draft a short, honest message: what it is, who it is for, price, when it ships, and one clear action (reply, join the list, or preorder).
2. The merchant sends or posts it themselves. Only send email or SMS to contacts with marketing consent (G6). In communities, post only where self-promotion is allowed, and say you own the store.
3. Count real responses: replies saying "I'd buy", signups, preorders.

**Pass line example** (invented, the merchant sets their own): "at least 15 people from my list of 400 join the waitlist within 10 days."

### B. Waitlist page ("coming soon, join the list")

**When:** no stock yet; the merchant wants proof people care before buying any.

**How:**
1. A page or a product page marked clearly "Coming soon", with real photos (samples) or clearly labelled renders, the planned price, the planned ship month, and an email signup.
2. Shopify-first: Shopify Forms is Shopify's free email capture app (https://apps.shopify.com/shopify-forms, checked 2026-12). Signups land in Shopify customers with their consent status.
3. On surface A, B or C, create the page or a draft product after a yes; on D or E, hand it to Sidekick:

```
Create a new page called "<product> coming soon" with a short description of the product, the planned price of <price>, "expected to ship in <month>", and an email signup form that asks for marketing consent. Keep it unpublished and show me before publishing.
```

4. Send traffic from the merchant's own channels and communities, or from a capped ad test (E).
5. Hand the welcome email to `lifecycle-flows` so signups get a confirmation (draft, switched off until approved).

**Measure:** visitors to the page and signups. Signup rate = signups / visitors.

**Remember:** an email is a cheap step. Some signups will not buy. Treat a strong waitlist as "worth a preorder or a small batch", not as sales.

### C. Preorder with a real ship date

**When:** the merchant wants proof that people will pay before stock is bought, and can name a ship date they are confident in.

**How:**
1. Product page shows the expected ship date clearly, near the buy button, plus how cancellation and refunds work.
2. Charge in full or take a deposit. On Shopify, preorders and deposits use selling plans, usually through an app; the mechanics belong to `inventory-and-preorders` (or `offers-and-discounts` recipe 13 for a deposit).
3. **US rule:** the seller must have a reasonable basis to ship within the stated time (or 30 days if none is stated); if it slips, the buyer must be offered the choice to accept the delay or cancel with a prompt refund (16 CFR 435.2, https://www.law.cornell.edu/cfr/text/16/435.2, read 2026-12-21). Other countries have their own consumer rules. Refunds are done by the merchant in the admin, never by the agent (G5).
4. If the merchant wants a preorder or waitlist app, follow the Notify Me! disclosure policy in SKILL.md: disclose, give a neutral option, let them choose.

**Measure:** paid preorders (or deposits) per visitor, and cancellations.

**Pass line example** (invented): "20 paid preorders in 3 weeks, from at least 600 visitors, with fewer than 3 cancellations."

### D. Small batch or samples

**When:** own product, own brand with a low MOQ, or wholesale with a small opening order.

**How:** buy the smallest batch that fits inside the money the merchant can afford to lose (see "Upfront cash" in [margin-feasibility.md](margin-feasibility.md)). Sell it through the store and the audience. The purchase is the merchant's, after a yes.

**Measure:** sell-through (units sold / units bought) by the end date, at the planned price, without deep discounts.

**Pass line example** (invented): "sell 25 of 30 units within 4 weeks at full price."

### E. Capped ad smoke test

**When:** the merchant wants a quick read on interest from strangers and accepts spending a small, fixed amount.

**How:**
1. Route the build to `first-sales-launch` or `paid-ads-builder`: readiness gate, budget caps (G3), ads created paused, the merchant switches them on.
2. Send traffic to an honest page: the waitlist page (B), the preorder page (C) or the real product page (D). Never advertise a product as available when it is not.
3. Use the same ad for each candidate if testing more than one, so only the product differs.

**Measure:** cost per click, cost per signup or add to cart, and any sales, against the break-even cost per sale from the margin math.

**Warnings to say:** small budgets give noisy results; a new ad account has no history; an ad can fail because of the ad, not the product. A weak result means "this ad, this audience, this week did not work", which is evidence, not a verdict on the product.

### F. Marketplace or in-person test

**When:** handmade, local, gift or craft items, where shoppers already browse marketplaces or markets.

**How:** list a few units on a marketplace the merchant chooses, or sell at a market stall or pop-up. Mention the fees: the merchant reads them on the marketplace's own pages. Selling channels beyond the online store belong to `sales-channels-expansion`.

**Measure:** units sold, questions asked, price objections heard. In person, write down what people say in their own words.

## "Fake door" tests (only the honest version)

A button for something that does not exist yet can show interest, but only if the page says plainly that it is not available yet and no payment details are taken. A checkout that charges for a product with no plan to make it is never acceptable. If in doubt, use the waitlist (B).

## Reading the result

| Result | Verdict |
|---|---|
| Pass line met, inside the money and time caps | Go: next step is stock or the next bigger test, and `store-audit` before any real spend |
| Between pass and fail | Change one thing (price, angle, audience, page) and re-test with fresh lines |
| Fail line hit, or minimum traffic reached with no real interest | Drop or park the idea; write down what was learned |
| Not enough traffic to judge | Not a result. Fix traffic (more posts, audience, or a slightly larger capped test) before judging |

Write the result, the numbers and the date into the scorecard and the profile. End with one next action.

## Log entries

Every test creates log entries in `seller-starter/action-log.md` (G4), for example:

```
## 2026-12-21 15:10 | niche-and-product-validation | surface B
Proposed: waitlist page "Cork mat coming soon" (unpublished), pass 15 signups / 400 visitors by 2027-01-10, cap 0
Approved by merchant: "yes, set up the test"
Executed: page created as unpublished (ID from the tool result)
Before: none | After: unpublished page with signup form
Result: success (read back)
Undo: delete the page in Online Store > Pages
Review on: 2027-01-10
```
