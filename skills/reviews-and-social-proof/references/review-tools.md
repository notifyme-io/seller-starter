# Review tools: Shopify, apps and Google

Everything here was read in 2026-12. Menus, plans and limits change; open the source before relying on a detail. Seller Starter is independent of Shopify and has no affiliate links for any tool on this page.

## Shop product reviews (Shopify's free, native option)

Sources: [overview](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews), [manage](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/manage), [merchant guidelines](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/merchant-guidelines), [sync partner apps](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/sync-partner-apps), checked 2026-12.

- **Who is asked**: buyers who order through the Shop app, and buyers from the online store unless the merchant unticks **Reviews on purchases outside of Shop**. Opting out for purchases made in Shop is not possible.
- **How**: a push notification or in-app request after delivery.
- **Who can review**: verified purchasers only. 1 to 5 stars and a comment up to 1,000 characters. Reviews are public in the Shop app.
- **Timing**: 1 to 180 days after delivery. Admin: **Sales channels**, **Shop**, **Settings**, **Shop reviews**, field "Once an order is delivered customers will get a notification after".
- **Reply**: **Sales channels**, **Shop**, **Reviews**, click a review, **Reply to this review** (up to 1,000 characters; replies may be screened).
- **Report**: the report icon on a review, then a reason. Shopify says investigation can take up to 5 business days.
- **Automation**: Shopify Flow trigger **Shop Review Published** (under installed app triggers; search "Shop").
- **Guidelines**: neutral requests only; no reviews from the merchant, staff, family or friends; no compensation of any kind; no incentives to change or remove a review.
- **Partner sync**: Judge.me, Loox, Okendo, Stamped.io and Yotpo. Partner reviews need a customer ID, order ID and product ID to sync. Reviews imported by CSV or migrated from another app are not eligible for Shop. Shop reviews shown on the online store through a partner app carry a "Verified by Shop" badge that cannot be removed.
- **Switching apps**: transfer reviews to the new app before uninstalling the old one.

An older standalone "Shopify Product Reviews" app could not be confirmed as available in 2026-12. Do not tell a merchant to install it; use Shop product reviews or a third-party app.

## Review apps with a free plan (Shopify App Store, checked 2026-12)

No prices are quoted because plan prices change and were seen only in one currency. Open the listing before recommending.

| App | Listing | Free plan seen | Features seen on the listing | Notes |
|---|---|---|---|---|
| Judge.me | https://apps.shopify.com/judgeme | "Forever Free" | Unlimited reviews, photo and video reviews, review widget and star badge, Google rich snippets, Shop app sync, importer for Etsy, Amazon and AliExpress reviews | Import only reviews of your own products from your own marketplace store, labelled by source. The paid plan's "Coupons" feature is an incentive (rules in [review-rules.md](review-rules.md)) |
| Loox | https://apps.shopify.com/loox | "Beginner", free up to an order limit | Review request emails and reminders, "Offer discounts for photo reviews", snippets and schema, Shop app syndication | A photo discount must go to every photo review whatever the rating, be disclosed, and is not allowed on Shop product reviews |
| Okendo | https://apps.shopify.com/okendo-reviews | Free up to a monthly order limit | Automated request emails, review form, "Review Rewards Engine", review displays, Google snippets, moderation | Rewards are incentives; same rules |
| Yotpo | https://apps.shopify.com/yotpo-social-reviews | Plan not read | Not read | Check the listing |
| Stamped.io, REVIEWS.io | Search the App Store | Search results showed "Free plan available" | Not read | Check the listing |

How to choose (design choice):
1. Does the merchant need reviews on their own product pages now? If not, Shop product reviews alone is enough at first.
2. Photo reviews and a clean widget on the free plan.
3. Shop sync, so Shop app and online store reviews live in one place.
4. Google store ratings partner status, if the merchant will run Google Search ads (below).
5. One app only. Two review apps double the requests and split the reviews.

## Google

### Store ratings (seller ratings)

Source: [Google Ads Help](https://support.google.com/google-ads/answer/2375474), checked 2026-12.
- Sources of ratings: Google Customer Reviews, supported third-party review partners, and Google's own research evaluations.
- A rating appears when Google has enough unique reviews for the store in a country within the last 24 months (Google says most merchants get one after about 100 eligible reviews, but this varies), or after a research evaluation.
- Search text ads show store ratings only at 3.5 stars or more; unpaid listings can show lower ratings.
- The ad's visible domain must match the rated domain. Reviews count only in the country they came from.
- Free. Merchant Center is not needed for Search ads ratings.
- Check: `https://www.google.com/shopping/ratings/account/lookup?q={your website}`.
- Supported partners seen on the list in 2026-12 include Okendo, Stamped.io, Yotpo, Trustpilot, Reviews.io, Feefo, Trusted Shops, Bazaarvoice, PowerReviews, Shopper Approved and eKomi. Judge.me and Loox were not on it.

### Google Customer Reviews

Source: [Merchant Center Help](https://support.google.com/merchants/answer/7124319), checked 2026-12.
- Free Merchant Center add-on. After checkout the buyer sees an opt-in for a survey; Google emails those who opt in.
- The opt-in must be shown to all buyers (no gating).
- Separate from Google Business Profile reviews. Offers a badge for the site.
- Setup: Merchant Center, **Settings**, **Add-ons**, **Discover**, **Google Customer Reviews**, **Add**, accept the agreement, then set up the opt-in integration.
- Not verified for this skill: the exact way to place the opt-in code on Shopify's checkout or order status page. Follow Google's current guide or ask Sidekick.

### Product ratings

Source: [Merchant Center Help](https://support.google.com/merchants/answer/14620732), checked 2026-12. Product ratings in Shopping need at least 50 product reviews across your products, sent through an approved aggregator or as an XML feed. Hand to the `google-shopping-feed` skill.

### Review snippets (organic stars)

Source: [Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), updated 2026-12-11, checked 2026-12. Product pages are eligible. Markup must match reviews visible on the page; no reviews gathered from other sites; no fake or undisclosed incentivized reviews; include an aggregate rating when there are several reviews. Check with Google's Rich Results Test.

## Shopify standard metafields for ratings

Source: [Shopify dev docs, standard metafield definitions](https://shopify.dev/docs/apps/build/custom-data/metafields/list-of-standard-definitions), checked 2026-12.
- `reviews.rating` (type `rating`) and `reviews.rating_count` (type `number_integer`), on products or variants.
- Review apps are meant to write them; themes read them to show stars. They also give AI shopping agents and other readers a structured rating.
- Read-only check on surfaces A to C (confirm field names with `graphql_schema` first):

```graphql
query {
  products(first: 10) {
    nodes {
      title
      rating: metafield(namespace: "reviews", key: "rating") { value }
      count: metafield(namespace: "reviews", key: "rating_count") { value }
    }
  }
}
```

Empty values on a store with reviews mean the app is not writing them; ask the app's support. Never fill them by hand.
