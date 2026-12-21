# Promises, shipping-time rules and the returns flow

**Checked 2026-12.** Shopify paths come from the help pages under Sources, read on 2026-12-21. Laws are summarised for orientation only. **This is not legal advice.** If the merchant sells to the EU, the UK or the US and is unsure, they should check the source or ask a professional.

## 1. Promise sheet worksheet

The promise sheet is a few lines the merchant agrees once and that every surface copies word for word: contact page, Inbox automatic first replies, instant answers, FAQ, reply library, knowledge base, and the policies. One set of words means no shopper sees two different promises.

### Reply time

Ask, and write down the answers:
1. On which days do you check messages? (For example Monday to Friday.)
2. At what times, roughly? (For example 8am and 7pm.)
3. What time zone?
4. In a busy or bad week, what is the longest a message might wait before you see it?

Then:
- Take the **worst normal gap** from question 4, not the best case. If a message sent on Friday evening is seen on Monday morning, the promise must cover that.
- Round it **up** to whole business days (or hours, if they really check several times a day, every day).
- Write it with the days and time zone: "We reply within [N] business day(s), [days], [time zone]."
- Never "24/7", "instant" or "within minutes" for human replies. The Inbox agent answering at night does not make human support 24/7.

Add an **away note** for holidays or when the merchant is travelling: the dates, the new reply time, and whether orders still ship. Put it on the contact page and in the Inbox first replies at the same time, and remove both afterwards. Log both changes.

### Processing and delivery time

- **Processing time**: from order to handing the parcel to the carrier. Ask what it really is on a busy week. Made-to-order and preorder items get their own line.
- **Delivery time**: per region, from the shipping policy, carrier service or `shipping-setup`. Never shorter than the carrier's own estimate.
- The shopper-facing promise is processing plus delivery, written as a range or "within [N] business days".

### Returns lines

Window, when it starts (delivery), condition (unused, tags on, and so on), who pays return shipping, final-sale items, exchanges, how to start a return, when the refund is issued. These must match the written refund policy and the return rules in section 3. If they do not, fix the policy first.

### Channels

Where shoppers can reach the store (chat, contact form, email), and which channels the merchant does not answer (for example "we don't answer DMs, please use chat"). Only list what someone really reads.

## 2. Keeping shipping-time promises

The legal rules on stated shipping times (for example the US FTC Mail Order Rule, [16 CFR 435.2](https://www.law.cornell.edu/cfr/text/16/435.2)) are summarised, with sources, in `policies-and-compliance` (`references/policy-drafting.md`, "Region add-ons"). Not legal advice.

What support does with them: state a processing time the merchant can keep, track it, and send the `delay` reply from [faq-and-replies.md](faq-and-replies.md) as soon as a promise will be missed. The reply gives a new date the merchant can meet, or says there is none yet, and offers to cancel with a full refund. Other countries have their own rules; do not assume the US rule applies elsewhere.

## 3. Returns decisions

Go through these with the merchant and write the answers in the support plan before touching any setting.

1. **Window**: how many days, starting from when? Shopify's options are No returns, 14, 30, 90, Unlimited or Custom days, starting from delivery of the item or delivery of the last item in the order.
2. **Return shipping**: free, a flat fee, or the customer pays and arranges it.
3. **Restocking fee**: none, or a set amount. If yes, it must be in the written policy.
4. **Final sale**: which products or collections cannot be returned (custom, personalized, perishable, hygiene items, sale items if the merchant wants).
5. **Exchanges**: offered or not, and how (see section 5).
6. **Damaged or wrong item**: who pays, whether a photo is needed, replacement or refund.
7. **Refund method and timing**: back to the original payment, or store credit if the law allows it where the buyer is. When does the merchant issue it (on approval, when the item arrives back, after inspection)?
8. **Self-serve returns**: let customers request returns and cancellations from their account, or ask them to use the contact page.
9. **Markets**: different rules for different markets (for example EU buyers, section 6).

## 4. Shopify settings (the merchant does these)

No Admin API changes return rules or self-serve settings for this skill. Give the steps with the agreed values, get a yes, and log what the merchant changed.

### Return rules

Settings > Policies > Return and cancellation rules ([return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules), checked 2026-12):
- Set the window and "starting from" (decision 1), return shipping cost (2), restocking fee (3) and final sale items (4). Rules can differ by market (9).
- **If return rules are off when an item is bought, Shopify treats returns for that item as having no time limit.** If the merchant does not accept returns, choose **No returns** instead of turning the rules off.
- Rule changes only apply to orders placed after the change.
- The written refund policy can be generated from the rules with **Use automated policy** ([policies](https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos), checked 2026-12). If the merchant keeps a hand-written policy, the two must say the same thing.

### Self-serve returns and cancellations

([setup](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup), checked 2026-12)
- Needs **new customer accounts** (Q1 in [queries.md](queries.md)).
- Turn it on in Settings > Customer accounts > Order actions > Manage. On stores without that section: Settings > Customer accounts, "Self-serve returns and cancellations".
- Customers request a return from their account orders page. Customer account links look like `https://shopify.com/<store ID>/account`. Add a visible link to the account orders page (Content > Menus, menu item type "customer account page", W3 in [queries.md](queries.md)).
- Shopify says customers **cannot request exchanges** through self-serve returns.
- **The merchant reviews every request.** Nothing is approved automatically by this skill.

## 5. Request handling flow (run by the merchant)

1. **Notification.** A return request notification arrives (Settings > Notifications > Staff order notifications), or a message comes in through the contact page or chat.
2. **Review.** Merchant opens the order in Orders, checks the request against the return rules and policy.
3. **Approve or decline.** In the order. If declining, a short reply that quotes the policy line ([faq-and-replies.md](faq-and-replies.md) `return`). The customer gets Shopify's return notification (Customer notifications, "Returns and cancellations").
4. **Label or instructions.** Merchant creates or uploads a return label, or sends return instructions, per decision 2.
5. **Receive.** When the item arrives, the merchant checks its condition and records the return on the order in Shopify admin.
6. **Refund.** Merchant issues the refund (or store credit) from the order in Shopify admin, per decision 7.

Exchanges: since self-serve cannot request them, handle them by message. Two common ways: the customer returns the item for a refund and places a new order, or the merchant approves the return and creates the replacement order manually. The merchant chooses and the FAQ says which.

Damaged or wrong item: ask for order number and photo (`damaged` reply), merchant decides replacement or refund, and logs the cause (packaging, carrier, picking) to fix it at the source.

You never approve, decline, refund, cancel, create labels or issue store credit (G5).

## 6. EU and UK buyers

The legal summary (EU 14-day withdrawal, its exceptions, the UK 14-day cancellation period) lives in `policies-and-compliance` (`references/policy-drafting.md`, "Region add-ons"). Not legal advice. This section covers only the Shopify settings support runs.

**EU.** On top of the 14-day withdrawal right, since **19 June 2026** (Directive (EU) 2023/2673) sellers must offer an electronic way to withdraw. Shopify's return rules page lists settings that support this ([return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules), background: [EU right of withdrawal](https://help.shopify.com/en/manual/compliance/legal/eu-right-of-withdrawal), both checked 2026-12):
1. Turn on self-serve returns and cancellations.
2. Set cancellation rules to **Until item is fulfilled**.
3. Set a return window of **at least 14 days**, starting from **delivery of the last item**, with **Extend to account for weekends or holidays** on.
4. Add a visible link to customer account orders (Content > Menus).
5. Refund within 14 days of a cancellation request.

Shopify notes that these settings alone do not make a store compliant. The merchant is responsible.

**UK.** The cancellation period normally ends 14 days after the goods reach the buyer ([regulation 30](https://www.legislation.gov.uk/uksi/2013/3134/regulation/30), checked 2026-12). In Shopify that means a UK market return window of at least 14 days starting from delivery of the last item. Exceptions and refund deadlines: see `policies-and-compliance`.

Other countries: ask where the merchant's buyers are and point them to the official source. Do not summarise a law you have not checked.

## Sources (all checked 2026-12)

- Return rules: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules
- Self-serve returns setup: https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns/setup
- Store policies and automated policy: https://help.shopify.com/en/manual/checkout-settings/refund-privacy-tos
- EU right of withdrawal: https://help.shopify.com/en/manual/compliance/legal/eu-right-of-withdrawal
- FTC Mail Order Rule: https://www.law.cornell.edu/cfr/text/16/435.2
- UK Consumer Contracts Regulations 2013, regulation 30: https://www.legislation.gov.uk/uksi/2013/3134/regulation/30
