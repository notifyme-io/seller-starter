# Budgets and hard caps, per platform

**Checked 2026-12** (sources read 2026-12-21). The merchant's caps (daily and total, per channel) come first (G3). This file says how to make each platform respect them. A daily budget is usually a target, not a limit.

## The comparison

| Platform | Daily budget behaviour | True hard cap | Minimums | Spend after a pause |
|---|---|---|---|---|
| Meta | Target over the Sunday to Saturday week. Up to 75% over on one day (175% of daily), at most 7x daily per week. With ad set budget sharing: up to 210% on one day, 8.4x per week | Lifetime budget ("lifetime budgets are a hard cap"); campaign spending limit (all ad sets stop when reached); ad account spending limit (no ads beyond it) | Vary by country and objective; Ads Manager warns when too low. With a cost per result goal, daily budget at least 5x the goal | Pausing stops new charges; charges already accrued can still be billed |
| Google | Average daily budget: up to 2x on one day, at most 30.4x daily per month; you are never charged above these limits | Campaign total budget: "you will never be charged more than your total budget". New campaigns only, 3 to 90 days, type cannot change later. Performance Max, Search, Shopping, Demand Gen, YouTube | Performance Max minimum not checked: verify before relying on this | Not checked: verify before relying on this |
| TikTok | Campaign daily or lifetime budget must be above $50; ad group daily above $20 | Lifetime budget: not exceeded by the end of the campaign; delivery pauses at the allocated budget. Budget type cannot be switched once live | Ad group lifetime at least days x $20 | Not checked: verify before relying on this |
| Shop Campaigns | Daily budget rolls over within Sunday to Saturday, never above 7x daily per week | Weekly ceiling = daily x 7 | Minimum CAC set dynamically by Shopify | Charges for orders up to 7 days after a click, so charges can arrive after pausing; refunds and cancels do not reverse charges |
| Shopify Autopilot | Monthly budget is a target and can be exceeded because of delayed attribution (Support may credit the difference) | None inside Autopilot. Meta, Microsoft and Snapchat bill ad spend directly, so their own account limits still apply | Not stated | Pause all channels stops ads and cancels scheduled emails |

## How to honour the merchant's caps

1. **Total cap:** always set the platform's hard cap at or below it. Meta: lifetime budget or campaign spending limit, and an ad account spending limit as a backstop. Google: a campaign total budget on a new campaign. TikTok: a lifetime budget. Shop Campaigns: the merchant picks a daily budget whose x 7 weekly ceiling fits the cap, and remembers the 7-day tail. Autopilot: say plainly that there is no hard cap.
2. **Daily cap:** on Meta and Google a daily budget can be passed on one day. Either set the platform daily budget at or below the cap divided by the overspend factor (Meta 1.75, or 2.1 with ad set budget sharing; Google 2), or agree with the merchant that the total cap is the real limit and the daily figure is an average. Write the choice into the plan.
3. **Meta Ads MCP:** when the MCP is used, ask the merchant to set the budget ceiling in the Ads MCP server rules (Business Suite > Settings > Integrations > Ads MCP server, from `first-sales-launch` research checked 2026-12-20) at or below the total cap before the first create.
4. **Show the worst case on the yes card**: for example "daily budget 20, Meta may spend up to 35 on one day, never more than 140 in a week, and the lifetime budget of 150 is the hard stop" (example numbers only).

## Budget change limits

- Our default: at most +20% per day, each step a fresh yes, never above a cap (G3, a design choice, not a platform rule).
- Meta: budget changes may be significant edits depending on size ($100 to $101 is not, $100 to $1000 may be) and can restart learning.
- Meta: a lowered lifetime budget must be at least spend so far plus 10% of the last 2 days' spend.
- Google: budget changes do not trigger "Learning" status.
- TikTok's own advice: at most 40% per change during learning, 30% after, no more often than every 2 days. Our 20% default is stricter.

## Sources (checked 2026-12)

- Meta budgets: https://www.facebook.com/business/help/190490051321426
- Meta spending limits: https://www.facebook.com/business/help/998181913623584
- Meta minimum budgets: https://www.facebook.com/business/help/203183363050448
- Meta significant edits: https://www.facebook.com/business/help/316478108955072
- Meta business news on Ads AI connectors and MCP rules: https://www.facebook.com/business/news/meta-ads-ai-connectors
- Google spending limits: https://support.google.com/google-ads/answer/10486637
- Google campaign total budgets: https://support.google.com/google-ads/answer/10486938
- Google overdelivery: https://support.google.com/google-ads/answer/2375423
- Google learning status: https://support.google.com/google-ads/answer/6263057
- TikTok budgets: https://ads.tiktok.com/help/article/budget
- Shop Campaigns: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns and https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment
- Autopilot: https://help.shopify.com/en/manual/promoting-marketing/autopilot/setting-up-autopilot and https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations

Not confirmed: Meta's exact minimum daily budget in USD, Google Performance Max minimum, spend after a pause on Google and TikTok. Verify before relying on these.
