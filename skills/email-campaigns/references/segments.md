# Segments and audience counts

A segment is a saved customer filter. Shopify builds them in **Customers** > **Segments** with ShopifyQL segment queries, and Shopify Messaging can send to any segment. Field names below are from Shopify's [segment query language reference](https://shopify.dev/docs/apps/build/shopifyql/segment-query-language-reference) and the Messaging help pages, checked 2026-12. Paste a query into the segment editor and check the count it shows before relying on it.

Shopify Messaging only emails customers subscribed to email marketing; it filters the rest out on its own ([subscriber list management](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management), checked 2026-12). Adding `email_subscription_status = 'SUBSCRIBED'` anyway makes the count in the editor match who can actually receive it.

## Starter queries

All subscribers:

```
email_subscription_status = 'SUBSCRIBED'
```

Engaged subscribers (Shopify's own example, for warm-up and large lists; [deliverability](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/deliverability), checked 2026-12):

```
email_subscription_status = 'SUBSCRIBED' AND (customer_added_date > -6m OR (customer_added_date <= -6m AND (number_of_orders > 0 OR shopify_email.clicked() = true)))
```

Recent buyers (last 90 days):

```
email_subscription_status = 'SUBSCRIBED' AND last_order_date > -90d
```

Subscribed, never purchased:

```
email_subscription_status = 'SUBSCRIBED' AND number_of_orders = 0
```

Bought a product (by product ID or product tag):

```
email_subscription_status = 'SUBSCRIBED' AND products_purchased MATCHES (id = 1234567890)
email_subscription_status = 'SUBSCRIBED' AND products_purchased MATCHES (tag = 'candles')
```

Has not bought a product (exclusion for a new product or restock email):

```
email_subscription_status = 'SUBSCRIBED' AND products_purchased NOT MATCHES (id = 1234567890)
```

Shopify's reference shows `NOT MATCHES` for `products_purchased` with a date; the form with `id` follows the same grammar but was not seen as an example. Confirm the count in the editor.

Did not receive a recent campaign (avoid double-mailing). `activity_id` is the marketing activity ID of that campaign; leave it out to mean "any Shopify Messaging email":

```
email_subscription_status = 'SUBSCRIBED' AND shopify_email.delivered NOT MATCHES (activity_id = 5240029206)
email_subscription_status = 'SUBSCRIBED' AND shopify_email.delivered NOT MATCHES (date > -7d)
```

Same pattern removes people who bounced or complained: `shopify_email.bounced NOT MATCHES (...)`, `shopify_email.marked_as_spam NOT MATCHES (...)`. Shopify's reference shows these filters with `activity_id` and `date` inside the brackets; build them with the editor's suggestions and confirm the count before using them.

By country (Shopify's examples use two-letter country codes):

```
email_subscription_status = 'SUBSCRIBED' AND customer_countries CONTAINS 'US'
```

By language: the field is `customer_language` (a text value). The exact value format was not confirmed; pick the value from the editor's suggestions.

Exclude a tag (for example wholesale customers):

```
email_subscription_status = 'SUBSCRIBED' AND customer_tags NOT CONTAINS 'wholesale'
```

Other confirmed fields worth knowing: `amount_spent`, `first_order_date`, `customer_regions`, `customer_cities`, `customer_email_domain`, `abandoned_checkout_date`, `rfm_group`, `predicted_spend_tier`, `sms_subscription_status`, and `shopify_email.opened`, `.clicked`, `.delivered`, `.bounced`, `.unsubscribed`, `.marked_as_spam`. Relative dates use forms such as `-7d`, `-2w`, `-1m`, `-1y`, and ranges use `BETWEEN`.

Placeholders such as `1234567890` and `'candles'` must be replaced with real IDs and tags read from the store.

## Counting the audience (no personal data)

The approval prompt needs a number. Get it without pulling names or emails:

1. **Admin:** the segment editor shows the number of customers that match. The merchant reads it to you on surfaces D and E.
2. **Admin GraphQL (surfaces B and C):** `customerSegmentMembers(first: 1, query: "<segment query>")` returns `totalCount` (it also accepts `segmentId` or `queryId`). Ask only for `totalCount`, not member fields. It needs the `read_customers` scope, which the preview store (surface A) does not have. Check the field with `graphql_schema` before running it, because arguments change between API versions.
3. **Provider estimate:** Klaviyo `get_campaign_recipient_estimation` (refresh with `refresh_campaign_recipient_estimation`); Omnisend segment statistics. Use the provider's number when sending through that provider.

Then explain what the provider will remove on its own:
- **Shopify Messaging Smart delivery** (on by default) sends only to engaged subscribers when the send list is over 1,000; at 1,000 or fewer it sends to everyone in the list. Bot filtering and list health (removing bounced, unsubscribed and spam-complaint addresses) always run ([delivery](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/delivery), checked 2026-12).
- **Shopify Messaging estimated cost** shows at Review; use that, not your own arithmetic.

In the approval prompt write "about N subscribers (estimate from [tool])", never a number you calculated by hand.

## Keep personal data out

Do not paste member lists into chat, logs or plans. Counts only (G10). If a merchant asks for a list, point them to the admin export and do not copy it.
