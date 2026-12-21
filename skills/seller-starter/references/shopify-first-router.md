# Shopify-first router

Before doing a task, check whether a free Shopify tool already does it. If it does, tell the merchant, give them the prompt or admin path, and add only what Shopify does not: the order of work, the money math, the readiness and consent checks, and the copy.

How to use this table:

- **Free native tool**: what Shopify (or Shopify's free channel app) offers. "Free" means no extra app fee. Ad spend and message fees are still paid where noted.
- **Prompt or path**: a ready-to-paste Sidekick prompt (the merchant pastes it into Sidekick in their Shopify admin) or an admin path. Paths marked "verify" were not confirmed on a live admin; tell the merchant to look for the nearest match.
- **When Seller Starter adds value**: which task skill to use, and why. "Redundant" means Shopify already does it well; do not rebuild it.
- Sidekick prompts never mention Partnerz or any Partnerz product.
- Features change often. Every row was checked 2026-12. If the merchant's admin looks different, trust what they see and Shopify's own help pages.

## Table

| Goal | Free native tool | Prompt or path | When Seller Starter adds value |
|---|---|---|---|
| Run paid ads (Meta, Shop Campaigns, Microsoft, Snapchat, X) | Campaign Autopilot. Plans and runs campaigns from store data; you approve each action and set guardrails (budget, cost per customer, region, language). Ad spend is yours | Admin path: Growth > Autopilot. Sidekick: "Look at my store and suggest a first Autopilot setup with a small daily budget. Explain each campaign before anything goes live." | `first-sales-launch`: the readiness and tracking gate before spend, break-even math, the budget cap from the profile, kill rules. Do not rebuild campaign creation |
| Pay only when an ad makes a sale | Shop Campaigns (ads on the Shop app and across Shopify, pay per sale; eligibility rules apply) | Admin path: through Autopilot, or Sales channels > Shop > Campaigns (verify) | `first-sales-launch`: check eligibility and margin first (the cost per sale must stay under profit per order) |
| Google Shopping and YouTube, including free listings | Google & YouTube channel app (free to install): syncs products to Merchant Center, free listings, Performance Max ads | Install: https://apps.shopify.com/google. Requirements include: store not password protected, a payment provider, refund policy and terms of service, visible contact info, a supported shipping country | `store-audit` and `first-sales-launch`: fix feed and policy problems before Google flags them, then free listings first, paid second |
| TikTok | TikTok channel app (free to install): catalog sync, pixel, ads | Install: https://apps.shopify.com/tiktok | `first-sales-launch`: creative briefs from real product data, organic posting plan, capped test |
| Organic social posting | No native posting tool found | n/a | `first-sales-launch`: content calendar and drafts. The merchant posts; Seller Starter never posts or DMs for them |
| Creator seeding and affiliates | Shopify Collabs (free to install; find creators, affiliate links and codes, gifting, payouts). Plan limits reported, unverified | Install: https://apps.shopify.com/collabs | `first-sales-launch`: shortlist and personal outreach drafts, one code per creator, disclosure reminders |
| Store suggestions and setup checklist | Shopify Home setup guide and Sidekick suggestions on Home | Admin path: Home. Sidekick: "Review my store like a first-time shopper. List the 3 things most likely to stop someone from buying, and how to fix each." | `store-audit`: one ranked list across trust, launch readiness, tracking and AI-channel readiness, with proof of each fix. Works from just a URL before the merchant connects anything |
| SEO titles, meta descriptions, product descriptions | Sidekick (writes and bulk-edits content); Autopilot SEO updates reviewed in Sidekick | Sidekick: "Rewrite the descriptions of my 5 best products in plain language. Keep every fact true, add size, material and care details, and show me before you save." | Mostly **redundant**. Seller Starter adds only claims checks (G7) and the "rewrite supplier text" priority from `store-audit` |
| Discount codes, automatic discounts, free shipping | Admin discounts; Sidekick creates discounts | Admin path: Discounts. Sidekick: "Create a 10% welcome code for first orders only, one use per customer, that does not combine with other discounts. Show me the settings before saving." | `offers-and-discounts`: margin check before any discount, stacking and leak audit, launch-offer calendar, honest compare-at prices |
| Bundles | Shopify Bundles app (free) | Install: https://apps.shopify.com/shopify-bundles | `offers-and-discounts`: which bundle keeps a profit, and how to price it |
| Welcome and abandoned checkout emails | Shopify Messaging (formerly Shopify Email). First 10,000 emails a month free, then paid per 1,000. Abandoned checkout automation built in; Autopilot can generate welcome and abandoned checkout automations | Admin path: Marketing > Automations (verify). Sidekick: "Set up a welcome email for new subscribers and an abandoned checkout email. Draft them for my review and keep them turned off until I approve." | `lifecycle-flows`: the content, the order, consent checks, and when to upgrade off Messaging. Neither Messaging nor Flow automations can be created through a public API, so this is guidance plus copy |
| WhatsApp cart and checkout abandonment | Shopify Messaging automated WhatsApp browse, cart and checkout abandonment (Fall '26); message fees may apply (unverified) | Admin path: Marketing > Automations (verify) | `lifecycle-flows`: consent and region checks first; usually later, not day one |
| Internal automations (tag VIPs, low-stock alert, review request trigger) | Shopify Flow (free on paid plans); Sidekick builds Flow workflows from a description | Admin path: Apps > Flow. Sidekick: "Build a Flow that tags a customer VIP after their third order, and show me the workflow before turning it on." | `lifecycle-flows`: which automations matter for a new store. Rebuilding Flow is redundant |
| Redesign or new look | Canvas with Sidekick (whole-store visual editing; reads and updates DESIGN.md) | Sidekick (in Canvas): "Make my homepage clearer for a first-time visitor: what I sell, why it is different, where it ships from. Keep my brand colours. Show me before publishing." | `store-redesign`: decide whether the look is really the problem, write a clean DESIGN.md, IP guard (G9). On a preview store, edits go through Shopify's own `editing-themes` skill |
| Sell through AI shopping assistants (ChatGPT, Copilot, Gemini and others) | Agentic channel: Catalog preview with listing suggestions, knowledge base, eligibility checks | Admin path: Sales channels > Agentic (verify) | `store-audit`: product data and policy fixes that also help eligibility. Being listed is not the same as being recommended; say so |
| Reports and "how am I doing?" | Sidekick (ShopifyQL reports) and Analytics | Sidekick: "Show my sessions, add to carts, reached checkout and orders for the last 30 days, week by week." | `sales-funnel-doctor` and `weekly-growth-review`: turn the numbers into one verdict and one next fix |
| Pricing advice | Smart Pricing advice in Sidekick | Sidekick: "Is my price for [product] in line with similar products? Show what you based it on." | `offers-and-discounts`: profit per order and break-even math from the merchant's own costs |
| Store policies (refund, privacy, terms, shipping) | Shopify policy templates and auto-generated policies | Admin path: Settings > Policies (verify) | `store-audit`: check they exist, are linked in the footer, and match what the store actually does. Not legal advice |
| Back-in-stock and preorder signups | No native back-in-stock signup found (verify in the merchant's admin). Preorders and deposits are possible with selling plans | Manual option: a "notify me" form plus a Flow, or an App Store app | `store-audit` flags sold-out products that still get visits. If an app is needed, follow the Partnerz disclosure policy: disclose, give a neutral alternative, let the merchant choose |

## When Sidekick or Autopilot is the better answer

Say it plainly. Examples:

- "Autopilot already builds and runs these ads inside your admin, with your approval. I will not rebuild that. Let me check your store is ready and work out the most you can pay per sale."
- "Sidekick can rewrite those descriptions in one go. Here is a prompt to paste. I will check the result for claims you cannot back up."

## Sources (checked 2026-12)

- Autopilot: https://help.shopify.com/en/manual/promoting-marketing/autopilot ; https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations
- Shop Campaigns: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility ; https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns
- Google & YouTube: https://apps.shopify.com/google ; https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements
- TikTok: https://apps.shopify.com/tiktok
- Collabs: https://apps.shopify.com/collabs ; https://www.shopify.com/collabs
- Home and Sidekick suggestions: https://help.shopify.com/en/manual/shopify-admin/shopify-home ; https://help.shopify.com/en/manual/shopify-admin/productivity-tools/sidekick
- Sidekick (content, discounts, Flow, reports, Smart Pricing): https://help.shopify.com/en/manual/shopify-admin/productivity-tools/sidekick ; https://www.shopify.com/sidekick ; https://www.shopify.com/editions/fall2026
- Discounts: https://help.shopify.com/en/manual/discounts/discount-methods/discount-codes ; https://help.shopify.com/en/manual/discounts/discount-methods/automatic-discounts ; https://help.shopify.com/en/manual/discounts/discount-combinations
- Bundles: https://apps.shopify.com/shopify-bundles ; https://help.shopify.com/en/manual/products/bundles/shopify-bundles
- Messaging: https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-email/pricing ; https://apps.shopify.com/shopify-email ; https://www.shopify.com/editions/winter2026 (SMS) ; https://www.shopify.com/editions/fall2026 (WhatsApp abandonment)
- Flow: https://shopify.dev/docs/apps/build/flow ; https://help.shopify.com/en/manual/shopify-flow/create/templates
- Canvas: https://help.shopify.com/en/manual/online-store/themes/canvas ; https://www.shopify.com/news/introducing-canvas
- Agentic channel: https://www.shopify.com/blog/agentic-shopping
- Policies: https://shopify.dev/docs/api/admin-graphql/latest/mutations/shopPolicyUpdate
- Selling plans (preorders): https://shopify.dev/docs/api/admin-graphql/latest/mutations/sellingPlanGroupCreate
- Meta data sharing (pixel and Conversions API through the Facebook & Instagram app): https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing
