# Creative testing plan

**Checked 2026-12** (sources read 2026-12-21). Briefs, grounded hooks and banned claims are in `first-sales-launch` `references/creative-briefs.md`. This file is only about how to test.

## Principles

1. **One variable per test.** Hook, visual, offer, or format. Everything else stays the same. Meta's A/B test works this way: duplicate, change one variable, same budget for each side, nobody sees both versions. Meta says informal on/off testing gives unreliable results.
2. **Few ads.** 2 to 4 ads per ad set for a small budget (judgment, not a platform figure). Meta advises avoiding high ad volumes during learning.
3. **Rounds, not drips.** On Meta, adding a new ad is always a significant edit and restarts learning. Plan rounds in advance (for example, round 1 hooks, round 2 visuals of the winning hook) and add new ads only at a review date.
4. **Enough budget per side.** If the caps cannot afford about 2 to 3 times the target CPA per tested side (judgment, from `first-sales-launch`), the test will likely be inconclusive. Say so and test fewer things.
5. **Grounded creative only.** Every hook names the product fact it comes from. No invented reviews, results, urgency or "was" prices (G7).

## Where to run the test

| Platform | Tool | Notes |
|---|---|---|
| Meta | A/B test in Ads Manager or the Experiments tool | The Meta Ads MCP lists A/B and lift test tools (per `first-sales-launch` research, 2026-12-20); create them paused and with a yes like any campaign |
| Google Performance Max | Asset groups and asset reporting | No clean one-variable test was checked for this skill: verify before relying on this. Treat it as a learning signal, not a test |
| Google Search | Two ads in one ad group, one text change | Read results only on reconciled orders |
| TikTok | Several videos in one ad group | Split-test tooling was not checked: verify before relying on this |
| Shop Campaigns, Autopilot | Not a creative test surface | Shopify builds the placements |

## Test card (write into the ads plan)

```
Test:            <name>
Variable:        <hook / visual / offer / format>
Side A:          <ad, the product fact it uses>
Side B:          <ad, the product fact it uses>
Budget per side: <amount>   Total: <amount>   (inside caps, yes received <date>)
Decision metric: cost per purchase on reconciled Shopify orders
Read on:         <review date, after the learning window>
If no winner:    keep the cheaper side, plan the next round, do not extend past the cap
```

## Sources (checked 2026-12)

- Meta A/B testing: https://www.facebook.com/business/help/1738164643098669
- Meta learning phase: https://www.facebook.com/business/help/112167992830700
- Meta significant edits: https://www.facebook.com/business/help/316478108955072
