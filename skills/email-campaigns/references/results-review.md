# Results review

What to look at after a campaign, when, and what to decide. No outside benchmarks: compare only with this store's own earlier campaigns. Checked 2026-12.

## Where the numbers are

Shopify Messaging campaign reports show: recipients, emails sent, open rate, click rate, sessions, delivery rate, bounce rate, unsubscribe rate, spam complaint rate, orders, sales and average order value (sales use last non-direct click attribution), a funnel and link activity ([Shopify Email analytics](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/shopify-email-analytics), checked 2026-12). Default UTM tags are `utm_source=shopify_email` and `utm_medium=email`, so visits also show in the store's marketing and sessions reports.

Other providers: Klaviyo `get_campaign_report` (MCP), Omnisend, MailerLite, Mailchimp and Brevo campaign reports.

## Caveats to state every time

- **Opens are estimates.** Bots and mail-app previews open emails automatically, so open rates are inflated and noisy. Shopify Messaging also has an open tracking setting (Optimize by default, Ask for consent, Do not track, Track all), which changes what is counted. Judge on clicks, sessions and orders first.
- **Small lists swing.** With a few hundred recipients, a handful of people changes a rate a lot. Say so; do not draw firm conclusions from one send.
- **Attribution is partial.** Some buyers read the email and come back later another way.
- **No outside "good rate".** Shopify's own page mentions a typical open rate; do not quote it or any other benchmark to the merchant. Use the store's own history.

## When to look

| When | What | Why |
|---|---|---|
| About 48 hours after | Delivery rate, bounces, unsubscribes, spam complaints | Catch list or sender problems before the next send |
| About 7 days after | Clicks, sessions, orders, sales, link activity | Most response has come in |
| Next calendar planning | Compare with the last 3 to 5 campaigns of the same type | Spot trends, not single results |

## Decisions

| What you see (compared with the store's own past sends) | What to do next |
|---|---|
| Spam complaints rising or near 0.1% | Send only to the engaged segment next time, check consent sources, slow cadence. Above 0.3% is the line Gmail and Yahoo enforce |
| Bounces up | Check for imported or old addresses; clean the list; do not mail the bounced ones again |
| Unsubscribes up | Fewer or more targeted sends; check the content matched what people signed up for |
| Clicks fine, few orders | Check the landing page, price and stock; hand to `sales-funnel-doctor` |
| One link got most clicks | Lead with that kind of content or product next time |
| Steady or improving across sends | Keep the rhythm; consider a second segment (buyers vs non-buyers) |

## Write it down

Add to `seller-starter/campaign-plan.md` under the campaign row: date reviewed, recipients, clicks, orders, sales, unsubscribes, spam complaints, one decision. Counts only, no personal data. Hand the numbers to `weekly-growth-review`.

Never promise a result for a future campaign.
