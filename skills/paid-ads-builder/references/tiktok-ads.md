# TikTok ads

**Checked 2026-12** (sources read 2026-12-21). TikTok is last in the channel order because its minimums are high for a first test. TikTok is not part of Shopify Autopilot.

## Before choosing TikTok

- Minimums: campaign daily or lifetime budget above $50; ad group daily budget above $20; ad group lifetime budget at least days x $20. If the merchant's caps are below this, TikTok is not an option yet. Say so and stop.
- The TikTok pixel must be installed through the free TikTok sales channel app (readiness gate in `first-sales-launch`).
- Video is required. It comes from the merchant, a creator (`creator-collabs`) or `social-content-engine`. Claims rules from `first-sales-launch` `references/creative-briefs.md` apply.

## Structure

- One campaign, one ad group, a few videos (judgment).
- Use a **lifetime budget** as the hard stop: TikTok does not exceed it by the end of the campaign, and delivery pauses at the allocated budget. The budget type cannot be switched once the campaign is live, so choose it at creation.
- TikTok's automated campaign type is documented as Smart Performance Campaign (https://ads.tiktok.com/help/article/smart-performance-campaign). Other product names (for example "Smart+") were not confirmed for this skill: verify before relying on this.
- Ads for TikTok Shop products need the TikTok sales channel and TikTok Shop set up first (https://help.shopify.com/en/manual/online-sales-channels/tiktok). TikTok's Shop ad campaign types were not checked: verify before relying on this.

## Learning

Volatility declines after about 25 results or 7 days. During learning, avoid pausing, edits and unreasonable budgets.

## Budget changes

TikTok's own advice: raise budgets by at most 40% per change during learning and 30% after, no more often than every 2 days. Our default (+20% per day max, each step a fresh yes, never above the caps) is stricter and wins.

## The TikTok for Business MCP (only if the merchant connected it)

- Two endpoints: `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-flat` (about 400 tools) and `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-layer` (about 40 core tools). No developer credential needed. Tools include creating campaigns, adjusting budgets and pausing ad groups.
- TikTok describes it as running "without human intervention". **This skill overrides that**: every create and budget change needs a yes with the amounts stated, and nothing goes live from the agent.
- No published budget ceilings or paused-by-default behaviour were found: verify before relying on this. So:
  1. List the tools and read the create tool's parameters.
  2. Create only with a disabled or paused status parameter, if the tool has one. If it has none, do not create: write a brief instead.
  3. Read the campaign back and confirm it is not delivering, its budget, budget type and dates.
  4. Pausing is allowed after a yes, and immediately under "stop everything".

## Pause path for the merchant

TikTok Ads Manager: Campaign tab, switch the campaign off. Whether charges can arrive after a pause was not checked: verify before relying on this.

## Sources (checked 2026-12)

- Budgets: https://ads.tiktok.com/help/article/budget
- Learning phase: https://ads.tiktok.com/help/article/learning-phase
- MCP server: https://ads.tiktok.com/help/article/about-tiktok-for-business-mcp-server
- Smart Performance Campaign: https://ads.tiktok.com/help/article/smart-performance-campaign
- Shopify TikTok channel: https://help.shopify.com/en/manual/online-sales-channels/tiktok
- Ad creative policies: https://ads.tiktok.com/help/article/tiktok-advertising-policies-ad-creatives-landing-page-prohibited-content (via [guardrails.md](guardrails.md) G7)
