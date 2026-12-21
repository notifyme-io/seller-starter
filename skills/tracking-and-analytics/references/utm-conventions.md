# UTM conventions

UTM parameters are tags added to a link so Shopify and Google Analytics know where a visit came from. Example:

```
https://<your-domain>/products/<handle>?utm_source=instagram&utm_medium=social&utm_campaign=2027-01-launch
```

Sources checked 2026-12: Google, URL builders and UTM best practices https://support.google.com/analytics/answer/10917952 ; Google, default channel group https://support.google.com/analytics/answer/9756891 ; Shopify, marketing attribution https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/marketing-performance ; Shopify `CustomerVisit` https://shopify.dev/docs/api/admin-graphql/latest/objects/CustomerVisit

## The parameters

| Parameter | What it says | Required by this skill |
|---|---|---|
| `utm_source` | The platform or list (instagram, newsletter) | Yes |
| `utm_medium` | The kind of channel (social, paid_social, email) | Yes |
| `utm_campaign` | The campaign or push | Yes |
| `utm_content` | Which post, creative, button or creator | When there is more than one link per campaign |
| `utm_term` | The keyword (search ads) | Only for search ads |
| `utm_id`, `utm_source_platform` | Campaign ID and buying platform (GA4) | Optional |

Google's note: if you set one UTM parameter, set all the relevant ones, or reports show "(not set)". Shopify stores source, medium, campaign, content and term on each order's customer journey, and treats visits with `utm_campaign` as marketing.

## Rules from Google and Shopify (sourced)

1. **Lowercase only.** Values are case sensitive: `Meta` and `meta`, or `SpringSale` and `Spring_Sale`, become separate rows.
2. **One `utm_source` per platform** and **one `utm_medium` per channel type**, used the same way every time.
3. **Campaign names match the real campaign** so one push does not split into several rows.
4. **Use dynamic parameters** where an ad platform offers them, instead of typing values. Google's page gives `{{campaign.name}}` and `{{site_source_name}}` as examples; these are platform placeholders, so check the exact names in the ad platform's URL parameters field before relying on them.
5. **Use Google's Campaign URL Builder** (linked from Google's page above) if building links by hand feels error-prone.
6. **Avoid "shop" and "shopping" in campaign names** unless it really is a shopping campaign. GA4's default channel rules put any campaign name matching that pattern into the Organic Shopping or Paid Shopping channel, ahead of the social rules.
7. **Shopify reads `ref`, `source` and `r`** from a link as a referral code. Do not use those parameter names for anything else.

## Our default convention (judgment, not a platform rule)

The merchant can change any of this; what matters is writing it down and keeping it. Medium values are chosen so GA4's default channel groups sort them correctly (rules from the default channel group page above).

| Where the link goes | `utm_source` | `utm_medium` | GA4 channel it lands in |
|---|---|---|---|
| Instagram post, story or bio | `instagram` | `social` | Organic Social |
| Facebook post or page | `facebook` | `social` | Organic Social |
| TikTok post or bio | `tiktok` | `social` | Organic Social or Organic Video |
| Pinterest pin | `pinterest` | `social` | Organic Social |
| YouTube description | `youtube` | `video` | Organic Video or Organic Social |
| Reddit or other community post | `reddit` (or the community name) | `social` | Organic Social |
| Blog, forum or partner site mention | site name, e.g. `examplecafeblog` | `referral` | Referral |
| Affiliate or commission partner | partner name | `affiliate` | Affiliates |
| Creator post (gift or paid) | the platform, e.g. `instagram` | `creator` (campaign = creator handle, the `creator-collabs` format) | Organic Social when the source is a social platform |
| Meta ads | `facebook` or `instagram` (or Meta's dynamic source placeholder) | `paid_social` | Paid Social |
| TikTok ads | `tiktok` | `paid_social` | Paid Social |
| Pinterest ads | `pinterest` | `paid_social` | Paid Social |
| Google Ads | auto-tagging in Google Ads; if tagging by hand, `google` | `cpc` | Paid Search or Paid Shopping |
| Email campaign | `newsletter`; Shopify Messaging tags links `shopify_email` by default, so keep that rather than editing every email (`email-campaigns`) | `email` | Email |
| Automated email (welcome, post-purchase) | `flow` | `email` | Email |
| SMS | `sms` | `sms` | SMS |
| QR code on packaging or print | `packaging` or `flyer` | `qr` | Unassigned in GA4 (filter by source instead) |

- **Campaign:** `<yyyy-mm>-<short-topic>`, lowercase, hyphens, no spaces, for example `2027-01-launch` or `2027-02-restock-blue`. Add the offer if there is one: `2027-01-launch-welcome10`.
- **Creators** are the one exception to the campaign pattern: `creator-collabs` uses `utm_medium=creator` and `utm_campaign=<creator-handle>` (lowercase, no `@`), plus one discount code per creator. Keep that format so its tracking table and `customerJourneySummary` checks line up.
- **Content:** what was clicked, for example `story-1`, `bio-link` or `hero-button`.
- **Only tag links that come into the store from outside.** Links inside the store (menus, banners, buttons) stay untagged, so a visit keeps its real source.
- **Google Ads:** auto-tagging is Google's own way to pass click data; check that it is on in Google Ads before adding manual tags (verify before relying on this).

## Link table (copy into `seller-starter/tracking-plan.md`)

Every link the merchant posts gets one row. `weekly-growth-review` uses this table to match campaigns to Shopify orders.

| Date | Where it was posted | Full link | source | medium | campaign | content | Discount code | Owner |
|---|---|---|---|---|---|---|---|---|
| <yyyy-mm-dd> | <Instagram bio> | <https://your-domain/...?utm_...> | instagram | social | 2027-01-launch | bio-link | <none> | <merchant> |

## Checking that UTMs arrive

- In Shopify: after a tagged visit leads to an order, the order's customer journey shows the UTM values (Admin API `customerJourneySummary`, or the order page in admin). Attribution data can take up to 24 hours.
- In Shopify reports: Analytics > Reports > Performance by marketing campaign, or ask Sidekick: "Show sessions and net sales by UTM campaign for last month".
- In GA4: Acquisition > Traffic acquisition, by Session source / medium and Session campaign.
