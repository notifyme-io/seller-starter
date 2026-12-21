# Channel playbook

Per-channel facts for the channel picker. From Shopify's Help Center and App Store listings, checked 2026-12 (read 2026-12-21). Ratings and review counts are left out on purpose. Fees not stated here were not confirmed on the platform's own page: link the fee page and ask the merchant to read it. Not legal or tax advice.

Channels Shopify lists: social commerce (Facebook & Instagram, TikTok Shop, Roblox), marketplaces (Google & YouTube, Marketplace Connect, Faire for wholesale, Temu, Whatnot, DoorDash, StockX, Newegg), plus Shop, Shopify Collective, agentic storefronts and the Buy Button.

Source: https://help.shopify.com/en/manual/online-sales-channels

## Channel markets and pricing

- Traffic-generating channels (for example Google and Meta ads) must use the same prices as the online store, and products must be published to the online store.
- Order-generating channels (for example TikTok Shop and Temu) can have their own prices, for example adjusted for TikTok's selling fees.
- Agentic storefronts cannot be put in channel markets.

Source: https://help.shopify.com/en/manual/online-sales-channels/channel-markets

## Shop (Shopify's shopping app)

- Needs Shopify Network Intelligence turned on. Available in Shopify Payments countries, in 16 languages.
- Eligible stores are listed automatically; the Shop channel does not have to be installed. To be displayed: active paid plan, business details added, at least 1 fulfilled order, Online Store not in private mode, not B2B-only, and no password or age-verification apps (Locksmith is the stated exception). To sell directly inside Shop, also: Shopify Payments active, a chargeback rate under 5% in the last 90 days, and at least 1 eligible product. Otherwise shoppers are sent to the online store to pay. Changes can take up to 48 hours to update the status.
- Setting: Sales channels > Shop > Settings, to sell directly in Shop or link to the online store.
- Appearing in Shop search needs a custom domain, a custom store name and Shop's quality standards (selling history, orders, reviews). Eligible does not mean guaranteed to appear.
- Since 2025-01-01 the Shop channel collects, remits and files US sales tax on Shop-app orders (through SC Commerce Services Inc.).
- The merchant handles customer service, refunds and disputes.

Sources: https://help.shopify.com/en/manual/online-sales-channels/shop ; https://help.shopify.com/en/manual/online-sales-channels/shop/setup ; https://help.shopify.com/en/manual/online-sales-channels/shop/eligibility/requirements ; https://help.shopify.com/en/manual/online-sales-channels/shop/sales-tax

Checklist: business details added; at least 1 fulfilled order; Shopify Payments active; custom domain; custom store name; good product photos; policies published; Network Intelligence on.

## Google & YouTube

- Free to install (App Store listing by Google LLC; additional charges may apply). Managed by Google; available only for certain countries and currencies.
- Free listings on the Google Shopping tab for eligible stores; Performance Max campaigns and YouTube Shopping are included.
- Requirements: see Google's requirements page below (store not password protected, policies, contact info, shipping, a linked Merchant Center account).
- Feed fixes: `google-shopping-feed`. Paid campaigns with caps: `paid-ads-builder` or `first-sales-launch`.

Sources: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google ; https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements ; https://apps.shopify.com/google

## Facebook & Instagram by Meta

- Free on all plans, subject to eligibility (App Store listing by Meta; additional charges may apply).
- As of 2025-08-26 Meta is no longer a marketplace tax facilitator for these sales: the merchant collects and pays tax.
- Instagram Shopping sends shoppers to the Shopify checkout ("checkout on seller's website").
- Product rules: must require shipping (no digital products), the store needs a return policy, products need a Google product category, cannot be free, and must meet Meta's title, description and image specifications and Commerce Policy.
- Collections sync only for US stores.
- Advantage+ campaigns created through Autopilot are separate from ads created in the channel.

Sources: https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/instagram ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/facebook-shop ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/facebook-instagram-by-meta/publishing-products ; https://apps.shopify.com/facebook

Checklist: Meta business account and Page; Instagram professional account; return policy; product categories; real product photos (no text-heavy images); pixel connected (see `first-sales-launch` tracking check).

## TikTok Shop

- Selling modes: LIVE, shoppable videos, product showcase.
- The store must be located in one of: the US, the UK, Spain, Ireland, France, Italy, Germany, Mexico, Japan or Brazil.
- Needs a verifiable address in Settings > Locations (location name 35 characters or fewer, address that matches Google Maps), a return policy page, and a TikTok for Business account. The merchant accepts the TikTok Shop Merchant Terms and uploads documents.
- Prohibited products differ by region. Support comes from TikTok.
- At order time TikTok checks Shopify inventory; if nothing is available, no order is created.
- Refunds, returns and cancels are handled in TikTok Seller Center. TikTok pays out to the bank account connected in Seller Center.
- Can have its own prices through a channel market, for example to cover TikTok's selling fees (check TikTok's own fee page).

Sources: https://help.shopify.com/en/manual/online-sales-channels/social-commerce/tiktok ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/tiktok/setup ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/tiktok/products ; https://help.shopify.com/en/manual/online-sales-channels/social-commerce/tiktok/orders ; https://apps.shopify.com/tiktok

Checklist: supported store country; verified address; return policy; TikTok for Business account; documents ready; product list checked against the region's prohibited products; who answers TikTok messages and returns.

## Pinterest

- App by Pinterest. Free to install; additional charges may apply.
- Turns products into Pins, keeps the catalog updated, adds conversion tracking, and offers Performance+ ads and ad credits for eligible merchants (terms apply).
- No Shopify Help Center page was found for this channel. Country availability was not checked: verify before relying on this.

Source: https://apps.shopify.com/pinterest

## Marketplace Connect (Amazon, eBay, Walmart, Target Plus)

- Shopify's marketplace app (formerly Codisto). Supports Amazon, eBay, Walmart (US only) and Target Plus (US only).
- **Etsy: new connections are not possible.** Existing Etsy users can continue. New Etsy sellers need a third-party Etsy integration app from the Shopify App Store (compare a few; check each one's cost and reviews).
- Fees (App Store listing): free to connect and list; unlimited manual order imports; the first 50 synced orders a month are free, then 1% per additional synced order, capped at US$99 a month. Each marketplace charges its own fees on top.
- Requirements: an online store that is not in private mode, an active payment provider, shipping rates for the target countries, and a verified seller account on each marketplace. Target Plus needs an application and approval.
- Store policies must be visible on the marketplace. The marketplace pays the merchant.
- **Use only one marketplace connector at a time** to avoid data conflicts.
- Orders import into Shopify and tracking syncs back to the marketplace.
- Target Plus: ships with UPS, USPS or FedEx only; free shipping on orders over $35; free returns handled by Target Plus.
- Admin path: Apps > Marketplace Connect.

Sources: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect ; https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/requirements ; https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/setup ; https://help.shopify.com/en/manual/online-sales-channels/marketplaces/marketplace-connect/manage-orders ; https://apps.shopify.com/marketplace-connect

Marketplace fees: Walmart's own page says there are no setup or monthly fees, only a referral fee on each completed purchase that varies by category and sale price (the page gives a range of 6% to 15%; use Walmart's fee guide for the exact category) (https://marketplace.walmart.com/). Amazon's and Etsy's fee pages could not be read when this was written: send the merchant to each marketplace's own fee page and leave the fee line blank until they read it.

Checklist: verified seller account; brand and GTIN or exemption where the marketplace asks; policies; shipping rates; inventory buffer for low-stock items; who handles marketplace messages within the marketplace's response times.

## Shopify POS (markets, fairs, pop-ups)

See [pop-up-pos-checklist.md](pop-up-pos-checklist.md).

Sources: https://help.shopify.com/en/manual/sell-in-person ; https://help.shopify.com/en/manual/sell-in-person/getting-started ; https://help.shopify.com/en/manual/sell-in-person/getting-started/identify-your-pos-needs ; https://www.shopify.com/pos/pricing

## Other channels

Faire (wholesale), Temu, Whatnot, DoorDash, StockX, Newegg, Roblox and Shopify Collective are listed by Shopify. Only suggest one when it clearly fits the merchant's products, and read its Help Center page first.
