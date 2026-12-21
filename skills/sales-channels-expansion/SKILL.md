---
name: sales-channels-expansion
description: "Decide which sales channel a Shopify store should add next, check it is ready, and connect it without overselling. Use when a merchant asks \"where else can I sell\", \"should I sell on Amazon, eBay, Walmart or Etsy\", \"connect Marketplace Connect\", \"set up the Shop app\", \"sell on Google and YouTube\", \"open a TikTok Shop\", \"set up a Facebook or Instagram shop\", \"add Pinterest\", \"sell at a market, fair or pop-up\", \"set up Shopify POS\", \"tap to pay on my phone\", \"my marketplace stock is wrong\" or \"I oversold\". Runs a readiness gate before any channel (store blockers, return policy, tracked inventory, product data, margin after channel fees, time for orders and service), picks one channel at a time from a comparison of fit, requirements, fees, where orders and refunds live and who handles tax, sets channel pricing with channel markets, and checks inventory sync risks. Free Shopify channel apps first, ready-to-paste Sidekick prompts, the merchant accepts each channel's terms, a yes for every install or write."
license: MIT
---

# Sales channels expansion

This skill helps a merchant add a new place to sell (the Shop app, Google & YouTube, Facebook & Instagram, TikTok Shop, Pinterest, marketplaces like Amazon, eBay and Walmart, or Shopify POS at a market or pop-up) **only when the store is ready, one channel at a time**, without overselling stock or losing money to channel fees. Shopify's free channel apps do the connecting. This skill adds the judgment: which channel fits, whether the store passes the channel's rules, what the channel really costs, where orders, refunds and tax live, and what can go wrong with shared inventory.

Plain words used here:
- **Sales channel**: an app that lists your Shopify products somewhere else and, for most, sends orders back into Shopify.
- **Traffic channel**: sends shoppers to your own checkout (for example Google ads, Meta ads). **Order channel**: the sale happens on the channel's own checkout (for example TikTok Shop, Amazon).
- **Marketplace**: a site with its own customers, rules and fees (Amazon, eBay, Walmart, Etsy).
- **Overselling**: selling more units than you have, because two channels sold the same last item.
- **Inventory buffer**: units you hold back from a channel so a delay in syncing does not cause an oversell.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Dry run first (G1).** Show what will change (products published to a channel, prices, inventory settings) before any write.
- **Explicit yes (G2)** for: installing or connecting a channel app (say what it costs and what data it gets), publishing products to a channel, changing prices or inventory settings, and anything touching more than one product (list how many and which ones first).
- **Merchant-only (G5).** Accepting a channel's terms, verifying a seller account, connecting bank details for channel payouts, payment and tax settings, refunds and returns in a channel's own seller center. Give the admin path, checklist or Sidekick prompt.
- **No ad spend without caps (G3).** Channels that come with ads (Google, Meta, TikTok, Pinterest) are set up for free listings first. Paid campaigns go to `first-sales-launch` or `paid-ads-builder`, with caps.
- **Claims (G7).** Listings use real product data only: no invented reviews, ratings, sales counts or "best seller" badges.
- **Not legal or tax advice (G11)** when channel tax or policy rules shape a decision.
- **Log everything (G4)** in `seller-starter/action-log.md`, or a log block in chat if there is no file access.
- Never ask for passwords, API keys or tokens. The merchant signs in on each platform's own screens.

## Step 0: Detect the surface and load the profile

Detect which tools you have, using [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read the catalog and installed channels, fix product data. The store is password-locked until saved, so channels cannot be connected yet. Plan only. |
| B. Existing store, hosted connector | Read products, inventory, orders and order sources. Edit products one at a time. Publishing to channels and other writes only through the raw Admin API fallback, one confirmation each. |
| C. Existing store, Shopify AI Toolkit | Same reads. Writes (product data, publishing, inventory settings) with `shopify store execute --allow-mutations`, one confirmation each. |
| D. No Shopify tools | Read `https://<store>/products.json` and public pages. Ask for numbers and screenshots. Everything else becomes a checklist or Sidekick prompt. |
| E. Sidekick | Ready-to-paste prompts for reports, product fixes and publishing; the merchant approves in admin. |

On every surface: installing a channel app, accepting its terms and connecting accounts is done by the merchant in the Shopify App Store and the channel's own screens.

Load `seller-starter/profile.md` if it exists. If any of these are missing, ask (at most 3 questions at a time):

1. Which channels are you already on, and which one are you thinking of adding? Why that one?
2. Where are your buyers (country), and is your store based in one of the channel's supported countries?
3. Product price, cost and shipping cost for your main product, so we can check the margin after channel fees.
4. Do you track inventory in Shopify for every product, and do you sell anywhere that is not connected to Shopify?
5. How many hours a week can you spend on orders, messages and returns from a new channel?

## Step 1: Channel readiness gate

Run this before recommending any channel. Report it as a short table: item, status (pass / fix / accepted risk), what to do, who does it. Do not connect a channel until every item passes or the merchant accepts a named risk.

| Check | Why it matters | How to check |
|---|---|---|
| Store blockers fixed (not password protected, payment provider active, contact info, shipping set up) | Most channels reject stores that fail these | Reuse `store-audit` blockers, or check the list in `first-sales-launch` Step 1a |
| Return or refund policy published | Required by TikTok Shop, Facebook & Instagram and the marketplaces | Settings > Policies; hand off to `policies-and-compliance` |
| Inventory tracked on every product you will list | Without it, every channel can sell stock you do not have | Read query below; fix with `inventory-and-preorders` |
| Product data complete: clear title, real description, good images, price, brand or GTIN where you have one, product category | Channels reject or hide weak listings | Hand feed fixes to `google-shopping-feed` |
| Margin after the channel's fees is positive | Marketplace and channel fees come off every order | Step 3 math |
| Someone can handle orders, messages and returns on this channel | Some channels manage refunds and messages in their own seller center | Ask; write the hours into the profile |
| The current channels are stable for a few weeks | Adding a channel to a shaky operation multiplies problems | Ask, or check `weekly-growth-review` |

Inventory read (A, B, C):

```graphql
query { productVariants(first: 100) { nodes { id sku inventoryPolicy inventoryQuantity product { title status } inventoryItem { tracked } } } }
```

Flag variants where `inventoryItem.tracked` is false, or `inventoryPolicy` is `CONTINUE` (selling continues at zero stock) on products that are not on purpose preorders.

Default: **one channel at a time.** Run the new channel for a few weeks (a judgment, not a rule) before adding another.

## Step 2: Pick the channel

Full per-channel details, requirements and sources: [references/channel-playbook.md](references/channel-playbook.md). Short version:

| Channel | Best fit | Key requirements | Cost to connect | Orders, refunds, tax |
|---|---|---|---|---|
| Shop (Shopify's app) | Any eligible store, especially with Shopify Payments | Display: active plan, business details, 1 fulfilled order, not private. Selling inside Shop also needs Shopify Payments. Shop search needs a custom domain, custom store name and quality standards | Free | Orders in Shopify. In the US, the Shop channel handles sales tax on Shop-app orders. Merchant handles service and refunds |
| Google & YouTube | Products people search for | Google's requirements; free listings for eligible stores; certain countries only | Free to install; ads cost extra | Traffic to your checkout |
| Facebook & Instagram | Visual products, an existing social audience | Physical products, return policy, product category, Meta's commerce policies | Free on all plans; ads cost extra | Checkout on your store. Merchant collects and pays tax |
| TikTok Shop | Products that demo well on video and LIVE | Store located in a supported country, verified address, return policy, TikTok for Business account, TikTok's terms | Free to install; TikTok charges selling fees | Orders sync to Shopify. Refunds and returns in TikTok Seller Center; TikTok pays out |
| Pinterest | Home, fashion, beauty, food, gifts, planning-led buying | A Pinterest account connected through the Pinterest app; check the app listing for countries and account type | Free to install; ads cost extra | Traffic to your checkout. Check country availability |
| Marketplace Connect (Amazon, eBay, Walmart, Target Plus) | Products with search demand on marketplaces and competitive prices | Verified seller account per marketplace, store not in private mode, payment provider, shipping rates, visible policies | Free to connect and list; fee on synced orders above a monthly free allowance (see reference); each marketplace charges its own fees | Orders import into Shopify; the marketplace pays you |
| Etsy | Handmade, vintage, craft supplies | Etsy's own seller rules | Third-party Etsy app (Marketplace Connect does not accept new Etsy connections) | Check the app and Etsy's fee page |
| Shopify POS | Markets, fairs, pop-ups, a shop counter | iOS or Android device; Tap to Pay in supported countries | Basic in-person selling included in paid plans; POS Pro costs extra per location | Orders and inventory in Shopify |

Other channels Shopify lists (Faire for wholesale, Temu, Whatnot, Roblox and others): mention only if they clearly fit, and check their page first.

Recommend one channel with a one-line reason tied to the merchant's products and buyers. Quick picks:
- No sales yet: Google free listings first (free, low effort), with `first-sales-launch`. Shop lists the store automatically once it meets Shop's requirements, which include at least 1 fulfilled order.
- Strong social content or video: Facebook & Instagram, or TikTok Shop if the store is in a supported country.
- Products already searched for on marketplaces, with room for fees: Marketplace Connect, starting with one marketplace.
- Selling in person: POS with Tap to Pay; see [references/pop-up-pos-checklist.md](references/pop-up-pos-checklist.md).

## Step 3: Channel fees and pricing

Margin check per order on the channel (merchant's numbers only; never invent a fee):

```
Margin on channel = channel price - product cost - shipping and packing - payment fee
  - channel selling or referral fee (from the channel's own fee page)
  - connector fee (for example Marketplace Connect above its free allowance)
  - ad cost per order (only if you run ads there)
```

If a fee is unknown, link the channel's fee page, ask the merchant to read it, and leave the line blank until they do.

Pricing rule from Shopify's channel markets:
- **Traffic channels** (Google, Meta ads) must show the **same prices** as the online store, and the products must be published to the online store.
- **Order channels** (for example TikTok Shop) can have **their own prices**, for example to cover the channel's selling fees. Set them with a channel market. Price changes need a yes and the G8 pricing rules still apply.

Source: https://help.shopify.com/en/manual/online-sales-channels/channel-markets (checked 2026-12). Price strategy: `pricing-strategy`.

## Step 4: Inventory sync risks

Read [references/inventory-sync-risks.md](references/inventory-sync-risks.md) and walk the merchant through the ones that apply. The big ones:

1. **Untracked inventory** lets every channel sell stock you do not have. Track it first.
2. **One connector per marketplace.** Use only one marketplace connector at a time; two connectors for the same marketplace fight over data.
3. **Sync delay.** For your last few units, hold a buffer back from marketplaces where an oversell hurts your seller rating.
4. **Stock sold outside Shopify** (a market stall without POS, a wholesale order by email) is invisible to every channel. Record it in Shopify the same day.
5. **Pop-ups** share stock with the online store. Move the units you take to a separate location so online shoppers cannot buy them twice.
6. **Refunds and cancels** on TikTok Shop and marketplaces are done in the channel's seller center, and can affect stock and records differently from Shopify refunds.
7. **Bundles and kits** can show stock that is not really there; check how each channel reads bundle stock.

Inventory policy fixes and preorders: `inventory-and-preorders`.

## Step 5: Connect the channel (merchant does it, agent prepares)

1. Give the checklist for that channel from [references/channel-playbook.md](references/channel-playbook.md), including what the merchant must have ready (accounts, documents, policies, address).
2. Tell the merchant where to install: the channel's Shopify App Store page, or Settings > Apps and sales channels. Say what it costs and what data it gets (the App Store listing's data section). Installing needs their yes and is done by them.
3. The merchant accepts the channel's terms and verifies accounts on the channel's own screens (G5).
4. Choose which products to publish. Start small: the best-stocked, best-margin products. List them, get a yes, then publish (A, C, or B via fallback; or Sidekick).
5. Verify: read the installed channels and what is published.

```graphql
query { publications(first: 20) { nodes { id name } } }
```

```graphql
query($pub: ID!) { products(first: 50) { nodes { title status publishedOnPublication(publicationId: $pub) } } }
```

Then check the channel's own status page (for example rejected products in Google Merchant Center or Meta Commerce Manager) and fix data problems one product at a time.

Sidekick prompt:

```
I want to start selling on <channel>. Check whether my store meets the requirements for the <channel> sales channel, list any products that would be rejected and why, and tell me which of my products have inventory tracking turned off. Do not publish anything yet.
```

## Step 6: Measure and decide

After the channel goes live, track it weekly in `weekly-growth-review`: orders and revenue by channel, margin after channel fees, returns and refunds, oversells, messages and time spent. Order source read (A, B, C):

```graphql
query { orders(first: 100, sortKey: CREATED_AT, reverse: true) { nodes { name createdAt sourceName app { name } currentTotalPriceSet { shopMoney { amount currencyCode } } } } }
```

Decision rule (a judgment, agreed with the merchant up front): if after the agreed trial period the channel has no profitable orders, or causes oversells or service problems the merchant cannot keep up with, pause it before adding anything else. Unpublishing products from a channel or removing a channel needs a yes, and a list of what will be unpublished.

## Handoffs

- Store fixes from the gate: `store-audit`. Low conversion: `sales-funnel-doctor`.
- Product feed and Merchant Center errors: `google-shopping-feed`.
- Paid campaigns on any channel: `first-sales-launch`, `paid-ads-builder`. Social content: `social-content-engine`. Creators and TikTok affiliates: `creator-collabs`.
- Inventory tracking, buffers, preorders: `inventory-and-preorders`.
- Return policy and channel policy pages: `policies-and-compliance`. Channel pricing: `pricing-strategy`. Channel offers: `offers-and-discounts`.
- Selling abroad: `international-selling`. Measuring channels: `weekly-growth-review`, `tracking-and-analytics`.
- AI shopping agents and Shopify Catalog: `ai-shopping-visibility`.

## Stop everything

If the merchant says "stop", "pause everything" or similar: make no more changes, list every channel connected and every product published or changed this session, and give the exact way to pause each (unpublish products from the channel in admin, or pause selling in the channel's own seller center). Unpublish only after a yes. Ads on any channel are paused by the merchant where the agent cannot reach them (G3). Log it.

End every reply with one clear next action for the merchant.

## References

- [references/channel-playbook.md](references/channel-playbook.md): each channel's fit, requirements, costs, where orders and refunds live, tax notes and sources.
- [references/inventory-sync-risks.md](references/inventory-sync-risks.md): what causes oversells across channels and how to prevent them.
- [references/pop-up-pos-checklist.md](references/pop-up-pos-checklist.md): selling at markets and pop-ups with Shopify POS.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules and surface capabilities.

Sources checked 2026-12. Channel rules, countries and fees change often; anything marked "verify before relying on this" was not confirmed on the platform's own page.
