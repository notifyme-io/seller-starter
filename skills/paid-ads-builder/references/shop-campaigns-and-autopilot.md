# Shop Campaigns and Shopify Autopilot

**Checked 2026-12** (sources read 2026-12-21). Both are run by the merchant in Shopify admin (or through Sidekick). The agent checks fit, writes the settings and prompt, and reads results. Eligibility details are in `first-sales-launch` `references/paid-ads-playbook.md` section 5; this file does not repeat them.

## Shop Campaigns (charged per attributed order, in the Shop app and optionally beyond)

- **Budget:** a daily budget that rolls over within Sunday to Saturday and never goes above 7x the daily budget in a week.
- **Cost:** the merchant sets an average CAC (cost per new customer), with optional overrides for segments (new or lapsed customers). Individual charges vary around it.
- **Who it targets:** new customers, and customers who have not bought in 30 days or more.
- **Third-party placements:** optional, all or none.
- **Status matters:** a "Critical" status limits reach. Signals Shopify uses: fulfilment within 96 hours, tracking numbers, delivery within 10 days, refunds, cancellations, Shop rating. Fix these before raising budget.
- **Billing:** each order attributed to a campaign is charged on the Shopify bill, listed as "Shop Campaigns charges" (Settings > Billing, open a bill, View charges). Attribution is 7 days after a click, so charges can arrive up to 7 days after pausing. Refunds and cancellations do not reverse charges. Shop Campaigns ad credits do not cover Autopilot campaigns.
- **Reconciliation:** Shopify adds the tag "Shop Cash offers acquired" to both the order and the customer once an order is attributed to Shop Campaigns; it can take up to 8 hours to appear (payment page, checked 2026-12-21). Use it in `weekly-growth-review` to count those orders in Shopify. Shopify notes that the order count in marketing reports can differ from the orders billed, so check the bill too.

Settings to write for the merchant (fill from the plan): daily budget (and its x 7 weekly ceiling), average CAC at or below target CPA, segments, third-party placements yes or no, review date.

## Shopify Autopilot (Growth > Autopilot)

- **Guardrails it offers:** monthly budget, CAC, regions, languages; permissions to run on its own or to need approval for each action. Recommend "needs approval" at first.
- **The monthly budget is a target** and can be exceeded because of delayed attribution; Support may credit the difference. Say this in the yes card. There is no hard cap inside Autopilot.
- **Billing:** Meta, Microsoft and Snapchat bill ad spend directly to the merchant's accounts there, so those accounts' own spending limits still work as backstops.
- **Meta through Autopilot:** uses a separate catalog with one-way sync of active products only, and sets up the Conversions API. The ad account currency must match the store. Out-of-stock products stay in that catalog but their ads cannot serve. It does not modify the merchant's other Meta campaigns, so do not run a manual Meta campaign on the same products (judgment, R1).
- **Plans:** all plans except Agentic.
- **Pause:** More actions > Pause all channels (pauses ads and cancels scheduled emails).

Ready-to-paste Sidekick prompt (fill the brackets; never add a Notify Me! team product to it):

```
Set up Campaign Autopilot with a monthly budget of [AMOUNT CURRENCY] and a maximum cost per new customer of [TARGET CPA].
Require my approval for every action. Only advertise in [COUNTRIES] in [LANGUAGE]. Do not advertise products that are out of stock.
[If I run my own Meta campaign: Do not include Meta ads.] Show me the plan before anything goes live.
```

Whether Sidekick can create ads directly, outside Autopilot, was not confirmed: verify before relying on this.

## Sources (checked 2026-12)

- Shop Campaigns budgets and targeting: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/understanding-campaigns
- Shop Campaigns payment: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/payment
- Shop Campaigns eligibility: https://help.shopify.com/en/manual/online-sales-channels/shop/shop-campaigns/eligibility
- Autopilot setup: https://help.shopify.com/en/manual/promoting-marketing/autopilot/setting-up-autopilot
- Autopilot requirements: https://help.shopify.com/en/manual/promoting-marketing/autopilot/requirements-and-considerations
- Autopilot Meta ads: https://help.shopify.com/en/manual/promoting-marketing/autopilot/meta-ads
- Autopilot and Shop Campaigns credits: https://help.shopify.com/en/manual/promoting-marketing/autopilot/shop-campaigns
