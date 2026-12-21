---
name: first-sales-launch
description: Plan and launch the first sales for a Shopify store, safely and in cost order. Use when a merchant says "I have no sales", "get my first customers", "how do I launch my store", "where do I start marketing", "should I run ads yet", "is my store ready for ads" or "send a few free products to creators". Runs a readiness and tracking gate before any spend (store blockers, Meta pixel and Conversions API, Google and YouTube channel, Merchant Center, sold-out items), then a zero-budget track (waitlist, Google free listings, communities, a quick creator seeding kit with unique codes and disclosure, Shop app, AI shopping channels, a light posting rhythm), then break-even math, merchant-set caps and at most one small first paid step through Shop Campaigns or Shopify Autopilot. Hands full Meta, Google or TikTok campaigns to paid-ads-builder, the social calendar and publisher drafts to social-content-engine, and repeatable creator programs to creator-collabs. Writes a 30-day plan; a human publishes and sends.
---

# First Sales Launch

Turns "my store is live, now how do I get customers?" into a 30-day plan the merchant approves step by step. The order is fixed: **readiness gate, then free channels, then one small capped paid step only if the numbers allow it.** Shopify already has free tools for much of this (Campaign Autopilot, Shop Campaigns, the sales channel apps, Sidekick). This skill decides what to do first, checks the store is ready, does the math, and hands work to those tools and to the specialist skills instead of rebuilding them:

- Full ad campaigns on Meta, Google or TikTok: `paid-ads-builder`.
- The social calendar, captions and publisher drafts: `social-content-engine`.
- A repeatable creator, affiliate or paid creator program: `creator-collabs`.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Dry run first.** Show the plan and what will change before any write. This skill creates no ads; campaigns are built paused by `paid-ads-builder`.
- **Explicit "yes" per action** for: any ad spend or budget increase, creating a discount code, creating a draft order, anything touching more than one record.
- **No spend until the merchant sets caps** (daily and lifetime, per channel). Never exceed them. Budget increases over 20% in a day need a fresh yes. "Stop everything" pauses what the agent can reach, then lists what only the merchant can pause.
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

Note which non-Shopify tools are connected (Meta Ads MCP, Google Ads MCP, TikTok for Business MCP, a social publisher such as Buffer, Postiz or Zernio) and record them in the plan for `paid-ads-builder` and `social-content-engine`. Do not assume any of them.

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
| Order source is visible | Orders show a source or UTM in Shopify (`customerJourneySummary`) | Use UTM links on every post and ad (format in [references/social-playbook.md](references/social-playbook.md); full conventions in `tracking-and-analytics`) |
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

Run these before or alongside any paid step. Full how-to, sources and templates: [references/zero-budget-playbook.md](references/zero-budget-playbook.md).

1. **Audience and waitlist:** consented email capture, a launch list, building in public. Welcome flow via the `lifecycle-flows` skill.
2. **Google free listings:** Google & YouTube channel plus Merchant Center feed approved.
3. **Niche communities:** the agent finds threads and drafts genuinely helpful answers; the merchant posts as themselves, discloses they own the store, and only where self-promotion is allowed.
4. **Creator seeding kit (quick version):** shortlist, drafted messages the human sends, a $0 gift draft order per accepted creator (agent creates the draft after a yes, merchant completes it), one unique discount code per creator, and a disclosure reminder. Each gift is not free: it costs the product cost plus shipping. Count it against the money the merchant said they can afford to lose per month, and show the total before the first gift (for example 5 gifts x (product cost + shipping)). Track it in `seller-starter/creators.md`. For a repeatable program, affiliate commission, paid creators, usage rights for ads or disclosure checks, hand to `creator-collabs`, which continues the same tracker.
5. **Shop app:** Shop channel set up; Shop Campaigns (charged per attributed order, on the Shopify bill) if eligible, as the first paid step in Step 4.
6. **AI shopping channels:** check the Agentic sales channel and Catalog status. Being switched on is not the same as being recommended.
7. **Organic social:** a light posting rhythm in the plan (Step 6); the calendar itself is built by `social-content-engine`.

## Step 4: Money, caps and the first paid step (only after the gate passes)

This skill sizes the money and allows at most one small first paid step that Shopify runs. Building and running a Meta, Google or TikTok campaign belongs to `paid-ads-builder` (platform hard caps, paused creation, the launch card, results reading). Formulas, kill rules and the brief template: [references/paid-ads-playbook.md](references/paid-ads-playbook.md).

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

CPA means cost per acquisition (ad spend per order). ROAS means return on ad spend (revenue divided by spend). If break-even CPA is very small (for example under the price of a few clicks), say so honestly: paid ads will likely lose money at this price and margin, so fix price, bundle or AOV first (hand to `offers-and-discounts` or `pricing-strategy`).

### 4b. Caps the merchant sets

Ask for, and write into the plan: total test budget (lifetime), daily cap per channel, and test length. The agent may show a suggested range only if labelled **"judgment, not a platform figure"**. Never pick the number for them. If the caps cannot afford about 2 to 3 times the target CPA (judgment), say a paid test will likely be inconclusive and stay on the free track. TikTok's minimums are high for a first test: campaign budget above $50, ad group daily budget above $20, ad group lifetime budget at least days x $20 ([TikTok budget help](https://ads.tiktok.com/help/article/budget), checked 2026-12).

### 4c. The first paid step

| Route | When | What the agent does |
|---|---|---|
| **Shop Campaigns** | Eligible: business address in a supported country, Shopify Payments, supported currency, Sell directly on Shop with direct checkout, Shopify Network Intelligence on, no private mode. It targets new customers and customers who have not bought in the last 30 days. You set an average cost per acquired customer; each order attributed to the campaign is charged on the Shopify bill, and single charges can be above or below that average; 7-day attribution after a click; refunds and cancellations do not reverse the charge. [Eligibility](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility), [payment](https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment) | Checks eligibility, writes the admin path, the daily budget and the cost per new customer at or below target CPA. Merchant sets it up. |
| **Campaign Autopilot** (Growth > Autopilot) | Free app, not on the Agentic plan. Runs Shopify Messaging email, Shop Campaigns, Meta Advantage+, Microsoft Performance Max, Snapchat, X Ads (early access). The monthly budget is a target and **can be overspent**. [Autopilot](https://help.shopify.com/en/manual/promoting-marketing/autopilot), [requirements](https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations) | Writes the Sidekick prompt below. Recommends approve-each-action mode at first, not auto-run. |
| **A Meta, Google or TikTok campaign** | The merchant wants a specific platform or more control | Hand to `paid-ads-builder` with the gate result, break-even and target CPA, caps and kill rules from this plan. Do not create campaigns from this skill. |
| **No paid step yet** | Break-even CPA is tiny, caps are $0 or too small, or the gate failed | Stay on the free track and say why. |

Ready-to-paste Sidekick prompt (Surface E). Fill the brackets from the plan:

```
Set up Campaign Autopilot for my store with a monthly budget of [CAP] and a maximum cost per new customer of [TARGET CPA].
Use approve-each-action mode so I approve every tactic before it runs. Do not advertise products that are out of stock.
[If I run my own Meta campaign: Do not include Meta ads.] Show me the plan before anything goes live.
```

Before the merchant turns either on, show what they are agreeing to: the daily or monthly amount and currency, the cost per new customer, that Autopilot's monthly budget can be overspent, and that Shop Campaigns can still charge for orders up to 7 days after a click. Wait for a yes and log it.

### 4d. Kill and scale rules (agree them before launch)

Write them into the plan. Defaults (judgment, not platform figures; the merchant can change them):

- Do not judge a test before about 7 days unless a kill rule fires.
- **Kill:** spend reaches about 2x target CPA with zero purchases on that ad set or campaign: propose pausing it.
- **Kill:** any ad on an item that went out of stock: propose pausing that ad today.
- **Scale:** only when cost per purchase is under target CPA for the full test window, in steps of at most 20% per day, each step a fresh yes, never above the caps.
- Judge by the reconciled number from Shopify orders, not the platform's own conversion count (see `weekly-growth-review`).

`paid-ads-builder` uses these same rules and adds the platform limits.

## Step 5: Creative briefs from real product data

For each product in the plan, write a brief with [references/creative-briefs.md](references/creative-briefs.md): read the product's title, description, options, price, images, shipping and return policy and any reviews the customer allowed to be reused. Every hook must name the product fact it comes from. No invented claims, results, reviews, urgency or "was" prices. No AI avatars posing as customers by default; AI is fine for B-roll, resizing and variations of real photos if the merchant agrees. The same briefs feed `paid-ads-builder` and `social-content-engine`.

## Step 6: Organic posting, the short version

Put only the rhythm in the launch plan. The full method (platform choice, pillars, 4-week calendar, captions, platform rules, publisher drafts, weekly loop) is in `social-content-engine`. Essentials: [references/social-playbook.md](references/social-playbook.md).

- Pick 1 or 2 platforms the buyer uses, and scale the rhythm to the merchant's hours and camera comfort from the profile.
- Posts only on in-stock products; low-stock, restock and preorder posts only when true right now. Every post names its product fact and every link carries a UTM.
- This skill does not write to a publisher. `social-content-engine` drafts by default and schedules only after a yes per post or per listed batch. Nothing is ever posted now by the agent, and TikTok posts are always finished by the human.
- No automated DMs, comments or replies. Draft them for the human to send.

## Step 7: Write the 30-day plan

Fill [assets/launch-plan-template.md](assets/launch-plan-template.md) and save it as `seller-starter/launch-plan.md` (or show it in chat). It must include: the gate result, expectations, caps and kill rules, the zero-budget tasks by week with owner (agent with approval / merchant), the first paid step (or "none yet"), the posting rhythm, the creator tracker, and the date of the first weekly review. Then hand off:

- Paid tests and campaigns on Meta, Google or TikTok, hard caps, paused launch and budget changes: `paid-ads-builder` (it writes `seller-starter/ads-plan.md`).
- Organic social: the calendar, captions and publisher drafts: `social-content-engine`.
- The creator program: a repeatable creator or affiliate program, paid creators, usage rights: `creator-collabs`.
- Weekly numbers, profit and kill/scale decisions: `weekly-growth-review`.
- First-order offer or creator codes strategy: `offers-and-discounts`.
- Welcome and abandoned-checkout flows: `lifecycle-flows`.
- Store fixes from the gate: `store-audit`.
- The tracking table in Step 1b (pixel, Conversions API, Google channel, UTMs and order source): `tracking-and-analytics`.

## Stop everything

If the merchant says "stop", "pause everything" or similar: cancel any proposal not yet approved, and for campaigns follow the stop-everything steps in `paid-ads-builder` (pause what a connected tool can reach, read back that it is paused). List what only the merchant can pause, with the exact admin path: Autopilot (Growth > Autopilot > More actions > Pause all channels), Shop Campaigns (Shop channel), Google channel campaigns, and any scheduled posts in the publisher or platform scheduler. Remind them that charges already accrued can still be billed. Log it.

## References

- [references/zero-budget-playbook.md](references/zero-budget-playbook.md): free channels, creator seeding kit, disclosure, Shop app, AI channels.
- [references/paid-ads-playbook.md](references/paid-ads-playbook.md): profit math, budget sizing, kill/scale, Shop Campaigns and Autopilot facts, brief template, log format. Per-platform detail lives in `paid-ads-builder`.
- [references/social-playbook.md](references/social-playbook.md): setup checklist, posting rules and what never to automate. Full method in `social-content-engine`.
- [references/creative-briefs.md](references/creative-briefs.md): brief template, grounded hooks, banned claims.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.
- [assets/launch-plan-template.md](assets/launch-plan-template.md): the 30-day plan.

Sources checked 2026-12. Platform rules change often; anything marked "verify before relying on this" was not confirmed on the platform's own page.
