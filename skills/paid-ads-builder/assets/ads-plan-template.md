# Ads plan: <store name>

Save as `seller-starter/ads-plan.md`. One section per channel. Created by Seller Starter on <date>. Nothing here is live until the merchant switches it on.

## Entry check

| Item | Status | Source |
|---|---|---|
| Readiness gate (`first-sales-launch` Step 1) | pass / fix first | launch-plan.md, <date> |
| Conversions API sending server events (Meta) | confirmed / not used | Events Manager, <date> |
| Merchant Center products approved (Google) | confirmed / not used | <date> |
| Sold-out products excluded | <list or none> | query run <date> |
| UTMs on every ad link | yes / no | |

## Money

| | Value | Set by |
|---|---|---|
| Contribution per order | <n> | profit math, <date> |
| Break-even CPA | <n> | |
| Target CPA | <n> | |
| Currency | <code> | |

## Channel: <Shop Campaigns / Autopilot / Meta / Google PMax / Google Search / TikTok>

| Cap | Merchant's number | Platform setting that enforces it | Worst case on one day |
|---|---|---|---|
| Daily cap | <n> | <daily budget n, or cap / overspend factor> | <for example Meta 1.75x daily, Google 2x daily> |
| Total cap | <n> | <lifetime budget / campaign spending limit / campaign total budget / none (Autopilot)> | |
| Backstop | | <ad account spending limit / Meta MCP budget ceiling / none> | |
| Test length | <start> to <end> | | |

Structure: <for example one Advantage+ sales campaign, one ad set, campaign budget, 3 ads>
Why this structure: <one line>
Targeting: <countries, language, exclusions>
Attribution model recorded: <for example Meta standard, 7-day click, 1-day view, 1-day engaged view>
`special_ad_categories`: <NONE / category, human review on <date>>
Products (all in stock on <date>): <titles and URLs>
Excluded: <sold-out products or variants>
Tool used: <Meta Ads MCP / TikTok MCP / brief for the merchant / Sidekick prompt>
Campaign IDs: <after creation, PAUSED, read back on <date>>

## Creative test

<test card from references/creative-testing.md>

## Rules agreed before launch

- Do not judge before: <date> (learning window)
- Kill: about 2x target CPA (<n>) spent with zero purchases; reconciled cost per purchase above break-even CPA after the window; any advertised item sold out; spend would pass a cap.
- Scale: reconciled cost per purchase under target CPA for the full window; at most +20% per day; each step a fresh yes with the money stated; never above caps.
- Changes the merchant made to these defaults: <none / list, with date>

All thresholds not taken from a platform page are judgment, not platform figures.

## Review dates

| Date | What to look at | Skill |
|---|---|---|
| Daily | Spend against caps, disapprovals, stock | paid-ads-builder |
| <end of learning window> | First decision: keep, fix, kill | paid-ads-builder |
| Weekly | Reconciled orders and profit | weekly-growth-review |

## How to stop

<per channel: the tool pause, or the exact admin path; note any charges that can arrive after a pause>
