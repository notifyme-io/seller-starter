# Google ads (Performance Max and Search)

**Checked 2026-12** (sources read 2026-12-21). Before any Google work, the readiness gate in `first-sales-launch` must confirm the Google & YouTube channel is installed, Merchant Center is linked and products are approved. Feed problems go to `google-shopping-feed`.

## Which campaign

| | Performance Max (default for a catalog) | Search |
|---|---|---|
| Where it is built | Merchant Center, from the Shopify Google & YouTube channel (Smart Shopping has been replaced by it) | Google Ads itself. The channel connects Google Ads for conversion measurement but does not create Search campaigns |
| Use when | Products are approved in Merchant Center and the merchant wants Shopping, YouTube and other Google surfaces from one campaign | People already search for the brand name or a specific product type |
| Controls to set | Negative keywords, brand exclusions, search themes, final URL expansion (review auto-generated assets before launch) | Keywords, match types, negative keywords, ad text |
| Overlap | Exact-match Search keywords take priority over Performance Max for the same query | |
| Budget help | The budget panel shows Low, Medium and High recommendations. These are Google's suggestions, not the merchant's cap | |

Connecting: the Google account used must be an admin of an existing Google Ads account. The channel connects Google Ads "to get conversion measurements for your ads", with or without Merchant Center.

## Budgets

See [budgets-and-hard-caps.md](budgets-and-hard-caps.md). Short version: the average daily budget can spend up to 2x on one day and at most 30.4x daily in a month. For a hard stop, create the campaign with a campaign total budget (new campaigns only, 3 to 90 days, the type cannot change later). Pay-for-conversions or Performance Max lead goals have only the monthly limit. Performance Max minimum budget was not checked: verify before relying on this.

## Learning

"Learning" status never lasts more than 7 days. It is triggered by a new bid strategy, a change in campaign composition or a goal change. Budget, target, creative or targeting changes never trigger it. So on Google, budget steps do not restart learning, but they still need a yes and must stay inside the caps.

## Search basics (when Search is chosen)

- A short list of high-intent keywords: brand name, the specific product type, plus buying words (judgment).
- Negative keywords from day 1: terms like jobs, free, DIY, wholesale, used, when they do not apply to the store (judgment).
- One ad group per product theme, landing on the matching product or collection page with UTM parameters.

## The official Google Ads MCP (only if the merchant connected it)

Source: https://github.com/googleads/google-ads-mcp (checked 2026-12).

- **Reads:** GAQL search, list accessible customers, resource metadata. Use it for reporting, search terms and disapprovals.
- **Writes:** assets, video upload, labels, negative keywords and shared negative keyword sets. Every write is proposed first (validate only), then confirmed with a checksum. Show the proposal to the merchant and get a yes before confirming.
- **Cannot:** create campaigns, set budgets or bids, or pause and enable campaigns. Those are always the merchant's job in Google Ads or the channel.
- Runs self-hosted (stdio with Application Default Credentials, or an HTTP OAuth proxy) and sends a telemetry header. The merchant sets it up; never ask for credentials in chat.
- List the server's tools first; tool names may differ by version.

## Pause path for the merchant

Google Ads: set the campaign status to Paused. Performance Max made in the channel can also be managed from the Google & YouTube channel in Shopify admin.

## Sources (checked 2026-12)

- About Performance Max: https://support.google.com/google-ads/answer/10724817
- Shopify Google & YouTube channel, Performance Max: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/google-performance-max
- Shopify Google & YouTube channel, connecting accounts: https://help.shopify.com/en/manual/online-sales-channels/marketplaces/google/getting-setup/connect
- Spending limits: https://support.google.com/google-ads/answer/10486637
- Campaign total budgets: https://support.google.com/google-ads/answer/10486938
- Overdelivery: https://support.google.com/google-ads/answer/2375423
- Learning status: https://support.google.com/google-ads/answer/6263057
- Google Ads MCP: https://github.com/googleads/google-ads-mcp
