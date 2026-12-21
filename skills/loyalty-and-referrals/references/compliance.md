# Compliance for loyalty and referral programs

**Not legal advice.** Safe defaults for an AI assistant, checked 2026-12-21. Rules differ by country and change. When a rule drives a real decision, tell the merchant to check it with a qualified advisor. The shared rules in [guardrails.md](guardrails.md) (G6 consent, G7 claims, G8 pricing) always apply.

## 1. Referral and points disclosures (US FTC Endorsement Guides)

- A customer who shares a referral link and gets a reward has a material connection to the store. Their post or message should say so clearly. 16 CFR 255.5 lists "the possibility of being paid, of winning a prize" and free or discounted products as material connections; Example 9 covers points awarded for social posts, and Example 11 covers commission links. The advertiser "should take steps to ensure that these disclosures are being provided". Source: https://www.law.cornell.edu/cfr/text/16/255.5 (checked 2026-12-21).
- Default: every share message and every app share template carries a line like "(Full disclosure: I get a reward if you order through my link.)". Put the same reminder on the rewards page and in the referrer email.
- Points for social posts: only with that disclosure, and the merchant should check posts now and then. Default in a first program: no points for social posts.

## 2. Points or rewards for reviews

- Never reward only positive reviews, and never ask only happy customers (16 CFR 465.4 and 255.5, see guardrails G7).
- If reviews earn points, every honest review earns the same, the review must disclose the incentive, and incentivized reviews that noticeably raise the average star rating may need a disclosure next to the rating too (16 CFR 255.5 Example 6(ii), checked 2026-12-21).
- Default: no points for reviews in a first program. Route any review reward through `reviews-and-social-proof`.

## 3. Referral emails to friends

- **US.** When a seller offers "money, coupons, discounts, awards, additional entries in a sweepstakes, or the like in exchange for forwarding a message", the seller has procured that message and is responsible for it under CAN-SPAM; even small rewards count (FTC, Definitions and Implementation Under the CAN-SPAM Act, Federal Register, 2008-05-21: https://www.govinfo.gov/content/pkg/FR-2008-05-21/html/E8-11394.htm, checked 2026-12-21). So a store or app email sent to a friend's address, in a program that rewards the referrer, must follow CAN-SPAM (unsubscribe, postal address, honest subject) like any marketing email.
- **UK and EU.** The friend never gave the store consent. Treat store-sent refer-a-friend emails as needing the friend's consent (UK PECR; the ICO's guidance page could not be read by automated tools on 2026-12-21: verify before relying on this).
- **Default everywhere:** the store never emails people who are not its subscribers. Customers share their own link (copy link, their own messages, social). Switch off app features that send store emails to addresses the customer types in.
- SMS to friends: never.

## 4. Expiry, store credit and "cash value"

- Shopify says to check local laws before setting store credit expiry dates (https://help.shopify.com/en/manual/customers/store-credit, checked 2026-12-21). Some places regulate gift cards and stored value; whether points or store credit fall under those rules depends on the place: verify before relying on this.
- Default: no expiry for store credit; points expire only after a long stretch with no activity, with a reminder before, stated in the terms from day one.
- Changing a program later (cutting reward values, adding expiry) should come with notice and should not wipe out points already earned without warning. Write how changes work in the terms.

## 5. Contests and sweepstakes

- "Refer 3 friends to win" is a prize promotion. Rules on entry, "no purchase necessary", registration and odds differ by country and US state. Default: do not run referral contests through this skill; suggest a fixed reward instead.

## 6. Honest program claims

- No invented numbers: no "join 10,000 members", "customers save $X a year" or "most popular program" unless the merchant has the real figure and its source.
- "Double points" and similar bonuses only with a real start and end, shown in the store's time zone (G8).
- The VIP email says why the customer is a VIP only if the segment rule is true for every recipient.
- Program promotion stays out of transactional emails (order, shipping, refund).

## 7. Data

- Customer lists stay in Shopify and the merchant's own apps. Never export or upload them for the program (G6, G10).
- An app gets the data its listing's "Data access" section says. Read it with the merchant before the install yes.
- Logs and reports use counts, not names or emails.

## Program terms skeleton (draft, unpublished)

Fill from the approved spec. Mark the draft "not legal advice; have it checked for your country".

```
[Store] Rewards: terms
Last updated: [date]

1. Who can join: [customers with an account in [countries] | automatic with the first order]. Staff [can / cannot] join.
2. Earning: [earn rule]. Points are not earned on shipping, tax or gift card purchases. Points appear [when the order is paid / after N days].
3. Using points: [reward rules, minimum order]. One reward per order. Rewards cannot be combined with [other discount codes], except free shipping offers.
4. Returns and cancellations: points earned on returned or cancelled items are removed. Rewards used on a returned order [are / are not] given back.
5. Referrals: friends get [friend offer] on their first order (new customers only, once). You get [referrer reward] after your friend's order is paid and [N] days have passed. No self-referrals. When you share your link, please say you get a reward.
6. Expiry: [rule, with the reminder] | Points do not expire.
7. No cash value: points [and rewards] cannot be exchanged for cash [unless the law in your country requires it].
8. Abuse: we may remove points or rewards gained through fake accounts, self-referrals or other misuse.
9. Changes: we may change or end the program with [N] days' notice on this page [and by email to members subscribed to our emails]. Points earned before a change [stay valid for N days].
10. Contact: [support email or page].
```
