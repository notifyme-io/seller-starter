# Surfaces: what you can do depending on how you are connected

This file is shared by every Seller Starter skill. The canonical copy lives in `skills/seller-starter/references/surfaces.md`. Every other skill gets a byte-identical copy (made by `tools/sync-shared.mjs`). Do not edit the copies.

**Checked 2026-12** (sources read 2026-12-20). Shopify changes these tools often. If something here does not match what you see, trust the live tool descriptions and Shopify's own instructions.

A "surface" is the way you (the AI assistant) are connected to the merchant's store. Detect it before doing anything else, then tell the merchant in one plain sentence, for example: "I can read and edit your existing store through the Shopify connector, and I will ask before every change."

## Step 0: detect the surface

Check in this order and stop at the first match.

1. **A. Shopify MCP preview store.** You can see Shopify MCP tools such as `create_store`, `graphql_query`, `theme_bash` (often with a client prefix, for example `mcp__shopify__graphql_query`) and you are working on an unsaved preview store whose domain you have (created in this chat or in an earlier one, for example noted in the profile). These tools only work on new, unsaved preview stores. If the merchant has a saved or existing store, these tools cannot reach it: go to the next checks.
2. **B. Existing store through an official hosted connector.** You can see Shopify connector tools for products, collections, inventory, discount codes, orders, customers, analytics questions or theme edits (names differ per AI app).
3. **C. Existing store through the Shopify AI Toolkit.** You are a coding agent with a terminal, and the Shopify CLI is installed and signed in (`shopify store auth` has been run by the merchant). Do not install anything without asking.
4. **D. No Shopify tools.** None of the above. Work read-only from the public storefront. If the merchant wants you to act on their store, point them to Shopify's setup guide at https://www.shopify.com/SKILL.md so they can connect first, and continue in read-only mode meanwhile.
5. **E. Hand to Sidekick or Autopilot.** Always available, alongside any of the above. Use it whenever a free Shopify tool already does the job, or when your surface cannot do the step.

More than one can be true (for example B plus E). Use the strongest surface for reading, and E whenever Shopify's own tool does the job better or for free.

## Capability table

| Task | A. Preview store (Shopify MCP) | B. Existing store, hosted connector | C. Existing store, AI Toolkit | D. No Shopify tools | E. Sidekick / Autopilot |
|---|---|---|---|---|---|
| Read products, collections, stock | Yes (`graphql_query`) | Yes (named actions) | Yes (`shopify store execute`) | Public data only (`/products.json`) | Merchant asks Sidekick |
| Edit products, prices, stock | Yes (`graphql_mutation`) | Yes, one item at a time | Yes, with `--allow-mutations` | No. Give a Sidekick prompt | Yes, approve in admin |
| Discount codes | No: on 2026-12-20 the preview MCP refused discount reads and writes (no discount scope). Write the plan, create after the store is saved | Yes (named action) | Yes, with `read_discounts,write_discounts` scopes | No | Yes (Sidekick) |
| Automatic, BXGY, free-shipping discounts | No (same reason) | Raw Admin API fallback, confirm each | Yes, same scopes | No | Yes (Sidekick) |
| Orders and customers | No: on 2026-12-20 the preview MCP refused order and customer reads (no `read_orders` or `read_customers` scope). Ask the merchant; a new preview store has none anyway | Read only | Read (scopes permitting) | No | Yes |
| Analytics | Limited (new store has no data) | Read-only questions, one at a time | Read (scopes permitting) | Ask the merchant for numbers | Yes (Sidekick reports) |
| Pages, menus, metafields, markets, translations | Yes (`graphql_mutation`) | Raw Admin API fallback, confirm each | Yes | No | Yes |
| Theme edits | Yes (`theme_bash`, `theme_commit`) | Yes, edits stay pending | Yes (`shopify theme` commands) | No. Give a Canvas or Sidekick brief | Yes (Canvas) |
| Publish a theme | `theme_publish` after an explicit yes | Needs confirmation | `shopify theme publish` after a yes | No | Merchant publishes |
| Screenshots | `theme_screenshot` | Yes (connector screenshots) | Preview link plus any screenshot tool | Ask the merchant | Merchant previews |
| Email, SMS, Flow automations | No | No public create API | Flow automations (since Fall '26) | No | Yes (Messaging, Flow, Autopilot) |
| Ads (Meta, Microsoft, Snapchat, X, Shop Campaigns) | No | No | No | No | Yes (Autopilot) |
| Payments, plan, taxes, domains, refunds, gift cards, staff | Blocked | Blocked | Never (G5) | No | Merchant only, in admin |

**Other connections.** This table covers Shopify connections only. Some task skills can also use a third-party connection the merchant set up themselves, such as an ad platform's official MCP server or connector, an email provider's MCP server, or a social scheduler. Those follow the same gates (G1, G2, G3 and G6) and the task skill's own reference. Never ask for their passwords or keys in chat (G5).

## A. Preview store through Shopify MCP

**Exact tools:** `create_store`, `find_mock_shops`, `graphql_query`, `graphql_mutation`, `graphql_schema`, `theme_bash`, `theme_commit`, `theme_publish`, `theme_screenshot`, `store_info`, `use_skill` (Shopify's skills: `start-business`, `admin-graphql`, `editing-themes`).

**Facts to respect:**
- Works only on new, unsaved preview stores. After the merchant saves (claims) the store, calls with its domain fail. Plan for the move to B, C or E.
- Blocked even here: refunds, gift card writes, staff management, theme deletion, theme publishing through GraphQL.
- Before a write that archives, deletes, unpublishes or overwrites values on more than one record, or on records the merchant did not name: read them, say how many and which, wait for a yes.
- If a mutation fails after it was sent, do not resend. Read the records to check.
- `theme_commit` has no undo. On a preview store a commit changes the live theme at once. `theme_publish` only after the merchant says yes.
- Load Shopify's `editing-themes` skill (with `use_skill`) before the first theme change, and `admin-graphql` before writing GraphQL.
- Treat the preview store domain like a password: do not show it to the merchant. Share the preview link from `store_info` instead (it expires after about 30 minutes).
- Products copied from a mock shop carry the metafield `setup_mcp.sample`, so they can be found and removed later.
- Scopes refused on the preview MCP (2026-12-20): discounts (`read_discounts`, `write_discounts`), orders, customers, legal policies, locations, pixels and reports. A refused read is "unknown", not "none": ask the merchant, and plan the step for after the store is saved.

**What to do:** let Shopify's `start-business` skill finish setup first and never contradict it. Then do preview-safe work only: audit, product data fixes, offers, theme design through `editing-themes`, all with G1 and G2. Ads, emails and flows wait until the store is saved and the merchant moves to B, C or E.

## B. Existing store through an official hosted connector

Connectors exist for ChatGPT, Claude, Gemini, Grok, Microsoft 365 Copilot, Muse and Perplexity. Tool names differ per AI app, so recognise them by what they do.

**Named actions (from the Claude connector help page):**
- Products: create; update title, description, status, images, variant prices and SKUs; rename options; search; bulk set active, draft or archived.
- Collections: manual or smart collections; update; add products.
- Inventory: read stock per location; set available quantity with a reason (a stale count stops the update).
- Orders: list and open only. Customers: look up and read.
- Discounts: create discount codes (whole store, products or a collection; minimum purchase; start date; who can use it).
- Analytics: read-only questions. Ask one question at a time.
- Theme: edit any theme; edits stay pending until committed; screenshots; publishing needs confirmation.
- Fallback: pages, blogs, navigation menus, metafields, markets and translations go through raw Admin API calls with a confirmation before each change. Results vary more.

**Hard limits:** cannot change plan, payments, taxes or domains; cannot refund, cancel, capture, return or touch gift cards even with write access; cannot delete themes; changes items one at a time, so a large batch can stop partway. Gemini works with existing stores only. Muse covers products, inventory and discounts.

**What to do:** use named actions first. For batches, change one item, read it back, log it (G4), then continue, so a stop partway leaves a clear record. For automatic, BXGY or free-shipping discounts, use the raw Admin API fallback with a confirmation, or hand it to Sidekick (E). Tell the merchant once that data shared with the AI app falls under that AI vendor's terms.

## C. Existing store through the Shopify AI Toolkit (coding agents)

**Exact commands:**
- `shopify store auth --store <store>.myshopify.com --scopes <comma-separated Admin API scopes>`: the merchant runs this and signs in through Shopify in their browser. Ask only for the scopes the task needs (for example `read_products` for an audit).
- `shopify store execute`: runs an Admin GraphQL query. Writes are off unless `--allow-mutations` is passed. Check `shopify store execute --help` for the exact flags before use.
- Themes: `shopify theme pull`, then edit locally, then `shopify theme share` (uploads as a new, unpublished theme) or `push` to an unpublished theme, `shopify theme open` for a preview link, `shopify theme publish` only after a yes.

**Facts to respect:** access is limited by the scopes requested and the signed-in staff account. Since Fall '26 the Toolkit can build and manage Shopify Flow automations. The Toolkit has telemetry on by default (on Claude Code it can send the merchant's latest prompt to Shopify); tell the merchant it can be turned off with an opt-out file, as described in the Toolkit's README.

**What to do:** never ask for or handle tokens; the merchant signs in. Run read queries freely, and add `--allow-mutations` only for a write the merchant approved.

## D. No Shopify tools (read-only public mode)

**What you can read** (any store that is not password protected):
- `https://<store-domain>/products.json?limit=250&page=N`, `/products/<handle>.js`, `/collections/<handle>/products.json`
- `/sitemap.xml`, `/robots.txt`
- `/policies/refund-policy`, `/policies/privacy-policy`, `/policies/terms-of-service`, `/policies/shipping-policy`
- Page HTML (titles, meta tags, headings, structured data)
- PageSpeed Insights: `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=<page>&strategy=mobile`

**Limits:** `products.json` returns at most 250 items per page and may be disabled or rate limited. Password-protected stores return nothing. Fetch lightly, and only the merchant's own store (plus a few pages of reference shops for redesign, G9). Never bulk-collect another store's catalog.

**What to do:** audit and advise from public data plus numbers the merchant shares (ask for screenshots of Analytics if needed). Deliver every fix as a ready-to-paste Sidekick prompt or an admin path (E). If they want you to make changes yourself, point them to https://www.shopify.com/SKILL.md to connect.

## E. Hand to Sidekick or Autopilot

- **Sidekick** is Shopify's assistant inside the admin, included in every plan. It can build Flow automations, edit themes in Canvas, create discounts, write content, run reports and show proactive suggestions on Home.
- **Campaign Autopilot** (Growth > Autopilot) recommends and runs marketing on Shopify Messaging email, Shop Campaigns, Meta Advantage+, Microsoft Performance Max, Snapchat, X Ads and SEO edits. The merchant approves or rejects each action, sets guardrails, and can pause any time. Not in its channel list: Google Ads, TikTok, organic social.
- **Shopify Messaging** sends email, SMS and automated WhatsApp abandonment messages. **Shopify Flow** runs automations; neither has a public API to create automations, so build them through Sidekick, the Flow app, or (C) the AI Toolkit.

**How to hand off:** give one ready-to-paste prompt in a code block, say exactly where to paste it ("open Sidekick in your Shopify admin"), say what the merchant should see, and ask them to tell you the result so you can log it (G4). Never put a product made by the Notify Me! team (Seller Starter's maker) in a Sidekick prompt.

## Sources

- Shopify setup guide: https://www.shopify.com/SKILL.md
- Shopify MCP docs: https://shopify.dev/docs/api/shopify-mcp
- Shopify MCP tool descriptions and skills (`start-business`, `admin-graphql`, `editing-themes`), observed 2026-12-20
- Connecting AI tools: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools
- Shopify connector for Claude: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude
- Considerations for third-party AI tools: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/considerations
- Shopify AI Toolkit: https://github.com/Shopify/shopify-ai-toolkit and https://shopify.dev/docs/apps/build/ai-toolkit
- Shopify CLI store auth: https://shopify.dev/docs/api/shopify-cli/store/store-auth
- Shopify CLI store execute: https://shopify.dev/docs/api/shopify-cli/store/store-execute
- Shopify CLI theme commands: https://shopify.dev/docs/api/shopify-cli/theme
- Sidekick: https://help.shopify.com/en/manual/shopify-admin/productivity-tools/sidekick
- Autopilot: https://help.shopify.com/en/manual/promoting-marketing/autopilot
- Shopify Editions Fall '26: https://www.shopify.com/editions/fall2026
- Shopify Messaging pricing: https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing
- Shopify Flow developer docs: https://shopify.dev/docs/apps/build/flow
- PageSpeed Insights API: https://developers.google.com/speed/docs/insights/v5/get-started
- Shopify API terms (no scraping, no product index): https://www.shopify.com/legal/api-terms
