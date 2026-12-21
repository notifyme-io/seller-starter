# AI shopping channels: requirements and limits

All facts checked 2026-12 on the pages linked in each section. Agentic features change fast. If the merchant's admin shows something different, follow the admin and note the date.

## What every Shopify agentic channel needs

Source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts (checked 2026-12)

- The Agentic channel is active by default for eligible stores. Admin path: Sales channels > Agentic (admin.shopify.com/apps/agentic). It does not appear in the Settings > Sales channels list.
- Products eligible for Shopify Catalog (see [listing-checks.md](listing-checks.md) AV1 to AV5).
- Terms of service, Privacy policy and Return and refund policy completed in Settings > Policies.
- Agreement to the Shopify Agentic Storefronts Supplemental Terms: https://shopify.com/legal/terms-agentic-storefronts
- Orders show channel or referrer attribution. No fees beyond normal payment processing.

Settings in Agentic (source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home, checked 2026-12):
- "Manage for me" is the default. "Manual" lets the merchant set Shopify Catalog access and agentic checkout per channel, "Automatically enable new channels", and "Other channels".
- Turning Catalog access off can take up to 7 days to stop sharing. Products can still be found through web crawling.
- Shop cannot be turned off here. To hide products from every channel, use Unlisted status or the `seo.hidden` metafield, which also hides them from search engines.
- Changing these needs the "Manage and install apps and channels" staff permission.
- Reports (sales, orders, online store sessions and conversion per AI channel) are not available on headless stores or on the Agentic plan.

These are the merchant's settings. Never change them for the merchant (G5).

## Per channel

| Channel | Country rule (store can be based anywhere) | Extra requirement | Checkout | Source (checked 2026-12) |
|---|---|---|---|---|
| ChatGPT | Sells to customers in the United States | None to install. OpenAI's prohibited products are hidden | Agentic checkout on by default for eligible stores, except when Catalog access or auto-enable is off, or on the Agentic plan. Purchases not completed in the chat go to the store checkout in an in-app browser or new tab. Customers using dots (OpenAI's personal agent) can buy in the conversation; orders show as ChatGPT orders | https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt |
| Google AI Mode and Gemini | Agentic checkout: sells to customers in the United States, Canada or Australia. Discovery is powered by Merchant Center under Google's own rules; a store outside those countries shows "Referring customers to your store" | Valid Merchant Center account that meets Google's rules, with products there through the Google & YouTube channel ("Automatically sync products" and "Automatically sync shipping information" on), a feed provider or manual upload. Linking Merchant Center inside Agentic is early access | Rolling out. Statuses: "Selling directly through Google", "Action required" (for example a missing policy, a sign-in requirement, Merchant Center not eligible), "Referring customers to your store" | https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google |
| Microsoft Copilot | Sells to customers in the United States | None | Agentic checkout shown to US customers only | https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/microsoft |
| Meta (including Muse) | Sells in a country where Muse is available | Shoppable ads need the Facebook and Instagram by Meta channel with product syncing on | Agentic checkout on by default for eligible stores, shown where Muse is available; Shop Pay can show as a wallet | https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/meta |
| Shop | Not stated on the Agentic pages | None | Shop's own checkout | Agentic overview page above |

## Not supported in Google, Copilot and Meta agentic checkout

The Google, Copilot and Meta pages list the same limits below (checkout blocks differ, see the last item). Products are still discoverable; the buyer is sent to the store to finish.

- Products sold only as subscriptions (a product with both one-time and subscription options can be bought one-time).
- Product bundles, customizable products (line item properties) and B2B-only products.
- Google Analytics and custom pixels do not fire; only server-to-server pixels (checkout started, completed).
- Local delivery, pickup in store and pickup points.
- Requiring customers to sign in before checkout.
- Many checkout blocks: only blocks with checkout blocking enabled may load, and upsells, loyalty, address autocomplete, consent collection, chat, header, footer and payment-section blocks and informational blocks (trust badges, reviews, disclaimers) may not show.

Meta: no checkout blocks are loaded (source: Meta page above).

Both the ChatGPT and Google pages ask that required legal disclosures appear in the first 6,000 characters of the product description.

## The ChatGPT checkout wording differs between OpenAI and Shopify

- OpenAI (https://chatgpt.com/merchants, checked 2026-12): Shopify and Etsy merchants' catalogs are "already integrated, and no additional setup or application is required". Shopping is live for US users. OpenAI says it is "moving away from a standalone Instant Checkout", with purchases completed on merchant sites, and no fees. It is built on the Agentic Commerce Protocol (feed spec: https://developers.openai.com/commerce/specs/feed); merchants not on Shopify or Etsy apply through a waitlist.
- Shopify (ChatGPT page above): agentic checkout in ChatGPT is active by default for eligible stores, through tools such as UCP and WebMCP, the Shop skill, the Shop App for ChatGPT and dots.

Tell the merchant both, with dates. The practical answer is the same: keep the store's own checkout fast and trustworthy, because many purchases finish there.

OpenAI's prohibited products (https://openai.com/policies/commerce-policies, updated 2026-09-29, checked 2026-12) include, for example, supplements, adult products, nicotine, alcohol above 0.5%, weapons, self-defense items and recalled products. Read the page for the full list before telling a merchant their category is affected.

The optional ChatGPT Business app (formerly the ChatGPT Ads app) lets a business claim a profile, verify identity, run a business agent and see insights. It is not required for product discovery and is not connected to Shopify's knowledge base. Source: https://help.openai.com/en/articles/20001635 (checked 2026-12).

## Google's own requirements for agentic checkout

Source: https://developers.google.com/merchant/ucp/guides/overview/merchant-center (checked 2026-12)

- A Merchant Center account in good standing with approved free listings, a return policy (cost, window and a link) and customer support contact details.
- Items that are not eligible for agentic checkout include subscriptions, instalments, personalised, used, refurbished or final-sale items, pre-orders, bundled services, items with special shipping, gifting, age-restricted and prohibited items, services, rentals and virtual goods.
- Feed attributes such as `native_commerce` and the Prop 65 `consumer_notice` matter mainly for merchants who upload a feed by hand; the Google & YouTube channel handles the feed for most Shopify merchants. Route feed work to `google-shopping-feed`.

## Perplexity and other AI search

- Perplexity is not in Shopify's list of agentic storefront channels (checked 2026-12). Do not claim a Shopify integration.
- No Perplexity merchant program could be confirmed from a primary source (checked 2026-12). Do not describe one. If the merchant has found one, they read its terms themselves.
- What still applies: these tools read the open web, so crawlable product pages, product JSON-LD, clear policies and a readable `/agents.md` and `/llms.txt` help (Step 7 in SKILL.md).

For Microsoft Copilot, use Shopify's Copilot page above; no separate Microsoft merchant page was confirmed (checked 2026-12).

## Data shared with channels

Source: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/data-privacy (checked 2026-12)

- Product data is shared through Catalog (title, description, options, images, price, eligible shipping prices, availability).
- For orders placed through a channel's agentic checkout, the channel receives the buyer's name, email, phone and address.
- Admin data, order history and the customer database are not shared.

The merchant's privacy policy should mention selling through third-party channels; route wording to `policies-and-compliance` (not legal advice).

## The Agentic plan (for merchants not on Shopify)

Source: https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-agentic-plan (checked 2026-12)

A separate plan for brands that sell elsewhere and only want Shopify Catalog and agentic channels. No monthly fee; the online store stays password-protected. Agentic reports are not available on it. Mention it only if the merchant is not on Shopify.

## Developer surfaces (only for merchants with a developer)

Shop MCP, the Universal Commerce Protocol (UCP) and the Catalog API: https://shopify.dev/docs/agents (checked 2026-12). Each store exposes a UCP discovery URL at `/.well-known/ucp` and an MCP endpoint at `/api/ucp/mcp` (listed in the agents.md template docs). Merchants do not need to build anything for the Agentic channel to work.
