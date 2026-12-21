# Copy and subject lines from real facts

The goal is an email the merchant would be happy to sign: true, specific, short. Not legal advice. Checked 2026-12.

## 1. Build the fact sheet first

Before writing a word, list every fact the email may use, with where it came from:

| Fact | Value | Source |
|---|---|---|
| Product name | Cedar & Moss 8 oz | Store product (read 2027-01-05) |
| Price | $28 | Store product |
| Launch date | 2027-01-11 | Merchant, in chat |
| Shipping | [from shipping policy] | Policy page |
| Discount | none | Discounts list |

Rules:
- Every claim in the subject, preview text and body must trace to a row. If it does not, delete it or ask the merchant.
- Re-read prices, stock and discounts on the day of the send. Things change between draft and send.
- No numbers that are not real: no "1,000 happy customers", no "selling fast", no stock counts unless real and wanted, no star ratings unless they come from a real reviews app and are shown as they are.
- No reviews or quotes you wrote or "polished" (G7). Real customer quotes only with the merchant's confirmation they are real and permitted.

## 2. Subject lines

Offer 3 options. Each must be true on the day it lands.

Patterns that work without inventing anything:
- **Plain news:** "[Product] is back", "We are open", "New: [product]".
- **Specific benefit from the description:** "[Product]: [real feature]".
- **Real deadline:** "Order by [confirmed date] for [occasion]", only with a real cutoff.
- **Question tied to the content:** "Which scent for a cold evening?" when the email answers it.

Banned:
- Fake "Re:" or "Fwd:", or anything pretending to be a personal reply (Gmail sender guidelines; CAN-SPAM forbids misleading subjects).
- ALL CAPS words and runs of punctuation or emoji.
- Fake urgency: "last chance" when it is not, timers that reset, "only 2 left" without a real count (G8).
- Invented numbers, prices, discounts or "free" claims. "Free" claims are held for review (G7).
- Subject text inside the sender display name. The display name is the store name.

Personalization in Shopify Messaging: up to 2 values in the subject and preview text and up to 10 in the body (first name, last name, email, city, state, country), each with a default value for customers where the field is empty ([create campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/create-campaigns), checked 2026-12). Use the first name sparingly; always set a default such as "there".

## 3. Preview text

The line inboxes show after the subject. Use it to add the second real fact, not to repeat the subject. Example: subject "Lavender Field is back", preview "8 oz soy candle, $28, ships from [real dispatch time in the policy]".

## 4. Body structure

1. One headline that says the news.
2. Two or three short sentences in the store's voice.
3. Real product blocks: image, name, price, link.
4. One main button with a clear label ("Shop the candles", "See what is new").
5. Terms in plain words if there is an offer: amount, products, end date and time zone.
6. Footer: unsubscribe link and store postal address (Shopify adds both; other providers need them in the template).

Keep promotions out of order, shipping, refund and account emails (Gmail asks the same of bulk senders).

## 5. Sidekick and AI-written text

Sidekick can generate a subject and body inside the Shopify Messaging editor, and the merchant is responsible for accuracy ([generate text](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/generate-text), checked 2026-12). Check its output against the fact sheet the same way.

## 6. Accessibility and readability

- Alt text on every image that carries meaning; the email must make sense with images off.
- The button label says where it goes. No "click here".
- Real text, not text baked into images.
- Enough contrast between text and background; a readable font size on phones.
- Shopify Messaging does not spell-check, so read it aloud or run a spell check before the test send.
- Emails are not translated. If the segment includes several languages, split by `customer_language` and write each version, or keep it in the store's main language.

## 7. Claims hold

Do not send until a human has reviewed any line about health, disease, cures, weight loss, appearance change, safety, "natural" or "non-toxic" type claims, or "free" offers (G7). Candles and similar products: no health or mood claims beyond what the merchant can support.
