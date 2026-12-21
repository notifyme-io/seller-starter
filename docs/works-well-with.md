# Works well with

Other AI connectors, MCP servers and skill packs that pair well with Seller Starter, grouped by the job you want done. Shopify's own free tools come first in every group, because the rule behind Seller Starter is **fix the store before you spend**. You do not need any of these to use Seller Starter.

Checked in December 2026. Tools change quickly, so check the link before you connect anything.

## Before you connect anything

- **These are third-party tools.** Seller Starter does not make, control, review or support them. Each one has its own terms, privacy policy and pricing. Read them before you connect.
- **Each one uses your own account.** You sign in with the tool's own login. Never paste a password, API key or token into a chat.
- **Start read-only where you can.** Several tools offer a read-only mode or let you pick access on the consent screen. Turn on write access only when you need it.
- **Keep approvals on.** Ad, email and social tools can spend money or reach customers. Seller Starter always asks before it writes, spends, sends or publishes. Keep each tool's own approval settings on too.
- **Remove what you stop using.** Disconnect old connectors and revoke old keys in the tool's settings.
- **Free to install is not the same as free.** Ad spend, message sending and paid API plans cost money.

Each line below shows: what the tool does, where to get it, its license or terms, and which Seller Starter skill it pairs with. "Official" means the company that runs the product publishes the tool. "Community" means someone else does.

## Shopify's own tools (start here)

- **Shopify connectors for AI tools** (official, Shopify). Connect your store to ChatGPT, Claude, Gemini, Grok, Perplexity, Muse or Microsoft Copilot, with the access level you choose. [Help page](https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools). Terms: Shopify service. Pairs with: `seller-starter` and every task skill.
- **Shopify AI Toolkit** (official, Shopify). Helps an AI work with Shopify's docs, APIs, themes and store management through Shopify CLI. It sends usage data by default; to turn that off, create the opt-out file the toolkit's README describes or set `DO_NOT_TRACK=1`. [GitHub](https://github.com/Shopify/shopify-ai-toolkit). License: MIT. Pairs with: `seller-starter`, `store-redesign`, `store-speed-check`, `product-page-optimizer`.
- **Agentic storefronts** (official, Shopify). Lets shoppers find and buy your products inside AI assistants. It needs complete store policies and Shopify Catalog eligibility. [Help page](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts). Terms: included with Shopify. Pairs with: `ai-shopping-visibility`, `store-audit`, `policies-and-compliance`.
- **Sidekick and Autopilot** (official, Shopify). Shopify's admin assistant, plus marketing that runs only with your approval. [Help page](https://help.shopify.com/en/manual/promoting-marketing/autopilot). Terms: included (ad spend extra). Pairs with: `seller-starter`, `first-sales-launch`, `paid-ads-builder`.
- **Shopify Messaging** (official, Shopify). Email, SMS and WhatsApp marketing and automations. [App Store](https://apps.shopify.com/shopify-messaging). Terms: free to install; sending may cost extra. Pairs with: `lifecycle-flows`, `email-campaigns`.
- **Shopify Flow** (official, Shopify). Automations such as low-stock alerts, tagging customers or hiding sold-out products. [App Store](https://apps.shopify.com/flow). Terms: free. Pairs with: `inventory-and-preorders`, `customer-support-setup`, `lifecycle-flows`, `reviews-and-social-proof`.
- **Shopify Forms** (official, Shopify). Sign-up forms and popups to grow your email list. [App Store](https://apps.shopify.com/shopify-forms). Terms: free. Pairs with: `lifecycle-flows`, `email-campaigns`.
- **Shopify Bundles** (official, Shopify). Fixed bundles and multipacks. [App Store](https://apps.shopify.com/shopify-bundles). Terms: free. Pairs with: `offers-and-discounts`, `pricing-strategy`.
- **Shopify Search & Discovery** (official, Shopify). Store search, filters and product recommendations. [App Store](https://apps.shopify.com/search-and-discovery). Terms: free. Pairs with: `product-page-optimizer`, `sales-funnel-doctor`.
- **Shopify Translate & Adapt** (official, Shopify). Translate and adapt your store for each market. [App Store](https://apps.shopify.com/translate-and-adapt). Terms: free. Pairs with: `international-selling`.
- **Shopify Collabs** (official, Shopify). Find, gift and pay creators and affiliates. [App Store](https://apps.shopify.com/collabs). Terms: free to install. Pairs with: `creator-collabs`.
- **Shopify Inbox** (official, Shopify). Live chat with shoppers. [App Store](https://apps.shopify.com/inbox). Terms: check the listing (we could not re-check it in December 2026). Pairs with: `customer-support-setup`.
- **Sales channel apps** (official listings by Google, Meta and TikTok). [Google & YouTube](https://apps.shopify.com/google) for free listings, Merchant Center and Google ads. [Facebook & Instagram](https://apps.shopify.com/facebook) for your catalog, pixel and Conversions API. [TikTok](https://apps.shopify.com/tiktok) for TikTok ads and TikTok Shop. Terms: free to install (ad spend extra). Pairs with: `google-shopping-feed`, `sales-channels-expansion`, `tracking-and-analytics`, `paid-ads-builder`.

## Ads

Only run ads after the store passes `store-audit`. Start with a small, capped test.

- **Meta Ads MCP server** (official, Meta). Reporting and campaign management for Facebook and Instagram ads from your AI assistant. New campaigns are created paused. [Meta docs](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors). Terms: Meta service, sign in with Facebook Login for Business. Pairs with: `paid-ads-builder`, `tracking-and-analytics`, `weekly-growth-review`.
- **TikTok for Business MCP server** (official, TikTok). Create, target and report on TikTok ad campaigns from an assistant. TikTok's minimum budgets make it a costly first test for most new stores. [TikTok help](https://ads.tiktok.com/help/article/about-tiktok-for-business-mcp-server). Terms: TikTok service. Pairs with: `paid-ads-builder`.
- **Google Ads MCP** (official, Google Ads). Mostly read-only Google Ads reporting that you run on your own computer. It can add negative keywords, labels and assets, but cannot create campaigns or budgets. [GitHub](https://github.com/googleads/google-ads-mcp). License: Apache-2.0. Pairs with: `paid-ads-builder`, `weekly-growth-review`.
- **google/skills** (official, Google). Agent skills for Google Ads API setup, account diagnostics and Google Analytics data. [GitHub](https://github.com/google/skills). License: Apache-2.0. Pairs with: `paid-ads-builder`, `tracking-and-analytics`.
- **claude-ads** (community). Deeper paid-media audits across many ad platforms, useful once you already spend on ads. [GitHub](https://github.com/AgriciDaniel/claude-ads). License: MIT. Pairs with: `paid-ads-builder`.

## Email and SMS

Shopify Messaging and Forms (above) come first. If you already use one of these platforms, its connector lets your assistant work inside it.

- **Klaviyo MCP server** (official, Klaviyo). Campaigns, flows, segments, forms and reports. A read-only mode is available. [Klaviyo docs](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server). Terms: Klaviyo service. Pairs with: `lifecycle-flows`, `email-campaigns`, `weekly-growth-review`.
- **klaviyo/agent-skills** (official, Klaviyo). Skills for working with Klaviyo forms, store analytics and brand voice. Some are experimental and most are aimed at developers. [GitHub](https://github.com/klaviyo/agent-skills). License: MIT. Pairs with: `email-campaigns`, `brand-and-positioning`.
- **Omnisend MCP** (official, Omnisend). Campaigns, automations, segments, forms and analytics. You can pick read-only access on the consent screen. [Omnisend docs](https://api-docs.omnisend.com/reference/mcp-server-v2.md). Terms: Omnisend service. Pairs with: `lifecycle-flows`, `email-campaigns`, `offers-and-discounts`.
- **MailerLite MCP** (official, MailerLite). Manage email marketing and automations from Claude or ChatGPT. [MailerLite page](https://www.mailerlite.com/features/mcp). Terms: MailerLite service. Pairs with: `email-campaigns`, `lifecycle-flows`.
- **Brevo MCP** (official, Brevo). Contacts, email and SMS campaigns, WhatsApp. [Brevo docs](https://developers.brevo.com/docs/mcp-protocol). Terms: Brevo service. Pairs with: `email-campaigns`.

## Social posting and design

- **Canva AI Connector** (official, Canva). Search your designs, create new ones and export them from ChatGPT, Claude, Gemini or Copilot. Canva says it works on all accounts, including Canva Free. [Canva help](https://www.canva.com/help/mcp-agent-setup/). Terms: Canva service. Pairs with: `product-photos`, `social-content-engine`, `brand-and-positioning`, `store-redesign`.
- **Buffer MCP** (official, Buffer). Draft, queue, schedule and review social posts. It can reach your whole Buffer account, so keep approvals on. [Buffer page](https://buffer.com/mcp). Terms: Buffer service. Pairs with: `social-content-engine`.
- **Postiz** (official, open source). Open-source social scheduler with a cloud version or a self-hosted one. Self-hosting needs your own approved developer apps for each network. [GitHub](https://github.com/gitroomhq/postiz-app). License: AGPL-3.0. Pairs with: `social-content-engine`.
- **Ayrshare plugin for Claude** (official, Ayrshare). Publish and schedule posts on many networks through Ayrshare's paid API. Better suited to agencies than to a single new store. [GitHub](https://github.com/ayrshare/ayrshare-social-media-api-claude-plugin). License: none stated in the repo; Ayrshare terms apply. Pairs with: `social-content-engine`.

## Analytics and measurement

Shopify Analytics and the sales channel apps (above) come first.

- **Google Analytics MCP** (official, Google). Ask questions about your GA4 reports with read-only access. [GitHub](https://github.com/googleanalytics/google-analytics-mcp). License: Apache-2.0. Pairs with: `tracking-and-analytics`, `sales-funnel-doctor`, `weekly-growth-review`.
- **Microsoft Clarity MCP** (official, Microsoft). Insights from Clarity session recordings and heatmaps, so you can see where shoppers get stuck. [GitHub](https://github.com/microsoft/clarity-mcp-server). License: MIT. Pairs with: `sales-funnel-doctor`, `product-page-optimizer`.
- **PostHog MCP** (official, PostHog). Analytics and funnels for stores that already use PostHog. [PostHog docs](https://posthog.com/docs/model-context-protocol). Terms: PostHog service. Pairs with: `tracking-and-analytics`.
- **Google Search Console MCP** (community; we found no official Google one). See which searches bring visitors, inspect pages and check sitemaps. Two options: [mcp-gsc](https://github.com/AminForou/mcp-gsc) (license: MIT) and [search-console-mcp](https://github.com/saurabhsharma2u/search-console-mcp), which also covers Bing and GA4 (license: MIT). Both need your own Google sign-in setup. Pairs with: `seo-starter`, `weekly-growth-review`, `ai-shopping-visibility`.

## SEO, speed and research

- **Chrome DevTools MCP** (official, Chrome DevTools team). Measure page speed and Core Web Vitals and find what slows your store down. [GitHub](https://github.com/ChromeDevTools/chrome-devtools-mcp). License: BSD-3-Clause. Pairs with: `store-speed-check`, `product-page-optimizer`, `store-audit`.
- **claude-seo** (community). A large SEO skill pack with a Shopify module, schema checks and AI search checks. [GitHub](https://github.com/AgriciDaniel/claude-seo). License: MIT. Pairs with: `seo-starter`, `ai-shopping-visibility`.
- **Ahrefs MCP** (official, Ahrefs). Keyword, backlink and competitor data. Needs a paid Ahrefs plan. [Ahrefs docs](https://docs.ahrefs.com/docs/mcp/reference/introduction). Terms: Ahrefs service. Pairs with: `seo-starter`, `competitor-research`.
- **DataForSEO MCP** (official, DataForSEO). Search results, keyword volume and backlink data through a paid API. [GitHub](https://github.com/dataforseo/mcp-server-typescript). License: Apache-2.0. Pairs with: `seo-starter`, `competitor-research`.
- **Firecrawl MCP** (official, Firecrawl). Search and read public web pages for research through a paid API. Respect each site's terms, and never copy another store's text or images. [GitHub](https://github.com/firecrawl/firecrawl-mcp-server). License: MIT. Pairs with: `competitor-research`, `niche-and-product-validation`.

## Customer support

Shopify Inbox and Flow (above) come first.

- **Gorgias MCP** (official, Gorgias). Connect your assistant to the Gorgias helpdesk. [Gorgias MCP](https://mcp.gorgias.com). Terms: Gorgias service. Pairs with: `customer-support-setup`.
- **gorgias/mcp-cookbook** (official, Gorgias). Ready-made skill recipes for the Gorgias MCP. [GitHub](https://github.com/gorgias/mcp-cookbook). License: MIT. Pairs with: `customer-support-setup`.
- **Intercom MCP** (official, Intercom). For stores already on Intercom. US and EU data regions are supported; Australia is not yet. [Intercom docs](https://developers.intercom.com/docs/guides/mcp). Terms: Intercom service. Pairs with: `customer-support-setup`.

## Shipping, translation and automation

- **Shippo MCP and skills** (official, Shippo). Shipping rates and labels from an assistant. Needs a Shippo account. [GitHub](https://github.com/goshippo/ai). License: MIT. Pairs with: `shipping-setup`.
- **DeepL MCP server** (official, DeepL). Translate text and documents with glossaries. Use it after Translate & Adapt. Needs a DeepL API plan. [GitHub](https://github.com/DeepL/deepl-mcp-server). License: MIT. Pairs with: `international-selling`.
- **Zapier MCP** (official, Zapier). Connects your assistant to many apps through Zapier actions. Useful for apps that have no connector of their own. [Zapier docs](https://docs.zapier.com/mcp/home). Terms: Zapier service; plugin code MIT. Pairs with: `reviews-and-social-proof`, `loyalty-and-referrals`, and any skill that needs an app without a connector.

## Inventory and preorders

- **Shopify Flow and native inventory** (official, Shopify). Low-stock alerts, and hiding or tagging sold-out products. [App Store](https://apps.shopify.com/flow). Terms: free. Pairs with: `inventory-and-preorders`.
- **Notify Me! MCP** (official, Notify Me!). Back-in-stock, preorder and wishlist settings and demand data for stores that use the Notify Me! app. Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! app. Neutral alternatives: any back-in-stock or preorder app from the Shopify App Store, or Shopify Forms plus a Flow workflow. [Details](https://notify-me.io/llms.txt). Terms: Notify Me! service; needs the app and your own API key. Pairs with: `inventory-and-preorders`.
- **shopify-admin-skills** (community). Store operations workflows and reports. [GitHub](https://github.com/40RTY-ai/shopify-admin-skills). License: MIT. Pairs with: `inventory-and-preorders`, `weekly-growth-review`.

## Reviews and loyalty

In December 2026 we found **no official AI connector** from Judge.me, Okendo, Yotpo, Loox, Stamped or Smile.io. The only ones we found were made by third parties that ask for your account's API key, so we do not list them. Use the app's own dashboard, Shopify Flow, or Zapier MCP instead. Pairs with: `reviews-and-social-proof`, `loyalty-and-referrals`.

## Other skill packs

These are general skill packs. They are not Shopify-specific unless noted, so use them alongside Seller Starter, not instead of its approval gates.

- **marketingskills** (community). Marketing skills for conversion, copywriting, emails, ad creative, pricing, referrals, influencer marketing and competitor research. [GitHub](https://github.com/coreyhaines31/marketingskills). License: MIT. Pairs with: `product-page-optimizer`, `email-campaigns`, `paid-ads-builder`, `pricing-strategy`, `loyalty-and-referrals`, `creator-collabs`, `competitor-research`, `offers-and-discounts`.
- **eCommerce-Skills** (community, nexscope). Many single-topic ecommerce skills, including product research. [GitHub](https://github.com/nexscope-ai/eCommerce-Skills). License: MIT. Pairs with: `niche-and-product-validation`.
- **claude-marketing** (community). Skills for Google Ads, Meta Ads, Klaviyo, GA4, Shopify and SEO. [GitHub](https://github.com/dgtldept/claude-marketing). License: MIT. Pairs with: `paid-ads-builder`, `tracking-and-analytics`.

## Where to find more

- [skills.sh](https://skills.sh): an open skills directory with a security check before you install. Install from it with `npx skills add <owner>/<repo>`.
- [Claude plugins](https://claude.com/plugins): Anthropic's plugin and connector directory.
- [Gemini CLI extensions](https://geminicli.com/extensions/): Google's extension gallery for Gemini CLI.
- ChatGPT: the apps and plugins directory inside ChatGPT settings.
- [Official MCP Registry](https://registry.modelcontextprotocol.io): the best place to check whether a connector really comes from the vendor.
- Community lists: [awesome-agent-skills](https://github.com/heilcheng/awesome-agent-skills), [claude-code-skills](https://github.com/VoltAgent/claude-code-skills), [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers). These are unreviewed, so check each tool yourself.

---

Seller Starter is not made, endorsed or reviewed by Shopify, and no tool on this page endorses Seller Starter. Names and trademarks belong to their owners. Listing a tool here is not a guarantee of its safety, pricing or availability. We re-check this list every quarter. Found a broken link or a better official option? Open an issue in the Seller Starter repository.
