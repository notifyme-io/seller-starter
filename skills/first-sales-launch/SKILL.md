---
name: first-sales-launch
description: Plan and launch the first sales for a Shopify store, safely and in cost order. Use when a merchant says "I have no sales", "get my first customers", "how do I launch my store", "should I run ads", "set up Facebook, Instagram, Meta, Google or TikTok ads", "what budget should I spend", "make a content calendar", "post on social for me" or "send free products to creators". Runs a readiness and tracking gate before any spend (store blockers, Meta pixel and Conversions API, Google and YouTube channel, Merchant Center), then a zero-budget track (waitlist, Google free listings, communities, creator gifting with unique codes and disclosure, Shop app, AI shopping channels), then an optional paid test with break-even math and merchant-set caps. Routes paid work to Shopify Autopilot or Shop Campaigns where eligible, to official ad tools that create ads paused, or to a ready-to-paste brief. Writes creative briefs from real product data and drafts social posts only; a human publishes and sends.
---

# First Sales Launch

Turns "my store is live, now how do I get customers?" into a 30-day plan the merchant approves step by step. The order is fixed: **readiness gate, then free channels, then a small capped paid test only if the numbers allow it.** Shopify already has free tools for much of this (Campaign Autopilot, Shop Campaigns, the sales channel apps, Sidekick). This skill decides what to do first, checks the store is ready, does the math, and hands work to those tools instead of rebuilding them.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Dry run first.** Show the plan and what will change before any write. Ads are created paused or as a brief, never live.
- **Explicit "yes" per action** for: any ad spend or budget increase, turning an ad on, creating a discount code, creating a draft order, queueing a social post, anything touching more than one record.
- **No spend until the merchant sets caps** (daily and lifetime, per channel). Never exceed them. Budget increases over 20% in a day need a fresh yes. "Stop everything" pauses all campaigns and scheduled posts the agent can reach, then lists what only the merchant can pause.
- **Humans publish and send.** The agent never publishes a social post, never sends a DM, email or creator message, and never switches an ad live.
- **No money moves.** No refunds, payments, gift cards, billing or completing orders.
- **Claims checks** on every ad and post: no invented reviews, results, scarcity or "was" prices. See [references/creative-briefs.md](references/creative-briefs.md).
- **Log every proposed and executed action** in `seller-starter/action-log.md` (or a log block in chat if there is no file access).
- Never ask for passwords, API keys or tokens in chat. Not legal advice.

## Step 0: Detect the surface and load the profile

Detect which tools you have, using [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read and seed catalog, build the plan. The store is password-locked until claimed, so it cannot pass the readiness gate. Plan only, no spend. |
| B. Existing store, hosted connector | Read products, inventory, orders and analytics. Create discount codes. Other writes (draft orders) only through the raw Admin API fallback, one confirmation each. |
| C. Existing store, Shopify AI Toolkit | Same reads. Writes with `shopify store execute --allow-mutations`, one confirmation each. |
| D. No Shopify tools | Read `https://<store>/products.json` and public pages. Ask the merchant for numbers. Everything else becomes a checklist or a brief. |
| E. Hand to Sidekick or Autopilot | Give an exact ready-to-paste prompt or admin path. |

Also check which non-Shopify tools are connected: Meta Ads MCP, Google Ads MCP, TikTok for Business MCP, and a social publisher MCP (Buffer, Postiz or Zernio). Do not assume any of them.

Load `seller-starter/profile.md` if it exists. If any of these are missing, ask (at most 3 questions at a time):

1. What do you sell, and why would someone buy it from you instead of Amazon, AliExpress or Etsy?
2. Do you already have an audience (email list, followers, a community, offline customers)?
3. Selling price, product cost, and what you pay for shipping per order.
4. How much can you afford to lose per month on ads (it can be $0), how many hours a week you have, and are you comfortable on camera?
5. How much should I do without asking? Default: always ask.

## Step 1: Readiness gate (before any spend, always)

Paid traffic amplifies whatever the store already does. Do not recommend spend until every item below is "pass" or the merchant explicitly accepts a named risk. Report the gate as a short table: item, status, what to do, who does it.

### 1a. Store blockers

If the `store-audit` skill has run, reuse its **blockers** list. If not, check at least these, which both the Google & YouTube channel and Autopilot require ([Google channel requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements), [Autopilot requirements](https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations), checked 2026-12):

- Store is not password protected.
- A payment provider is active (Shopify Payments needed for Shop Campaigns).
- Refund policy and terms of service are in the footer; contact information is visible.
- Shipping is set up for the countries you will advertise to.
- At least one active product with clear photos, a price and a real description (not pasted supplier text).

Suggest running `store-audit` for the full list. Trust problems (default look, no about page, no reviews yet, unclear where it ships from) do not block free channels but should be fixed before paying for traffic.

### 1b. Tracking check

Broken tracking wastes the whole first budget silently.

| Check | How | Fix |
|---|---|---|
| Facebook & Instagram channel installed and pixel connected | Ask, or list sales channels: on A, B or C read `publications(first: 20) { nodes { name } }` (installed channels appear by name; a missing one is most likely not installed, confirm with the merchant), or Settings > Apps and sales channels | Install the free channel from the Shopify App Store and connect a pixel |
| **Conversions API actually on** | Since 2026-11-11, connecting a pixel in the Facebook & Instagram channel turns on pixel plus Conversions API (server-side events) automatically, and the old Standard / Enhanced / Maximum levels are gone. **Stores that saved "Standard" or "off" before 2026-11-11 do not send server events and must uninstall and reinstall the channel.** Ask when the channel was installed and what data-sharing level was saved. Confirm in Meta Events Manager > your dataset > event details: look for events received from the server. If the Meta Ads MCP is connected, use its signals/dataset tools to read recent events. Source: [Shopify Meta data sharing](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing), checked 2026-12. | Reinstall the channel (merchant does this in admin), then re-check Events Manager |
| Google & YouTube channel and Merchant Center | Channel installed, Merchant Center account linked (not a multi-client account), products approved. Read rejected products in the channel app or Merchant Center diagnostics. Do not use the search filter `product_publication_status:<id>-rejected`: on 2026-12-20 it was silently ignored and returned every product. Source: [Google channel requirements](https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/requirements) | Fix feed errors listed in Merchant Center or the channel |
| Order source is visible | Orders show a source or UTM in Shopify (`customerJourneySummary`) | Use UTM links on every post and ad (see [references/social-playbook.md](references/social-playbook.md)) |
| TikTok pixel | Only if TikTok is in the plan | Install the free TikTok channel app |

### 1c. Nothing advertised that cannot be bought

Find active products that are sold out:

```graphql
query SoldOutActive {
  products(first: 50, query: "status:active AND inventory_total:<=0") {
    nodes { id title handle tracksInventory variants(first: 50) { nodes { title availableForSale } } }
  }
}
```

The search filter alone is not enough: it also returns untracked products that can still be bought. A product is sold out only when `tracksInventory` is true AND every variant has `availableForSale` false (checked on a preview store 2026-12-20). If the connector rejects the query, check fields with `graphql_schema` or ask the merchant. Exclude these from every ad, post and creator gift until restocked. Never plan ads for out-of-stock items.

If `tracksInventory` is false on products the merchant makes by hand or in small batches, Shopify keeps selling them with no limit. Before any ad or creator push, tell the merchant this can oversell and suggest turning on inventory tracking with real counts (a product edit, after a yes). Record their choice.

### Gate result

- **PASS:** go to Step 2.
- **FIX FIRST:** list the top 3 fixes in plain language, with who does each (agent with approval, Sidekick prompt, or merchant in admin). Free channels in Step 3 that do not depend on the failed item can still start.

## Step 2: Set expectations (say this once, plainly)

- First sales usually take weeks, not days, unless the merchant already has an audience. Same-day first sales in public reports almost always came from an existing list, waitlist or following. This is anecdotal, not a statistic. Source: R10 self-report tally, for example https://www.reddit.com/r/shopify/comments/1ogg166/.
- New ad pixels have no purchase history, so early paid results are noisy and a small budget can be spent with nothing to show for it.
- Friends and family orders are welcome but are excluded from the numbers used to judge channels.
- No promised conversion rates, ROAS or sales numbers. We measure the store's own results weekly.

## Step 3: Zero-budget track (always first)

Run these before or alongside any paid test. Full how-to, sources and templates: [references/zero-budget-playbook.md](references/zero-budget-playbook.md).

1. **Audience and waitlist:** consented email capture, a launch list, building in public. Welcome flow via the `lifecycle-flows` skill.
2. **Google free listings:** Google & YouTube channel plus Merchant Center feed approved.
3. **Niche communities:** the agent finds threads and drafts genuinely helpful answers; the merchant posts as themselves, discloses they own the store, and only where self-promotion is allowed.
4. **Creator seeding kit:** shortlist, drafted messages the human sends, a $0 gift draft order per accepted creator (agent creates the draft after a yes, merchant completes it), one unique discount code per creator, and a disclosure reminder. Each gift is not free: it costs the product cost plus shipping. Count it against the money the merchant said they can afford to lose per month, and show the total before the first gift (for example 5 gifts x (product cost + shipping)).
5. **Shop app:** Shop channel set up; Shop Campaigns (pay per new customer) if eligible.
6. **AI shopping channels:** check the Agentic sales channel and Catalog status. Being switched on is not the same as being recommended.
7. **Organic social:** a 30-day calendar from the catalog, drafted into a publisher as drafts (Step 6).

## Step 4: Paid track (only after the gate passes and caps are set)

Full method, formulas and per-platform limits: [references/paid-ads-playbook.md](references/paid-ads-playbook.md).

### 4a. Profit math first

Compute with the merchant's own numbers and show the working:

```
contribution per order = average order value after discounts
                         - product cost (COGS)
                         - shipping you pay (minus shipping the customer pays)
                         - payment fees (rate x order value + fixed fee)
                         - other per-order costs (packaging, inserts)
break-even CPA         = contribution per order    (the most one sale can cost in ads)
target CPA             = break-even CPA x (1 - share of contribution the merchant wants to keep)
break-even ROAS        = average order value / break-even CPA
```

CPA means cost per acquisition (ad spend per order). ROAS means return on ad spend (revenue divided by spend). If break-even CPA is very small (for example under the price of a few clicks), say so honestly: paid ads will likely lose money at this price and margin, so fix price, bundle or AOV first (hand to `offers-and-discounts`).

### 4b. Caps the merchant sets

Ask for, and write into the plan: total test budget (lifetime), daily cap per channel, and test length. The agent may show a suggested range only if labelled **"judgment, not a platform figure"**. Never pick the number for them. Check the cap against platform minimums (TikTok needs more than $50/day per campaign and more than $20/day per ad group: [TikTok budget help](https://ads.tiktok.com/help/article/budget), checked 2026-12).

### 4c. Channel routing (cheapest and safest first)

| Order | Route | When | What the agent does |
|---|---|---|---|
| 1 | **Shop Campaigns** | Eligible: business address in a supported country, Shopify Payments, supported currency, Sell directly on Shop with direct checkout, Shopify Network Intelligence on, no private mode. You pay per new customer; 7-day attribution after a click; refunds do not reverse the charge. [Eligibility](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility), [payment](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment) | Checks eligibility, writes the admin path and a Sidekick prompt. Merchant sets it up. |
| 2 | **Campaign Autopilot** (Growth > Autopilot) | Free app, not on the Agentic plan. Runs Shopify Messaging email, Shop Campaigns, Meta Advantage+, Microsoft Performance Max, Snapchat, X Ads (early access). The monthly budget is a target and **can be overspent**. [Autopilot](https://help.shopify.com/en/manual/promoting-marketing/autopilot), [requirements](https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations) | Writes a Sidekick prompt (below). Recommends approve-each-action mode at first, not auto-run. |
| 3 | **Meta direct via the official Meta Ads MCP** | Merchant has it connected and does not want Autopilot running Meta on the same catalog (they would compete) | Creates one campaign, created **PAUSED**, after the merchant has set a budget ceiling in Business Suite > Settings > Integrations > Ads MCP server. Human reviews and switches it on. |
| 4 | **Google** | Launch Performance Max through the Shopify Google & YouTube channel in Merchant Center. The official Google Ads MCP cannot create campaigns or set budgets; it reads and manages assets and negative keywords only. [google-ads-mcp](https://github.com/googleads/google-ads-mcp) | Brief plus channel admin path; later reporting and negative keywords via the MCP if connected. |
| 5 | **TikTok** | Only if the merchant's cap covers the minimums above | Brief; or the official TikTok for Business MCP if connected (its guardrails are not documented, so create nothing live; verify before relying on it). |
| any | **No connector** | Always available | A ready-to-paste campaign brief from [references/paid-ads-playbook.md](references/paid-ads-playbook.md) that the merchant enters themselves. |

Ready-to-paste Sidekick prompt (Surface E). Fill the brackets from the plan:

```
Set up Campaign Autopilot for my store with a monthly budget of [CAP] and a maximum cost per new customer of [TARGET CPA].
Use approve-each-action mode so I approve every tactic before it runs. Do not advertise products that are out of stock.
[If I run my own Meta campaign: Do not include Meta ads.] Show me the plan before anything goes live.
```

### 4d. Before any campaign is created

Show a dry-run card and wait for "yes": platform, campaign name, objective, products (all in stock), audience, daily cap, lifetime cap, start state (PAUSED), creative brief used, `special_ad_categories` (normally NONE; housing, finance, jobs, politics, alcohol or health products go to human review). Log the platform IDs and the rollback step (pause or delete the paused campaign).

### 4e. Kill and scale rules (agree them before launch)

Write them into the plan. Defaults (judgment, not platform figures; the merchant can change them):

- Do not judge a test before about 7 days unless a kill rule fires.
- **Kill:** spend reaches about 2x target CPA with zero purchases on that ad set or campaign: propose pausing it.
- **Kill:** any ad on an item that went out of stock: propose pausing that ad today.
- **Scale:** only when cost per purchase is under target CPA for the full test window, in steps of at most 20% per day, each step a fresh yes, never above the caps.
- Judge by the reconciled number from Shopify orders, not the platform's own conversion count (see `weekly-growth-review`).

## Step 5: Creative briefs from real product data

For each product in the plan, write a brief with [references/creative-briefs.md](references/creative-briefs.md): read the product's title, description, options, price, images, shipping and return policy and any reviews the customer allowed to be reused. Every hook must name the product fact it comes from. No invented claims, results, reviews, urgency or "was" prices. No AI avatars posing as customers by default; AI is fine for B-roll, resizing and variations of real photos if the merchant agrees. The Meta Ads MCP only makes single-image link ads ([Meta ads AI connectors](https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors)), so video goes to the merchant or a creator.

## Step 6: Social calendar, drafts only

Method and platform limits: [references/social-playbook.md](references/social-playbook.md).

- Build a 30-day calendar from the catalog and stock: skip out-of-stock products; turn real low-stock, restock and preorder moments into posts only when true.
- Scale the rhythm to the merchant's hours and camera comfort from the profile.
- If Buffer, Postiz or Zernio is connected: list its tools first and use only the one that creates a **draft or queue item that does not publish**. If no draft-only tool exists, export the calendar as a file instead. Never call a publish or "share now" tool.
- No automated DMs, comments or replies. Draft replies for the human to send.
- TikTok requires the user to choose privacy and interaction settings by hand and see a preview before posting ([TikTok content sharing guidelines](https://developers.tiktok.com/doc/content-sharing-guidelines)), so TikTok posts are always finished by the human.

## Step 7: Write the 30-day plan

Fill [assets/launch-plan-template.md](assets/launch-plan-template.md) and save it as `seller-starter/launch-plan.md` (or show it in chat). It must include: the gate result, expectations, caps and kill rules, the zero-budget tasks by week with owner (agent with approval / merchant), any paid test as PAUSED or a brief, the social calendar summary, the creator tracker, and the date of the first weekly review. Then hand off:

- Weekly numbers, profit and kill/scale decisions: `weekly-growth-review`.
- First-order offer or creator codes strategy: `offers-and-discounts`.
- Welcome and abandoned-checkout flows: `lifecycle-flows`.
- Store fixes from the gate: `store-audit`.

## Stop everything

If the merchant says "stop", "pause everything" or similar: pause every campaign the agent created or can reach (Meta Ads MCP pause), unschedule drafts queued in the publisher, list what only the merchant can pause (Autopilot, Shop Campaigns, Google channel campaigns, TikTok) with the exact admin path, and log it.

## References

- [references/zero-budget-playbook.md](references/zero-budget-playbook.md): free channels, creator seeding kit, disclosure, Shop app, AI channels.
- [references/paid-ads-playbook.md](references/paid-ads-playbook.md): profit math, budget sizing, kill/scale, what an agent can and cannot do per platform, brief template.
- [references/social-playbook.md](references/social-playbook.md): 30-day calendar method, platform API limits, safe-to-automate table.
- [references/creative-briefs.md](references/creative-briefs.md): brief template, grounded hooks, banned claims.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.
- [assets/launch-plan-template.md](assets/launch-plan-template.md): the 30-day plan.

Sources checked 2026-12. Platform rules change often; anything marked "verify before relying on this" was not confirmed on the platform's own page.
