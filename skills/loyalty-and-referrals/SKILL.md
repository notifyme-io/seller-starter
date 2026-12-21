---
name: loyalty-and-referrals
description: "Decide whether a small Shopify store needs a loyalty, VIP or referral program yet, and set up the simplest one that pays for itself. Use when a merchant asks about a loyalty program, rewards points, a VIP program or VIP tiers, repeat customers, customer retention, refer a friend, a referral program, give $10 get $10, store credit rewards, birthday rewards, or which loyalty app to use (Smile, Rivo, BON, LoyaltyLion, Yotpo, ReferralCandy). Checks the stage and repeat-buyer data first and says plainly when it is too early, starts with free native Shopify tools (customer segments, Shopify Flow tags, segment-only discount codes, store credit issued by the merchant), compares apps from dated App Store listings, does the reward and referral margin math, designs earn and redeem rules with anti-abuse limits, writes launch messages and program terms as drafts, and hands codes to offers-and-discounts, automation to lifecycle-flows. Nothing is installed, created, sent or published without the merchant's explicit yes."
license: MIT
---

# Loyalty and referrals

Simple programs that bring past buyers back and turn happy buyers into referrers. For a small store this is usually not a points app on day one. It is knowing who the repeat buyers are, thanking them, giving them a reason to come back, and making it easy to tell a friend, at a reward size the margin can carry.

The spine still holds: **fix the store before you spend.** A loyalty program rewards people who already buy. It does not create the first sale.

Plain words used here:
- **Loyalty program**: customers earn something (points, credit, perks) for buying or doing things, and use it later.
- **Points**: a store currency. "1 point per $1, 100 points = $5 off" means 5% of spend comes back as a reward.
- **Reward rate**: how much of what a customer spends comes back to them as rewards, as a percent.
- **Store credit**: money on a customer's account that they spend at checkout. Shopify has it built in (customer accounts). Treat it like cash.
- **VIP**: your best customers by orders or spend. A VIP program gives them perks (early access, free shipping), not just bigger discounts.
- **Referral program**: a customer shares a link or code; the friend gets an offer, the customer gets a reward when the friend buys.
- **Repeat buyer rate**: customers with 2 or more orders divided by customers with at least 1 order.
- **Segment**: a saved customer filter in Shopify (Customers, then Segments), for example "2 or more orders".
- **Liability**: points and credit you have promised but customers have not used yet. It is money you may still owe.

## Where this skill fits (be honest about it)

Shopify has no built-in points or referral program (no such feature in the Editions through Fall '26, checked 2026-12). It does have the building blocks for free: customer segments, Shopify Flow (trigger "Customer joined segment", action "Add customer tags"), discount codes limited to a segment, store credit the merchant issues from a customer profile, and Shopify Messaging. Sidekick can build segments, Flow workflows and discounts from a prompt. Many loyalty apps have free plans for small order volumes.

Seller Starter adds the judgment: whether a program is worth it now, which kind, how big the rewards can be before they eat the margin, the anti-abuse limits, the launch copy, and the record of it all. If a free Shopify tool or an app's free plan already does the job, say so.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). How to connect and what each connection can do: [references/surfaces.md](references/surfaces.md). The ones that bite most here:

1. **Dry run first (G1).** Show the full program spec (Step 5) before anything is installed, created or switched on.
2. **Explicit yes per action (G2).** A separate yes to install an app (say what it costs and which data it can see, from its listing), to create a segment, a Flow workflow, a discount or a page, to turn anything on, and to send anything. "Sounds good" on a plan is not a yes.
3. **No money moves (G5).** Store credit and gift cards are money owed to customers. You never issue, change or remove them. The merchant does it in the admin, or the loyalty app they installed does it under its own settings.
4. **Margin check before proposing.** Never propose a reward rate, referral reward or VIP perk without the math in Step 3. If it loses money, show the loss in money and get a yes to that loss.
5. **Consent before any send (G6).** Program emails go only to contacts subscribed to marketing. The store never emails a referred friend who did not opt in (see [references/compliance.md](references/compliance.md)).
6. **Claims and disclosures (G7).** Referral share messages carry a disclosure ("I get a reward if you buy"). No points for positive reviews only. No invented member counts, savings or results.
7. **Honest urgency (G8).** "Double points this weekend" only if it is real and has an end date.
8. **Data (G10).** Use counts, not customer names, in plans and logs. An app gets the data its listing says; say so before install.
9. **Log everything (G4).** Every proposal and action goes to `seller-starter/action-log.md`, or a log block in chat.
10. **Not legal advice (G11).** Say so whenever program terms, expiry, referral emails or disclosures shape a decision.

**Stop command.** If the merchant says "stop everything": create and send nothing new, list everything this session created or changed (segments, Flow workflows, discounts, pages, app settings the merchant changed on your advice) with its status, switch off what you can reach after reading it back, and give the exact admin place for the rest (Apps, then the loyalty app, to pause the program; Discounts to switch off codes; Flow to turn off workflows). Points and credit already earned stay with customers; tell the merchant not to remove them without thinking about the terms they published.

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md) and tell the merchant in one sentence what you can do. For this skill:

| Surface | Read repeat-buyer counts | Create segments | Flow tag workflow | Segment-only codes | Store credit | Install or set up an app |
|---|---|---|---|---|---|---|
| A. Preview store (Shopify MCP) | No (customer and order reads refused, 2026-12-20; a new store has none anyway) | Refused (`write_customers`); plan only | No | No (discount scope refused) | Never | No. Plan now, set up after the store is saved |
| B. Existing store, hosted connector | Customer look-ups; segment counts through the raw Admin API fallback if allowed, else ask | Raw Admin API fallback, confirm each, or Sidekick | Sidekick or click steps | Via `offers-and-discounts` | Merchant only | Merchant installs from the App Store after a yes |
| C. Existing store, AI Toolkit | Yes, with `read_customers` | Yes, `segmentCreate` with `write_customers` | Toolkit can build Flow automations (since Fall '26); create OFF | Via `offers-and-discounts` | Merchant only | Same as B |
| D. No Shopify tools | Ask for counts (Customers, then Segments) | Sidekick prompt | Sidekick prompt | Sidekick prompt | Merchant only | Same as B |
| E. Sidekick | Yes | Yes | Yes | Yes | Merchant only | n/a |

Never configure a third-party app by driving its screens in a browser (G5). Give the merchant the settings to enter and ask them to confirm what they saved.

## Step 1: is a program worth it now?

Read `seller-starter/profile.md` first. Then get these numbers (read them where the surface allows; otherwise ask, at most 3 questions at a time):

1. Stage and orders: how many orders in the last 90 days, and the average order value (AOV).
2. Customers with at least 1 order, and with 2 or more. Read-only count, no personal data:

```graphql
query {
  buyers: customerSegmentMembers(first: 1, query: "number_of_orders >= 1") { totalCount }
  repeaters: customerSegmentMembers(first: 1, query: "number_of_orders >= 2") { totalCount }
}
```

   Needs `read_customers`. If the alias form is rejected, run the two queries one at a time. In the admin: Customers, then Segments, type the same filter, read the count.
3. Would a happy customer naturally buy again? (consumables, refills, collections, gifts: yes; a one-time purchase like a mattress: rarely)
4. Price, product cost, shipping cost, payment fees and the smallest profit per order they accept (P, C, S, p, f, F from the profile; ask only for what is missing).

Then decide with this table. These are Seller Starter's planning defaults, not industry benchmarks:

| Situation | Recommendation |
|---|---|
| Not launched, or launched with 0 real sales | **Not yet.** A program has no one to reward. Go back to `store-audit`, `sales-funnel-doctor` or `first-sales-launch`. Offer only a "thank you" plan to switch on after the first orders |
| First orders, few repeat buyers, product rarely re-bought | **No-app basics:** a personal thank-you, a second-order nudge through `lifecycle-flows`, and a referral link or code if buyers are enthusiastic |
| Some repeat buyers, product re-bought naturally | **No-app VIP** (segment, Flow tag, VIP early access) plus a **simple referral**, using an app's free plan or the manual recipe |
| Steady monthly orders, repeat buyers you can count, margin passes Step 3 | **Points program** on an app's free or entry plan, with one reward and a clear end of trial review |
| Many repeat buyers, clear top spenders, staff time to run it | **VIP tiers**, usually a paid app plan; only after the points program has run long enough to measure |

If the product looks hard to re-buy, or the margin fails Step 3 at even a small reward, say so kindly and plainly. A referral offer can still work when re-buying cannot, because it brings new customers.

## Step 2: choose the program, simplest first

Full recipes with Sidekick prompts and setup steps: [references/program-recipes.md](references/program-recipes.md).

| Recipe | What it is | Cost | Needs |
|---|---|---|---|
| R1 Thank-you and second-order nudge | Segment of first-time buyers, a post-purchase thank-you, an optional single-use code for order two | Free (native) | `lifecycle-flows`, `offers-and-discounts` |
| R2 VIP list and early access | Segment of top buyers, Flow adds tag `vip`, VIP early access to the next sale | Free (native) | Segment, Flow, offer recipe 10 |
| R3 Manual referral | Personal codes for a handful of fans, the merchant rewards them by hand | Free, manual work | A few enthusiastic buyers |
| R4 Referral with an app | Share links, friend offer, automatic referrer rewards, fraud checks | Free plans exist; some apps add a fee per referred sale | App install (yes) |
| R5 Points program | Earn points on orders and a few actions, redeem for one or two rewards | Free plans for small order volumes | App install (yes) |
| R6 VIP tiers | Levels by spend with rising perks | Usually a paid plan | Months of points data |

Pick one. Launching points, referrals and tiers in the same week makes it hard to tell what worked.

**Apps.** Native first. When an app is the right tool, compare at least two from [references/apps-and-native.md](references/apps-and-native.md) (free plan limits, first paid plan, whether referrals are included, data access, all from their App Store listings, checked 2026-12-21). Never quote ratings or install counts. If any link earns a commission, disclose it next to the link. The Notify Me! team, which makes Seller Starter, has no loyalty or referral app to suggest.

## Step 3: reward economics (margin math)

All formulas and worked examples: [references/reward-math.md](references/reward-math.md). Ask once for the numbers, reuse the letters from `offers-and-discounts` (P, C, S, p, f, F, g, AOV), and never invent a number. The checks, in plain words:

1. **Reward rate.** `r = points per $1 x reward value / points needed`. "1 point per $1, 100 points = $5" is r = 5%. Plan as if every point is used; never count on points going unused.
2. **Per-order cap.** The biggest reward on one order, plus anything it can stack with, must stay under `d_max` from `offers-and-discounts` for that order size. Put a minimum order on rewards (for example "$5 off orders of $40 or more") to keep it there.
3. **Does the program pay?** It costs the app fee plus rewards on orders that would have happened anyway. Work out how many *extra* orders a month it must create to break even, and say that number to the merchant. If it looks unlikely, recommend R1 or R2 instead.
4. **Referral first order.** Friend offer plus referrer reward plus any app fee per referred sale must leave at least F on the friend's first order, or cost less than the break-even CPA (the most one sale may cost in ads) from `first-sales-launch`. A popular "give $10, get $10" can wipe out a $50 order's profit; show the numbers.
5. **Reward types cost differently.** A free product costs you its unit cost, not its price. Free shipping costs S. Store credit costs its face value (and for stores created on or after 2025-05-12, Shopify charges third-party transaction fees on the part of an order paid with store credit; [Shopify Help](https://help.shopify.com/en/manual/customers/store-credit), checked 2026-12-21).
6. **Liability.** Points and credit not yet used are a promise. Track the total each month from the app's report.

Present it in one or two sentences, for example (the made-up store in [references/reward-math.md](references/reward-math.md)): "With about 60 orders a month at $50, a 60% margin and $8 shipping, a 5% reward rate costs about $2.50 an order, about $150 a month, plus $15 for the app plan. Each extra order keeps about $17.75 after its reward, so the program needs about 10 extra orders a month to pay for itself."

## Step 4: VIP and repeat-customer segments

Segments are internal (no customer sees them), but creating one is still a write: show the list and get a yes. Segment query syntax is from Shopify's reference ([segment query language](https://shopify.dev/docs/api/shopifyql/segment-query-language-reference), checked 2026-12-21).

| Segment | Query | Used for |
|---|---|---|
| First-time buyers, recent | `number_of_orders = 1 AND last_order_date >= -60d` | R1 second-order nudge |
| Repeat buyers | `number_of_orders >= 2` | Thank-you, referral invite |
| VIP by spend | `amount_spent >= <threshold>` | R2 early access, tiers |
| Lapsing buyers | `number_of_orders >= 1 AND last_order_date < -120d` | Win-back in `lifecycle-flows` |
| Tagged VIP | `customer_tags CONTAINS 'vip'` | Code eligibility, emails |

Rules:
- Add `AND email_subscription_status = 'SUBSCRIBED'` to any segment used for marketing email.
- Choose the VIP threshold from the store's own data: read the count at a few amounts (for example 100, 200, 300 in the store currency) and let the merchant pick the group size they can look after. Do not borrow a threshold from another store or a blog.
- The merchant picks every time window (60 days, 120 days); the numbers above are placeholders.
- Create with `segmentCreate(name:, query:)` (C, or B fallback), else the Sidekick prompt in [references/program-recipes.md](references/program-recipes.md). Read the count back after creating.
- Flow tagging (R2): trigger **Customer joined segment**, action **Add customer tags** `vip`. Build it OFF with the "(Seller Starter draft)" name, turn on only after a yes. Trigger and action names checked in [Flow triggers](https://help.shopify.com/en/manual/shopify-flow/reference/triggers) and [Flow actions](https://help.shopify.com/en/manual/shopify-flow/reference/actions), 2026-12-21.
- VIP welcome email (free, native): Shopify Messaging has a **Welcome VIP customers** automation template. Its default segment is customers on their third order who spent at least $1,000, or tagged `VIP` ([templates](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create), checked 2026-12). Change the segment to the store's own threshold and tag (check the tag matches the one Flow adds), keep it to subscribed customers, and build it OFF through `lifecycle-flows`.
- VIP perks: time (early access), service (free shipping, a handwritten note, first look at new products) before deeper discounts. A VIP discount is never deeper than the public sale. Codes for VIPs come from `offers-and-discounts` (recipe 10, segment-only, end date, once per customer).

## Step 5: design the program and show the spec

Fill this in and show it before anything is set up:

```
Program: <R1 to R6 name>
Tool: <native: segments + Flow + codes | app name and plan, monthly cost, data it can see>
Who can join: <all customers with an account | buyers only | VIP segment>
Earn: <for example 1 point per $1 of product subtotal, after discounts, no points on shipping, tax or gift cards>
Redeem: <for example 100 points = $5 off orders of $40+, one reward per order>
Referral: <friend gets X with minimum order Y, once per new customer; referrer gets Z after the friend's order is paid and past the return window>
VIP perks: <early access 48 hours before public sales | free shipping | none yet>
Expiry: <points expire after N months of no activity, with a reminder | no expiry>
Anti-abuse: <no self-referral, one reward per new customer, rewards reversed on refunds and cancellations, minimum order>
Margin check: reward rate <r>%, worst-case stack <z>% vs d_max <x>%, referral first-order profit <$n> vs F <$m>, break-even extra orders <k> a month
Liability check: <how the merchant will read outstanding points or credit each month>
Customer messages: <list of drafts from Step 7>
Terms page: <draft, unpublished>
Review date: <30 and 90 days after launch>
Undo: <pause program in the app | switch off codes | turn off Flow | unpublish page>
Reply "yes, set it up" to go ahead, or tell me what to change.
```

Defaults to suggest (all editable): one earn rule (orders) plus at most two actions (create an account, birthday only if birthdays are collected with consent); one or two rewards; a minimum order on rewards; referrer rewarded only after the friend's order is paid and past the return window; refunds reverse points; a review date.

## Step 6: set it up

One piece at a time, each with its own yes, each read back and logged.

- **Native pieces.** Segments and Flow as in Step 4. Discount codes: hand the exact offer to `offers-and-discounts` (it runs the margin check, end date and stacking rules and creates the code). Store credit: give the merchant the admin path (Customers, open the customer, Store credit, Edit) and the amount; never issue it yourself.
- **App pieces.** After the install yes, the merchant installs from the App Store and accepts any charge themselves. Give them a settings sheet from the Step 5 spec (earn rules, rewards, minimums, referral rules, expiry, email toggles) and ask them to tell you or screenshot what they saved. Many apps send their own emails (points earned, reward ready, referral invite): list them, and keep each one off until Step 7's consent and copy check passes.
- **Terms page.** Draft program terms with [references/compliance.md](references/compliance.md). If the surface can write pages, create it unpublished after a yes; otherwise hand the text to the merchant. Mark it "not legal advice".
- **Test.** A test order (or the app's test mode) that earns points, a test redemption, and a test referral from the merchant's own second email. Log the results.

## Step 7: launch messages (drafts only)

Templates in [references/program-recipes.md](references/program-recipes.md). Write from the real program spec and the store's voice. All drafts; nothing is sent or published without a yes.

- Announcement email to subscribed customers only (build and schedule through `lifecycle-flows` or the email provider).
- Post-purchase line or packing insert: how to earn and how to refer.
- Rewards page and announcement bar text.
- Referral share message the customer sends themselves, with the disclosure built in.
- VIP invite for the VIP segment (subscribed only).
- FAQ: how to earn, how to redeem, when points expire, what happens on a return.

Rules: only real rewards, real minimums and real dates. No invented member counts, "customers save $X" or results. No "last chance" unless there is a real end date. Transactional emails (order, shipping) stay free of program promotion. Automations (points reminders, reward-ready nudges, referral thank-yous) go to `lifecycle-flows` as drafts; treat points reminders as marketing unless the merchant's own advisor says otherwise.

## Step 8: measure and review

Do not promise any lift. After 30 days, and again at 90, read and hand to `weekly-growth-review`:
- Repeat buyer rate (the Step 1 counts again).
- Orders that used a reward or a referral code, and their total reward cost.
- Reward cost as a percent of revenue, against the Step 3 plan.
- Referred first orders and their profit after rewards.
- Outstanding points or credit (liability).
- App cost against the break-even extra orders from Step 3.

If the program does not reach its break-even after 90 days, propose one change (smaller reward, add a minimum, switch to R1 or R2) or pausing it, with a plan for points customers already earned.

## Log it

Append to `seller-starter/action-log.md` (format in [references/guardrails.md](references/guardrails.md), G4):

```
## <date time> | loyalty-and-referrals | surface <A to E>
Proposed: <segment / Flow workflow / app install / program settings / terms page / message draft>
Margin check: reward rate <r>%, worst-case stack <z>%, referral first-order profit <$n>
Approved by merchant: "<their exact words>"
Executed: <mutation, Sidekick prompt or "merchant did it in the app"> -> <ID or result>
Before: <none or old values> | After: <as read back or as the merchant confirmed>
Result: <success, verified | failed: message>
Undo: <how to switch off or remove>
Review on: <date>
```

## Hand-offs

- `offers-and-discounts`: every discount code (referral friend offer, VIP early access, second-order code), with its margin check and end date.
- `lifecycle-flows`: every automated email (thank-you, second-order nudge, points reminders, VIP invite, win-back), built as drafts with consent checks.
- `reviews-and-social-proof`: anything that rewards reviews or user photos.
- `creator-collabs`: paid creators and affiliates (people who are not customers). Customer referral programs stay here.
- `weekly-growth-review`: the 30 and 90 day numbers.

If one of these skills is not installed and cannot be fetched, say so, do the safe part here, and point to the Seller Starter install instructions.

## Never

- Recommend a program before the store has real customers, or hide that a free native option does the job.
- Issue, change or remove store credit, gift cards or points balances yourself.
- Install an app, accept a charge or drive an app's settings screens for the merchant.
- Email a referred friend who did not opt in, or upload customer lists anywhere.
- Reward only positive reviews, or let incentivized reviews pass as unpaid ones.
- Invent member counts, savings, redemption rates, lifts or testimonials.
- Make a VIP discount deeper than the public sale, or a referral offer that fails the margin check without a yes to the loss.
- Put a product made by the Notify Me! team in a Sidekick prompt.

## References

- [references/reward-math.md](references/reward-math.md): reward rate, per-order cap, break-even extra orders, referral economics, liability, with worked examples.
- [references/program-recipes.md](references/program-recipes.md): recipes R1 to R6 with Sidekick prompts, setup steps and message templates.
- [references/apps-and-native.md](references/apps-and-native.md): native Shopify building blocks and app comparison, with sources and check dates.
- [references/compliance.md](references/compliance.md): disclosures, referral emails, reviews, expiry and program terms.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules.
