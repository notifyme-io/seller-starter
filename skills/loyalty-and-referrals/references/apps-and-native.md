# Native Shopify building blocks and loyalty apps

Native first. Shopify has no built-in points or referral program (none in the Shopify Editions pages through Fall '26, checked 2026-12-21), but the pieces below are free and cover the no-app recipes R1 to R3.

## Native building blocks

| Piece | What it does for loyalty | Limits worth knowing | Source (checked 2026-12-21) |
|---|---|---|---|
| Customer segments | Repeat buyers, VIPs by spend, lapsing buyers, tagged customers. Attributes include `number_of_orders`, `amount_spent`, `last_order_date`, `first_order_date`, `customer_tags`, `email_subscription_status`, `rfm_group`, `store_credit_accounts` | Up to 10 clauses per query; enum and string values are case-sensitive | https://shopify.dev/docs/api/shopifyql/segment-query-language-reference |
| `segmentCreate` | Create a segment by API | Needs `write_customers`; refused on the preview MCP (2026-12-20) | https://shopify.dev/docs/api/admin-graphql/latest/mutations/segmentCreate |
| `customerSegmentMembers` | Count members (`totalCount`) without reading names | Needs customer read access | https://shopify.dev/docs/api/admin-graphql/latest/queries/customerSegmentMembers |
| Shopify Flow | Trigger "Customer joined segment", action "Add customer tags"; also "Order paid", "Customer created", "Send internal email" | Free app; no public API to create workflows except the AI Toolkit route (see surfaces) | https://help.shopify.com/en/manual/shopify-flow/reference/triggers , https://help.shopify.com/en/manual/shopify-flow/reference/actions |
| Discount codes for a segment | VIP early access, referral friend codes, second-order codes | Created through `offers-and-discounts` (end date, stacking, margin check) | see that skill |
| Store credit | Reward or referral payout the merchant issues from a customer profile; customers spend it at checkout | Needs new customer accounts (not legacy); works on the online store, POS and Shop only; not on draft or edited orders; the full balance is applied, not part of it; up to $15,000 USD per customer account; expiry is set per issue ("check local laws"); stores created on or after 2025-05-12 pay third-party transaction fees on the store credit part of an order. API: `storeCreditAccountCredit`, scope `write_store_credit_account_transactions` (Seller Starter never calls it, G5) | https://help.shopify.com/en/manual/customers/store-credit , https://shopify.dev/docs/api/admin-graphql/latest/mutations/storeCreditAccountCredit |
| Store credit in emails and on the storefront | Remind customers of their balance in marketing emails or on the online store (Liquid) | Theme or email template work | Shopify Editions Summer '25: https://www.shopify.com/editions/summer2025 |
| Shop app | Shows customers their store credit and loyalty points from supporting apps | Depends on the app | Shopify Editions Summer '25 |
| Shopify Messaging | Program announcement and VIP emails | Consent rules in `lifecycle-flows` | see that skill |

## Loyalty and referral apps (from their Shopify App Store listings)

Checked 2026-12-21. The App Store showed prices to us in CAD with its own exchange rate (1 CAD = 0.6931 USD); the USD figures below are converted at that rate and rounded, so confirm the price on the listing before quoting it to the merchant. Plans change often. We list no ratings or install counts on purpose.

| App | Listing | Free plan (as listed) | First paid plans (about, USD a month) | Referrals | Notes from the listing |
|---|---|---|---|---|---|
| Smile | https://apps.shopify.com/smile-io | Up to 200 monthly orders; points, rewards and referrals; discount and free shipping rewards; POS | Essential $15 (up to 500 orders), Standard $79, Growth $199 (2,500 orders, then $20 per 100 more) | In the free plan | VIP tiers and points expiry listed on Growth; Flow triggers from Essential. Data access listed: customers, orders, discounts, gift cards, store credit, marketing, analytics, Online Store |
| Rivo | https://apps.shopify.com/rivo-loyalty | Up to 200 monthly orders; points program, earn and redeem, automated emails | Essential $15 (up to 500 orders), Scale $49 (400 orders, then $20 per 100 more, capped at $499) | Listed on Scale | VIP tiers and points expiry on Scale |
| BON Loyalty | https://apps.shopify.com/bon-loyalty-rewards | Up to 150 monthly orders; points and rewards, referral program with anti-cheat, automated emails, product and collection exclusions | Starter $15 (up to 300 orders), Basic $29 (up to 500), Growth $129 (unlimited orders) | In the free plan | VIP tiers on Growth; points expiry from Starter |
| LoyaltyLion | https://apps.shopify.com/loyaltylion | 400 monthly orders; points for on-site activities, money and percent rewards, segments | Classic $199 | Not listed in the free plan features (check the listing) | VIP tiers on Classic |
| Yotpo Loyalty | https://apps.shopify.com/swell | Stores with fewer than 100 monthly orders; points for purchases, points for discounts, referral program | Pro $199 (from 500 orders a month, $0.08 to $0.20 per order) | In the free plan | Redeem at checkout and rewards page on Pro |
| ReferralCandy | https://apps.shopify.com/referralcandy | None listed; 7-day free trial | Basic $39 plus a 10.5% fee on referral sales; Grow $79 plus 3.5%; Scale $249 plus 1.5% | Referral and affiliate only | The per-sale fee changes the referral math (reward-math section 4) |

How to present apps to the merchant:
- Native first: say what R1 to R3 can do for free before naming an app.
- Name at least two options with their free plan limit, the first paid price and any per-sale fee, all "from the App Store listing, check before installing".
- Read the listing's "Data access" section with the merchant before the install yes (G2: say what it costs and what data it gets).
- A free plan's order cap matters: if the store passes it, the app may ask for a paid plan. Say what happens at the cap if the listing says; otherwise tell the merchant to check.
- If any link you give earns a commission, disclose it next to the link.
- Seller Starter is made by the Notify Me! team. That team has no loyalty or referral app in this list; do not add its products here. If the merchant asks for wishlists or back-in-stock alerts, follow the router's disclosure policy instead.

Sources not reachable on 2026-12-21: the App Store search and some listings (for example Growave, Joy) did not return readable pages, so they are not compared here. Add them only after reading their listing.
