# FAQ question bank and reply library

Every answer and reply is filled only from a source: the promise sheet, a published policy, a store setting, product data, or the merchant's own words (logged as "merchant said" with the date). If a question has no source, leave it out of the FAQ and list it as "decide first" in the support plan. Never fill a gap with a typical answer from another store.

Placeholders in square brackets, for example `[processing time from promise sheet]`, must all be replaced before anything is shown to shoppers. A draft with a placeholder left in it is not ready.

## Part 1: FAQ question bank

Pick only the questions that apply to this store and that have a source. Add the merchant's own top questions from real messages first. A short FAQ with true answers beats a long one with guesses.

| # | Question (shopper's words) | Source to fill it from | Notes |
|---|---|---|---|
| 1 | How long will my order take to arrive? | Promise sheet: processing time plus delivery time per region; shipping policy | Use the slowest normal time. Same words as the shipping policy |
| 2 | How much is shipping? | Shipping rates in Settings > Shipping and delivery, or `shipping-setup` | Say where the exact cost is shown (checkout) if rates vary |
| 3 | Which countries do you ship to? | Shipping zones (`shop.shipsToCountries` on A, B, C) or merchant | If international, mention who pays duties only if the merchant knows |
| 4 | How do I track my order? | Notifications check (Step 4b) and customer accounts | "Use the link in your shipping confirmation email" plus the account orders link |
| 5 | What is your return policy? | Promise sheet returns lines; refund policy; return rules | Window, when it starts, condition, who pays return shipping |
| 6 | How do I start a return? | Returns flow (self-serve or contact) | Exact steps: account orders page, or contact page with order number |
| 7 | When will I get my refund? | Refund policy; merchant's real habit | Say when the merchant issues the refund (for example after the item arrives back). Do not promise when the bank shows it |
| 8 | Can I exchange an item? | Merchant said; refund policy | Self-serve returns cannot request exchanges, so describe the real process |
| 9 | My item arrived damaged or wrong. What do I do? | Merchant said; refund policy | Ask for order number and a photo through the contact page or chat |
| 10 | Can I change or cancel my order? | Merchant said; cancellation rules if set | Until when, and how. Never "anytime" unless true |
| 11 | Which payment methods do you accept? | Settings > Payments (merchant confirms) | List only what is switched on |
| 12 | How do I choose my size? / How do I care for this? | Product data (size chart, materials, care) | Link to the size chart or product page. If there is no data, leave it out |
| 13 | How can I contact you, and how fast do you reply? | Promise sheet reply time and channels | Same words as the contact page and Inbox first replies |
| 14 | Will this be back in stock? | Merchant said | Never promise a date. Offer "contact us" or a back-in-stock alert if one exists. Setting up alerts or preorders: `inventory-and-preorders` |
| 15 | Is my payment information safe? | Fact: Shopify's checkout handles payment | Do not claim certifications the merchant does not hold |

Final-sale, custom, personalized or perishable items: if the store sells them, add one question that says plainly which items cannot be returned, copied from the return rules.

### FAQ page skeleton

Group by topic, short answers, links to the full policy. Shopify page bodies take HTML (`body` in W1 and W2 of [queries.md](queries.md)).

```html
<p>Can't find your answer? <a href="/pages/contact">Contact us</a>. We reply within [reply time from promise sheet].</p>

<h2>Orders and shipping</h2>
<h3>How long will my order take to arrive?</h3>
<p>[processing time from promise sheet], then [delivery time per region]. Full details in our <a href="/policies/shipping-policy">shipping policy</a>.</p>
<h3>How do I track my order?</h3>
<p>[tracking answer]</p>

<h2>Returns and refunds</h2>
<h3>What is your return policy?</h3>
<p>[returns window and conditions]. Full details in our <a href="/policies/refund-policy">refund policy</a>.</p>
<h3>How do I start a return?</h3>
<p>[return steps]</p>

<h2>Products</h2>
<h3>[product question]</h3>
<p>[answer from product data]</p>

<h2>Payment and contact</h2>
<h3>How can I contact you?</h3>
<p>[channels and reply time from promise sheet]</p>
```

Check the policy links resolve on the store before publishing (`/policies/refund-policy`, `/policies/shipping-policy`). If a policy does not exist yet, fix that first with `policies-and-compliance`.

FAQ structured data (FAQPage markup) is optional and gives no rich result for a normal store since Google's 2023 change (see SKILL.md 4c). Do not add it by editing the theme in this skill.

### Draft table to show the merchant

| Question | Draft answer | Source | Status |
|---|---|---|---|
| How long will my order take? | ... | Shipping policy, promise sheet | draft |
| Can I exchange? | (none) | No source | decide first |

Status values: draft, approved, published, decide first.

## Part 2: reply library

Rules for every reply:
1. **Verify before sharing order details.** Ask for the order number and the email used at checkout, and only discuss the order with that person. In Inbox, a shopper signed in to their customer account is already identified.
2. **Never ask for card numbers, passwords or full payment details.** Not in chat, not by email.
3. **Never promise a refund, replacement, discount or exception before the merchant decides.** Use "we'll check and come back to you by [time]".
4. **Same facts as the promise sheet.** Copy the words; do not round them in the shopper's favour.
5. **One clear next step** in each reply.
6. **No marketing** (no discount pushes, no newsletter ask) inside a support reply.

Each reply has a one-word shortcut for Inbox quick replies. The merchant edits each one for the customer before sending. You never send them.

### `where`: where is my order?

> Hi [first name], thanks for getting in touch. Could you send your order number and the email you used at checkout? I'll check it right away.
>
> (After checking, if shipped:) Your order shipped on [date] with [carrier]. You can follow it here: [tracking link]. It usually arrives within [delivery time from promise sheet] of shipping.
>
> (If not shipped yet:) Your order is being prepared. We ship within [processing time from promise sheet], so it should leave us by [date]. You'll get an email with tracking as soon as it does.

### `delay`: we can't ship in time

Use as soon as the merchant knows the promised time will be missed, not after the customer asks. In the US, the FTC Mail Order Rule requires offering the buyer the choice to accept the delay or cancel for a prompt refund, with a definite new date or a statement that none can be given ([16 CFR 435.2](https://www.law.cornell.edu/cfr/text/16/435.2), checked 2026-12). Not legal advice; see [returns-and-promises.md](returns-and-promises.md).

> Hi [first name], I'm sorry: your order [order number] will not ship by the date we gave. The new expected ship date is [definite revised date] (or: we can't give a new date yet because [honest reason]).
>
> You can choose:
> 1. Keep your order and we'll ship it by [revised date].
> 2. Cancel it, and we'll refund you in full promptly.
>
> Just reply with 1 or 2. [If the merchant wants silence to mean "keep the order", say so here, and only for a delay of 30 days or less.]

### `cancel`: change or cancel an order

> Hi [first name], thanks for letting us know. Could you send your order number and what you'd like to change? [If not shipped:] Your order hasn't shipped yet, so we'll check and confirm by [time]. [If shipped:] It has already shipped, so we can't change it now, but you can return it under our [returns window] policy: [how to start a return].

The merchant makes the change or cancellation in Shopify admin. You do not.

### `return`: return or exchange request

> Hi [first name], no problem. You can return [items in policy] within [returns window] of [delivery]. [Self-serve on:] Start it from your account here: [customer account orders link]. [Self-serve off:] Reply with your order number, the item, and the reason, and we'll send the next steps.
>
> [Exchanges:] For an exchange, [the merchant's real process, for example: return the item for a refund and place a new order, or tell us the size you need and we'll check stock].

### `damaged`: damaged or wrong item

> Hi [first name], I'm sorry it arrived like that. Could you send your order number and a photo of the item [and the packaging]? We'll look at it and come back to you by [time] with how we'll fix it.

Do not promise a replacement or refund in this first reply. The merchant decides.

### `code`: discount code not working

> Hi [first name], sorry about that. Could you tell me the code you used and what message checkout showed? [Common reasons from the merchant's real code settings: minimum order of [amount], only on [products], ended on [date], one use per customer.] I'll check and come back to you by [time].

Do not create or promise a new code. That is the merchant's call (and the `offers-and-discounts` skill).

### `size`: product or sizing question

> Hi [first name], good question. [Answer from product data: size chart, measurements, material, care.] [If no data:] Let me check and come back to you by [time].

If the same product question comes up twice, add the answer to the product page or FAQ.

### `restock`: out of stock

> Hi [first name], thanks for your interest in [product]. It's sold out right now [and we expect more around [date], only if the merchant has a confirmed date]. [If no date:] We don't have a restock date yet.

No promised date without a confirmed one. Do not name an app in this reply.

### `legit`: is this store real?

> Hi [first name], fair question for a new shop. We're [store name], [one true sentence about who runs it and where]. Payment goes through Shopify's secure checkout, and our [refund policy link] and [contact page link] explain how returns and support work. Happy to answer anything else.

Only true facts. No made-up review counts, years in business, awards or addresses.

## Saving the library

Write the filled replies to `seller-starter/support-replies.md`: one heading per shortcut, then the filled text. Mark each as draft or approved. The merchant copies approved ones into Inbox > Settings > Quick replies (or their email tool's saved replies).
