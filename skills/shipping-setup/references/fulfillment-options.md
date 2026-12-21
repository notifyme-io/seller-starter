# Fulfillment options

Checked 2026-12-21 against Shopify's help center and the Shopify App Store. Shopify changes plans, carriers and countries often: re-check before quoting anything as current, and send the merchant to the linked page for prices.

## 1. Self-fulfilled (you pack and ship)

What to set up, in order:
1. A location that fulfills online orders (Settings > Locations). Its address is the ship-from address.
2. Product weights and a store default package (SKILL Step 5).
3. Rates (SKILL Step 3 and the recipes).
4. Fulfillment time and, if eligible, delivery dates (SKILL Step 7).
5. A way to buy labels: Shopify Shipping (below), your own carrier account, or the post office counter.

## 2. Shopify Shipping labels

Facts (Shopify help, checked 2026-12-21):
- Labels are bought and printed in the Shopify admin, at discounted rates. Discounts depend on the Shopify plan. Which carriers you can use depends on the country you ship from.
- You need an eligible fulfillment location and a desktop computer or label printer.
- Unused labels can be voided for a refund; pickups can be scheduled. Insurance and claims are US-only. Domestic return labels need a US or Canada location. DDP (duties paid) labels exist for some international shipments.
- Carriers on Shopify's label carrier list include: USPS, FedEx and UPS (ship from the United States; UPS also from Canada); Canada Post and Purolator (Canada); Royal Mail, Evri, DPD and InPost UK (within the United Kingdom); Chronopost, Colissimo and Mondial Relay (France); Poste Italiane and BRT (Italy); Correos and SEUR (Spain); DPD Germany (Germany); PostNL (Netherlands); Australia Post (connect your own account); DHL (the service depends on the country you ship from). Check the carrier's page for your country before relying on this list: https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/shipping-carriers
- Accurate weights matter twice: for the rate the shopper pays, and, per Shopify's help, for being charged correctly for USPS, DHL Express and Canada Post labels bought through Shopify.

**This skill never buys, voids or refunds a label, never buys insurance and never schedules a pickup (G5).** It checks weights and packages first, then tells the merchant where to do it: the order's page in the Shopify admin. Guide: https://help.shopify.com/en/manual/fulfillment/shopify-shipping

## 3. Local delivery and pickup in store

See SKILL Step 6 for the rules. Both are set per location in Settings > Shipping and delivery. Good fits: a shop with a counter, a studio with set hours, or most buyers in one town. Pickup needs the location to fulfill online orders and to have a shipping zone.

## 4. A warehouse (3PL)

A third-party warehouse stores and ships for you. Set it up the way the warehouse's own guide says (often through its own app). Rates still live in Shopify (SKILL Step 3). Ask the warehouse for its shipping charge per country and its order cutoff time, and use them as S and the fulfillment time.

## 5. Print on demand and dropshipping apps

The app sends each order to a partner who makes or stocks the product and ships it. What this changes in shipping:
- **S is the partner's charge**, often per country and per extra item (shipping-math section 8).
- **Fulfillment time includes production.** Use the partner's published times. Delivery dates do not support third-party dropshipping apps (Shopify help, checked 2026-12-21), so show transit text, not dates.
- **The app may manage shipping for its products.** Some apps create their own shipping profile or supply rates at checkout. R0 without `merchantOwnedOnly` shows app-owned profiles. Do not edit them; change shipping in the app. Moving one of the app's products into another profile takes it out of the app's profile and changes what shoppers pay.
- **Mixed carts** (your own products plus partner products) can be charged two shipping amounts. Test one at checkout.
- **Claims and returns** follow the partner's rules. Make sure the store's shipping and returns policy (`policies-and-compliance`) matches them.

Apps the merchant may compare (App Store pages resolved on 2026-12-21; no ranking or endorsement implied, and prices, ratings and features change, so read each page):

| App | What its listing says it does | Page |
|---|---|---|
| Printful | Print on demand, including embroidery | https://apps.shopify.com/printful |
| Printify | Print on demand | https://apps.shopify.com/printify |
| DSers | Dropshipping, mainly AliExpress and Alibaba suppliers | https://apps.shopify.com/dsers |
| AutoDS | Dropshipping and print on demand | https://apps.shopify.com/autods |
| Zendrop | Dropshipping and print on demand | https://apps.shopify.com/zendrop |
| Spocket | Dropshipping from US and EU suppliers | https://apps.shopify.com/spocket |

Rules when suggesting one:
- Name at least two, and say what each costs from its own App Store page on the day you suggest it. Never quote a price, rating or review count from memory or from this file.
- Installing an app needs a yes (G2 gate table): say what it costs and what data it gets.
- Before choosing, order one sample of the best seller to see real production time, packaging and delivery time, and use those numbers in the plan.
- Do not repeat a supplier's delivery promise ("ships in 2 days", "US warehouse") to shoppers until a sample order confirms it (G7).

## 6. Choosing a model

| If the merchant... | Suggest |
|---|---|
| Makes or stocks products and has time to pack | Self-fulfilled with Shopify Shipping labels |
| Has most buyers nearby | Add local delivery or pickup to a shipped rate |
| Has no stock and wants custom designs | A print on demand app |
| Has no stock and resells existing products | A dropshipping app, after a sample order |
| Ships more than they can pack | Ask warehouses for quotes; keep rates in Shopify |

Ask how many hours packing takes them each week before suggesting a warehouse; there is no fixed order count where it starts to pay.
