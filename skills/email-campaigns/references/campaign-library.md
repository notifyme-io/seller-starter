# Campaign library

One entry per campaign type. Every entry assumes the rules in [copy-and-subject-lines.md](copy-and-subject-lines.md) and [send-checklist.md](send-checklist.md). Segment queries are in [segments.md](segments.md). "Measure" means compare with the store's own earlier sends, never with an outside rate ([results-review.md](results-review.md)).

Subject ideas use brackets for real facts. Fill them from the fact sheet or drop the idea.

## Regular newsletter

- **Goal:** keep the store in mind between purchases, with something useful or new.
- **Audience:** all subscribers, or engaged subscribers if the list is large or has not been emailed for a while.
- **Timing:** same weekday each time, every 2 weeks or monthly (see [campaign-calendar.md](campaign-calendar.md)).
- **Facts needed:** one real story or update (how a product is made, care or use tips, a new item, a behind-the-scenes note), real products to show, any real offer with its end date.
- **Subject ideas:** "[What is new this month at Store]"; "How we make [product]"; "[Number of real tips] ways to use [product]" (only if the email has exactly that many).
- **Outline:** one main story, 1 to 3 real products, one main button, short sign-off in the store's voice.
- **Exclusions:** people who received a moment campaign in the last few days.
- **Measure:** clicks, unsubscribes, spam complaints, orders.

## Launch (store or product line)

- **Goal:** tell people who signed up early that they can buy now.
- **Audience:** all subscribers (early sign-ups). On a new list this is usually small.
- **Timing:** launch day, after the store is live and checkout is tested. A reminder only if there is a real launch offer with a real end date, sent before it ends to people who did not order.
- **Facts needed:** launch date, products, prices, URLs, images, shipping policy, launch offer (only if created in `offers-and-discounts`, with an end date).
- **Subject ideas:** "We are open: [Store name]"; "[Product line] is here"; "[Real offer] until [real end date]".
- **Outline:** what the store is in one line, the products, how shipping works, one button to shop.
- **Exclusions:** for the reminder, anyone who has ordered since the launch email.
- **Measure:** sessions, orders and sales from the email; unsubscribes.

## New product

- **Goal:** introduce one new product to people likely to want it.
- **Audience:** subscribers who bought from the same collection or product type, plus engaged subscribers. Exclude people who already bought it.
- **Timing:** when it is live and in stock.
- **Facts needed:** name, price, what makes it different (from the product description), photos, stock state.
- **Subject ideas:** "New: [product name]"; "Meet [product name], [one real fact]".
- **Outline:** the product, why it exists, who it is for, one button.
- **Exclusions:** `products_purchased MATCHES (id = ...)` for the new product.
- **Measure:** clicks to the product page, orders of that product.

## Restock

- **Goal:** tell interested people a sold-out product is back.
- **Audience:** subscribers who bought that product or product type, or engaged subscribers. People who asked to be notified need a back-in-stock tool (see SKILL.md, "Restock and preorder announcements").
- **Timing:** after the stock is actually in the store and sellable, not when the supplier ships.
- **Facts needed:** product, price, current stock state read from the store on the day. Never a stock count unless it is the real number and the merchant wants to show it.
- **Subject ideas:** "[Product] is back in stock"; "Back: [product]".
- **Outline:** it is back, the product, one button.
- **Exclusions:** people who received a back-in-stock alert for it from an app; recent buyers of it.
- **Measure:** orders of that product, how fast it sells compared with the last restock.

## Seasonal or holiday

- **Goal:** help people buy for a real occasion their customers mark.
- **Audience:** all subscribers or engaged subscribers; a buyer segment for a gift reminder.
- **Timing:** from the date rules in [campaign-calendar.md](campaign-calendar.md), early enough to meet the confirmed shipping cutoff. Ramp volume ahead for big sends.
- **Facts needed:** the occasion date, products that fit, shipping cutoff from the policy and carrier, any real offer with an end date, gift options that really exist (gift wrap, gift cards, gift notes).
- **Subject ideas:** "Gifts for [occasion] from [Store]"; "Order by [confirmed cutoff] for [occasion]"; "[Real offer], ends [date]".
- **Outline:** occasion, 2 to 4 products, cutoff, one button.
- **Exclusions:** people who already ordered for the occasion (orders since the first email).
- **Measure:** orders before the cutoff; unsubscribes (seasonal sends often raise them, so compare with the same send last year if there is one).

## Sale or offer

- **Goal:** announce a discount the merchant already decided and created.
- **Audience:** depends on the offer's rules (all subscribers, first-time buyers only, past buyers).
- **Timing:** start of the offer; one reminder before the real end date is fine.
- **Facts needed:** the discount as it exists in the store: code or automatic, amount, products, minimums, end date and time zone. For "was" prices, the pricing rules in G8.
- **Subject ideas:** "[Amount] off [products] until [date]"; "Last day: [offer]" (only on the real last day).
- **Outline:** the offer in one line, terms in plain words, products, button.
- **Exclusions:** customers the offer does not apply to.
- **Measure:** orders using the code, sales, margin after discount.

## Store news

- **Goal:** tell customers about a real change: new shipping country, new policy, a pop-up, a closure for holidays.
- **Audience:** customers affected (for example by country with `customer_countries`).
- **Timing:** before the change takes effect.
- **Facts needed:** the change, the date, the policy page link.
- **Subject ideas:** "We now ship to [country]"; "Holiday break: orders ship from [date]".
- **Outline:** what changes, when, what to do, link to the policy.
- **Exclusions:** none usually; keep it short.
- **Measure:** replies, clicks to the policy page, support questions.

## Re-permission (one-time, unclear consent)

- **Goal:** ask people with unclear consent to opt in, once.
- **When:** only if the merchant has contacts whose consent is unclear and a lawful way to reach them. Shopify advises leaving unclear-consent contacts out and sending them one opt-in email later ([volume consistency](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/volume-consistency), checked 2026-12). Not legal advice: in the UK, EU and Canada, emailing people without consent to ask for consent can itself break the rules; check locally before sending.
- **Audience:** only that group, never mixed with subscribers.
- **Outline:** who the store is, why they are hearing from it, one button to subscribe, nothing promotional.
- **Measure:** how many opted in. Everyone else stays excluded.
