# Reading results and kill rules

**Checked 2026-12** (sources read 2026-12-21). The kill and scale defaults live in `first-sales-launch` `references/paid-ads-playbook.md` section 3, and the weekly reconciliation with Shopify orders in `weekly-growth-review`. This file is the calm-reading layer between the dashboards and those rules.

## When to look

- **Daily (2 minutes, no edits):** spend against caps, disapproved ads, any advertised product now sold out. Those are the only reasons to act between review dates.
- **On review dates only:** performance. The first review is after the learning window (about 7 days, judgment), then weekly.

## Learning windows

| Platform | When it settles | What restarts it |
|---|---|---|
| Meta | About 50 results in the week after the last significant edit; "Learning limited" if fewer | Targeting, creative, optimization event change, a new ad, a pause of 7 days or more; large budget or bid changes may |
| Google | "Learning" never lasts more than 7 days | New bid strategy, campaign composition change, goal change. Budget, target, creative and targeting changes do not |
| TikTok | Volatility declines after about 25 results or 7 days | Pausing, edits, unreasonable budgets |

## Calm-reading table

| What the merchant sees | Likely meaning | Do |
|---|---|---|
| Day 1 to 3: spend, no sales | Normal early noise, especially with a new pixel | Nothing, unless spend hit about 2x target CPA with zero purchases (kill rule) |
| One very good or very bad day | Daily delivery varies; Meta can spend up to 175% of daily on one day | Look at the week, not the day |
| "Learning limited" on Meta | Too few results for Meta to exit learning | Not a kill reason by itself. Decide on reconciled orders against the kill rules |
| Platform shows more purchases than Shopify | Different attribution windows, view-through and modelled conversions | Use Shopify orders (UTM or source, Shop Campaigns tag) as the truth |
| Shopify shows more orders than the platform | Untagged links, organic overlap, or tracking gaps | Check UTMs and the Conversions API with `tracking-and-analytics` |
| CPA rising after a budget raise | The extra budget reaches less likely buyers, or learning restarted | Step back to the last good budget at the next review, after a yes |
| Clicks but no add-to-carts | Landing page or offer problem, not the ad | Hand to `sales-funnel-doctor` before spending more |
| Add-to-carts but no purchases | Checkout, shipping cost or trust problem | Hand to `sales-funnel-doctor` |
| Ad disapproved | Policy or claims problem | Fix the claim with the creative brief rules; never argue past a policy |

Never compare numbers across attribution models (Meta's standard model is 7-day click, 1-day view, 1-day engaged view). Never quote industry benchmarks as what "should" happen.

## Decision rules (agreed before launch, applied on review dates)

| Decision | When | Action |
|---|---|---|
| Keep | Inside the learning window, no kill rule fired | No edits |
| Kill | About 2x target CPA spent with zero purchases; or reconciled cost per purchase above break-even CPA after the window; or an advertised item is sold out; or spend would pass a cap | Propose a pause with the numbers. Pausing is reversible; after a yes, pause and read back |
| Fix | Clicks without carts, carts without purchases | Pause or hold budget, hand to the right skill, retest in a new round |
| Scale | Reconciled cost per purchase under target CPA for the full window | Propose at most +20% per day, each step a fresh yes with the money stated, never above caps. TikTok's own ceiling (40% in learning, 30% after, every 2 days at most) is looser, so ours applies |

All thresholds above that are not from a platform page are judgment, not platform figures. The merchant may change them; write any change into the ads plan and the log.

## Sources (checked 2026-12)

- Meta learning phase: https://www.facebook.com/business/help/112167992830700
- Meta significant edits: https://www.facebook.com/business/help/316478108955072
- Meta budgets: https://www.facebook.com/business/help/190490051321426
- Meta attribution: https://www.facebook.com/business/help/460276478298895
- Google learning status: https://support.google.com/google-ads/answer/6263057
- TikTok learning phase: https://ads.tiktok.com/help/article/learning-phase
- TikTok budgets: https://ads.tiktok.com/help/article/budget
- Shop Campaigns payment (order tag): https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment
