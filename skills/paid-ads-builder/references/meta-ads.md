# Meta ads (Facebook and Instagram)

**Checked 2026-12** (sources read 2026-12-21 unless noted). Before any Meta work, the readiness gate in `first-sales-launch` must confirm the Facebook & Instagram channel is installed and the Conversions API is actually sending server events (the 2026-11-11 trap: stores that saved "Standard" or "off" before that date must reinstall the channel).

## Advantage+ or manual

| | Advantage+ sales campaign (default) | Manual ("Advantage+ off") |
|---|---|---|
| What Meta needs for full AI optimization | Advantage+ audience, Advantage+ placements and campaign budget together | Any one of these turned off |
| Budget | Campaign budget (one or several ad sets), optional spending limits | Several ad sets without campaign budget is one way it turns off |
| Audience | Your audience is treated as suggestions; Meta's AI finds the buyers | "Further limit the reach" with the suggestion box unchecked |
| Placements | Advantage+ placements | Excluding placements or devices turns Advantage+ off |
| Still allowed without turning it off | Raise minimum age up to 25; exclude a custom audience. Account-level controls (age, countries you do not ship to) do not change the state | |
| Use when | First test for most stores: a product catalog, pixel plus Conversions API working | Retargeting (Meta does not recommend Advantage+ audience for it), a placement the merchant must exclude, a tested audience to compare |

Meta's best practices for Advantage+ sales campaigns: Conversions API and first-party data, varied creatives, audience segments for reporting. Meta recommends A/B testing Advantage+ audience against your own. Do not repeat Meta's percentage improvement claims to the merchant: they are Meta's marketing, not a forecast for this store.

**Autopilot conflict.** If Shopify Autopilot runs Meta for this store, it uses its own catalog and does not modify other Meta campaigns. Do not also run a manual Meta campaign on the same products: they would compete (judgment, from R1 research).

## Learning phase and significant edits

- Learning ends after about 50 results in the week after the last significant edit. "Learning limited" means too few results. Meta's advice: wait to edit, avoid high ad volumes, use realistic budgets.
- **Always significant** (restarts learning): any targeting change, any creative change, an optimization event change, adding a new ad, a pause of 7 days or more.
- **Maybe significant**, by size: budget or bid changes ($100 to $101 is not; $100 to $1000 may be).
- Practical rule for small stores: most first tests will not reach 50 purchases in a week, so "Learning limited" is expected. Judge on reconciled Shopify orders against the kill rules, not on the status alone (judgment).

## Testing

- Use Meta's A/B test (Ads Manager or the Experiments tool): duplicate, change one variable, same budget for both, nobody sees both versions. Meta says informal on/off testing gives unreliable results.
- See [creative-testing.md](creative-testing.md).

## Attribution

- Standard model: click-through 1 or 7 days, view-through 1 day, engage-through 1 day. Incremental and custom models also exist.
- Do not compare results across different attribution models. Record which model the campaign uses in the ads plan, and reconcile with Shopify orders in `weekly-growth-review`.

## Budgets

See [budgets-and-hard-caps.md](budgets-and-hard-caps.md). Short version: daily budgets are not a hard cap (up to 175% on one day); lifetime budgets, campaign spending limits and the ad account spending limit are. With a cost per result goal, Meta says the daily budget should be at least 5x the goal. The exact minimum daily budget in USD was not confirmed: Ads Manager shows an alert when the budget is too low, so read that alert.

## The official Meta Ads MCP (only if the merchant connected it)

- Open beta since 2026-04-29. Since 2026-07-16, anyone with full control of the business portfolio can set MCP server rules that govern what agents do, from budget changes to catalog updates. A merchant's own developer app is also supported. Source: https://www.facebook.com/business/news/meta-ads-ai-connectors.
- From the developer page as checked by `first-sales-launch` research on 2026-12-20 (https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors; it did not render for this skill's check on 2026-12-21): about 90 tools, new campaigns, ad sets and ads are created PAUSED, creatives are single-image link ads only, and budget ceilings are set in Business Suite > Settings > Integrations > Ads MCP server.
- Rules for this skill:
  1. List the tools first; use only what is there.
  2. Ask the merchant to set the MCP budget ceiling at or below the total cap before the first create.
  3. Send the paused status explicitly on every create, then read the object back and confirm status, budget, schedule and `special_ad_categories`.
  4. Pausing an existing campaign is allowed after a yes (and immediately under "stop everything"). Switching live is not.
  5. Video ads: the merchant uploads them in Ads Manager, from a brief.

## Pause path for the merchant

Ads Manager > Campaigns > switch the campaign toggle off. Pausing stops new charges; charges already accrued can still be billed.

## Sources (checked 2026-12)

- Advantage+ sales campaigns: https://www.facebook.com/business/help/1362234537597370
- Turning Advantage+ on and off: https://www.facebook.com/business/help/906206294602874
- Advantage+ campaign experience: https://www.facebook.com/business/help/1292656978738967
- Advantage+ audience: https://www.facebook.com/business/help/273363992030035
- Learning phase: https://www.facebook.com/business/help/112167992830700
- Significant edits: https://www.facebook.com/business/help/316478108955072
- A/B testing: https://www.facebook.com/business/help/1738164643098669
- Attribution: https://www.facebook.com/business/help/460276478298895
- Budgets and limits: see [budgets-and-hard-caps.md](budgets-and-hard-caps.md)
- Special ad categories: https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category/ (via [guardrails.md](guardrails.md) G7)
