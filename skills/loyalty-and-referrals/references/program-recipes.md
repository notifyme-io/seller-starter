# Program recipes and launch message templates

Each recipe says what it is for, when not to use it, what it costs, and how to set it up on each surface. Every write needs a yes (G2), every customer-facing message is a draft until a yes (G1), and every step is logged (G4). Margin checks come from [reward-math.md](reward-math.md).

Verification status: segment queries follow Shopify's segment query language reference; `segmentCreate` arguments and its `write_customers` scope come from shopify.dev; Flow trigger and action names come from Shopify Help. All checked 2026-12-21 from the docs. None of the mutations below were run against a real store for this skill (the preview store refuses customer scopes), so read `userErrors` and read back after every write.

## Shared pieces

### Create a segment (surface C, or B through the raw Admin API fallback)

```graphql
mutation CreateSegment($name: String!, $query: String!) {
  segmentCreate(name: $name, query: $query) {
    segment { id name query }
    userErrors { field message }
  }
}
```

```json
{"name": "Repeat buyers (Seller Starter)", "query": "number_of_orders >= 2"}
```

Read back the size without personal data:

```graphql
query { customerSegmentMembers(first: 1, query: "number_of_orders >= 2") { totalCount } }
```

Admin path: Customers, then Segments, then Create segment, type the query, Save segment.

Sidekick prompt:
```
Create a customer segment called "Repeat buyers (Seller Starter)" with the filter number_of_orders >= 2. Show me how many customers are in it before saving.
```

### Flow: tag customers who join a segment

Sidekick prompt:
```
In Shopify Flow, build a workflow called "Tag VIP customers (Seller Starter draft)".
Trigger: Customer joined segment, for the segment "[segment name]".
Action: Add customer tags, tag "vip".
Do not turn the workflow on. Show me the workflow before saving.
```

Click steps (trigger and action names checked 2026-12-21; button labels may differ slightly): Apps, then Flow, Create workflow, Select a trigger, search "Customer joined segment", pick the segment, add the action "Add customer tags" with `vip`, name it with "(Seller Starter draft)", Save, leave it off. Turn on only after a yes. On surface C the AI Toolkit can build Flow automations (since Fall '26): create it off and show it.

Removing the tag when a customer leaves the segment needs a second workflow or a scheduled check; say so if the merchant wants tags to stay accurate.

## R1. Thank-you and second-order nudge (no app)

- **For:** stores with first orders, before any program.
- **Not for:** stores with 0 real orders.
- **Cost:** free; an optional second-order code costs its discount.
- **Setup:**
  1. Segment "First-time buyers, recent": `number_of_orders = 1 AND last_order_date >= -60d AND email_subscription_status = 'SUBSCRIBED'` (the merchant picks the window).
  2. Hand the post-purchase thank-you and a second-order email to `lifecycle-flows` (built as drafts, consent filter on).
  3. Optional single-use second-order code: hand to `offers-and-discounts` (unique codes, once per customer, end date, minimum order, margin checked). Default: no code in the first message.
  4. Optional: a handwritten thank-you card in the first orders. It costs a few minutes and nothing in margin.

## R2. VIP list and early access (no app)

- **For:** stores with some repeat buyers.
- **Not for:** stores where nobody has ordered twice yet.
- **Cost:** free (early access costs nothing beyond the sale itself).
- **Setup:**
  1. Pick the VIP rule from the store's own counts: read `customerSegmentMembers` totals for `amount_spent >= 100`, `>= 200`, `>= 300` (or `number_of_orders >= 3`) and let the merchant choose the group size they can look after.
  2. Create the segment (shared piece), optionally the Flow tag workflow.
  3. VIP early access code: `offers-and-discounts` recipe 10 (segment-only, starts 24 to 48 hours before the public sale, ends when it starts, never deeper than the public sale).
  4. VIP invite email (template below) through `lifecycle-flows` or the email provider, subscribed VIPs only.
  5. Other perks, cheapest first: first look at new products, a free sample in the box, free shipping (check its cost in reward-math section 6).

## R3. Manual referral (no app, a handful of fans)

- **For:** a store with a few enthusiastic buyers who already recommend it, where an app is not worth it yet.
- **Not for:** more than about ten referrers; tracking by hand stops working (Seller Starter's default, not a benchmark).
- **Cost:** the friend offer and the referrer reward (reward-math section 4), plus the merchant's time.
- **Setup:**
  1. Ask the fan first (the merchant does this personally). Only people who said yes get a code.
  2. One code per fan, for friends: for example `ANNA15`, 15% off, minimum order, once per customer, a usage limit, an end date, combines with shipping only. Create through `offers-and-discounts`. Limiting a code to people who have never ordered is unreliable for guest shoppers (verify before relying on this), so the merchant checks each order before rewarding.
  3. Each week, read orders that used the code (needs `read_orders`): `orders(first: 50, query: "discount_code:ANNA15") { nodes { name createdAt displayFinancialStatus } }`. Show order names and status only.
  4. For each paid order past the return window, the merchant rewards the fan by hand: store credit from the customer profile (Customers, the customer, Store credit, Edit), or a single-use thank-you code from `offers-and-discounts`. You never issue store credit yourself.
  5. Give the fan the share message template below, with its disclosure line.

## R4. Referral program with an app

- **For:** stores with buyers who share, once manual tracking is a chore.
- **Cost:** app plan plus rewards; some referral apps charge a fee on each referred sale (see [apps-and-native.md](apps-and-native.md)). Run reward-math section 4 with the real fee.
- **Setup:**
  1. Compare at least two apps from [apps-and-native.md](apps-and-native.md). Tell the merchant the monthly cost, any per-sale fee and what data the listing says the app can see. Install only after a yes; the merchant installs and accepts any charge.
  2. Give the merchant this settings sheet to enter in the app:

```
Friend offer: <for example 15% off first order, minimum $X, new customers only, one use>
Referrer reward: <for example $5 off code with minimum $Y | points | free product>
When the referrer is rewarded: after the friend's order is paid and <N> days (the return window) have passed
Self-referral: blocked (same email, same address, same payment where the app supports it)
Refunds and cancellations: reward reversed or not issued
Friend emails sent by the app: OFF (customers share their own link)
Referrer emails: only to customers subscribed to marketing
Program end or review date: <date>
```

  3. Turn off any "email your friends" feature that sends from the store to addresses the customer types in, unless the merchant has checked it against [compliance.md](compliance.md).
  4. Test with the merchant's own second email: share link, friend order, reward after the wait.
  5. Launch messages from the templates below.

## R5. Points program with an app

- **For:** stores with steady orders and a product people re-buy, where reward-math section 3 gives a break-even the merchant believes.
- **Not for:** one-time-purchase products, or margins that fail section 2.
- **Cost:** app plan (free plans exist for small order volumes) plus rewards.
- **Setup:**
  1. Same app comparison and install gate as R4.
  2. Settings sheet:

```
Earn: <1 point per $1 of product subtotal after discounts; no points on shipping, tax, gift cards>
Extra actions: <create an account: N points | birthday: N points, only if birthdays are collected with consent>
Rewards: <100 points = $5 off orders of $40+ | 200 points = free <product>>
One reward per order: yes
Combines with: shipping discounts only
Points on refunds: removed
Expiry: <none | after N months without activity, with a reminder first>
App emails: points earned / reward ready / expiry reminder: OFF until consent and copy are checked
Program page and on-site widget: <yes / no>
Review date: <30 and 90 days>
```

  3. Do not add points for reviews or social posts in the first version. If the merchant wants them later, route through `reviews-and-social-proof` and [compliance.md](compliance.md).
  4. Test: earn on a test order, redeem a reward, refund and check the points are removed.

## R6. VIP tiers

- **For:** stores with many repeat buyers and months of points data.
- **Not for:** a first program.
- **Cost:** usually a paid app plan, plus perks per tier.
- **Setup:** two or three tiers at most, thresholds from the store's own spend distribution (R2 step 1), perks that cost little (early access, free shipping, a gift at tier entry) priced with reward-math section 6. Tiers usually reset or are reviewed yearly; state how in the terms.

## Launch message templates (drafts)

Fill brackets from the approved program spec and the store's voice. Never add numbers that are not in the spec. Marketing emails go only to subscribed customers; the provider adds the unsubscribe link and postal address (check they are on).

### Announcement email

```
Subject: You now earn rewards at [Store]
Preview: [Earn rule in a few words, for example "1 point for every $1"]

Hi [first name or "there"],

From [start date], every order at [Store] earns rewards:
- [Earn rule]
- [Reward rule, including the minimum order]
- [Referral rule, if any: "Share your link: friends get X, you get Y after their order ships"]

Your points show in your account at [account link].
[Button: See how it works] -> [rewards page]

Full terms: [terms page link]
```

### Packing insert or post-purchase line

```
Thank you for your order.
Every $1 you spend at [Store] earns [e] point. [R] points = [reward] on orders of [minimum] or more.
Know someone who would like [product type]? Share your link from your account: they get [friend offer], you get [referrer reward].
Terms: [short link]
```

### Referral share message (the customer sends it themselves)

```
I've been using [product] from [Store] and like it. Here's [friend offer] on your first order: [personal link].
(Full disclosure: I get [referrer reward] if you order through my link.)
```

Keep the disclosure line in every version the app or page offers, including social posts.

### VIP invite

```
Subject: Early access for you, [first name or "a thank you"]
Because you have [VIP rule in plain words, for example "ordered from us 3 or more times"], you can shop our [sale name] early: from [start date time] to [end date time, store time zone], before it opens to everyone.
[Button: Shop early access] -> [collection link]
Your code: [code], [offer], ends [end date time].
```

Only send it if the segment rule is true for every recipient, and the code exists with that exact end date.

### Rewards page and announcement bar

- Bar: "Earn [e] point per $1. [R] points = [reward]. [Join / Learn more]" (no "limited time" unless there is an end date).
- Page: how to join, how to earn, how to redeem, the minimum order, expiry, what happens on a return, referral rules, link to terms, contact.

### FAQ

```
How do I join? [Create an account / it is automatic with your first order]
How do I earn? [Earn rule; what does not earn: shipping, tax, gift cards]
How do I use my points? [Redeem steps; minimum order; one reward per order]
Do points expire? [Expiry rule, or "No"]
What happens if I return an order? [Points removed for returned items]
How do referrals work? [Friend offer, referrer reward, when it is given]
Can the program change? [Yes, with notice as described in the terms]
```
