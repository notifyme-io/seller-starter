# Email and SMS providers for a Shopify store

Checked 2026-12 (research track R6, 2026-12-20, plus Shopify Help pages re-opened 2026-12-20). Prices and limits change often: re-check the linked page before quoting any number to a merchant. Items marked **unverified** or **secondary** were not confirmed on a primary page; say "verify before relying on this" when you use them.

Disclosure rule: if any link you give earns a commission (the companion `shopify-campaign-skill` supports referral links for Omnisend, MailerLite and Brevo), say so next to the link. Recommend Shopify Messaging first whenever it does the job.

## Quick comparison

| Provider | Free tier (as found) | Agent can create whole flows by API? | MCP | Best for | Sources |
|---|---|---|---|---|---|
| Shopify Messaging | First 10,000 emails a month free, then about $1 per 1,000 (secondary); abandoned checkout emails said not to count (secondary). SMS has no free allowance, priced per country (unverified) | **No.** No public automation API. Build in the app or with Sidekick | No Messaging MCP. Shopify connectors can read customers and consent | New stores, $0 budget, native data, Autopilot suggestions | [Pricing help](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-email/pricing), [App listing](https://apps.shopify.com/shopify-email) |
| Shopify Flow | Free on any paid plan | **No** public API to create workflows. Import of exported `.flow` files; app triggers via `flowTriggerReceive` | No | Internal automation (tags, alerts), marketing emails via Messaging action | [Flow dev docs](https://shopify.dev/docs/apps/build/flow), [triggers](https://help.shopify.com/en/manual/shopify-flow/reference/triggers), [flowTriggerReceive](https://shopify.dev/docs/api/admin-graphql/latest/mutations/flowTriggerReceive) |
| Klaviyo | 250 active profiles, 500 emails a month, $5 of mobile messages, $10 of Composer usage. Over the limit: cannot send or set flows live. Email plan from $20 a month, Marketing plan from $25 a month at 500 profiles | **Yes.** `POST /api/flows` (revision 2026-10-15, scope `flows:write`), actions default to draft. Limits: 1/s burst, 15/min, **100/day** | Yes, official, 300+ tools (`create_flow`, `update_flow`, `create_flow_action` beta); read-only option | Growing stores that need segmentation; market leader | [Pricing](https://www.klaviyo.com/pricing), [Create Flow](https://developers.klaviyo.com/en/reference/create_flow), [MCP](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server), [MCP tools](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server_available_tools.md) |
| Omnisend | 500 emails and 500 web push a month, up to 250 contacts, pre-built workflows. Paid tiers seen at $11.20 and $41.30 a month (likely prepaid-discount prices, list size unknown: unverified). SMS on Pro only, US about $0.009 to $0.007 per SMS | **Yes.** Automations API (`POST /api/automations`, blocks by PUT, enable with `enrollExisting`); header `Omnisend-Version: 2026-03-15`, scope `automations.write`; created **disabled**; PATCH only while disabled | Yes. `https://mcp.omnisend.com/mcp` (v1, recommended) and `https://mcp.omnisend.com/v2/mcp` (7 compact tools incl. `post_automations`, `post_automations_id_enable`); OAuth; read-only presets | Merchants who want the agent to build the full flow set, SMS later | [Pricing](https://www.omnisend.com/pricing/), [API llms.txt](https://api-docs.omnisend.com/llms.txt), [abandoned checkout guide](https://api-docs.omnisend.com/docs/how-to-create-abandoned-checkout-automation.md), [MCP v2](https://api-docs.omnisend.com/reference/mcp-server-v2.md) |
| MailerLite | 250 subscribers, 2,500 emails a month, **3 automations**. Over 250 pauses sending. Comfort from $12 a month, Power from $25 a month | **Yes.** Automation API (list, create, update, copy, enable, disable; triggers, steps, emails); e-commerce cart API feeds abandoned cart | Yes, official; merchant can restrict tools; CLI available | Content-heavy, budget brands with few flows | [Pricing](https://www.mailerlite.com/pricing), [developer llms.txt](https://developers.mailerlite.com/llms.txt), [MCP](https://www.mailerlite.com/features/mcp) |
| Brevo | Not fetched (unverified) | **No** for automations (the MCP has contacts, campaigns, templates, SMS and WhatsApp campaigns, segments, senders, domains, webhooks; no automation module, our inference) | Yes, `https://mcp.brevo.com/v1/brevo/mcp`, OAuth 2.1 or MCP key | Stores that also need transactional email or WhatsApp campaigns | [Brevo MCP](https://developers.brevo.com/docs/mcp-protocol) |
| Mailchimp | Not fetched (unverified) | **No.** Customer Journeys API only triggers a step of a journey built in the app | Official MCP not checked (unverified) | Merchants already on Mailchimp | [Journeys API](https://mailchimp.com/developer/marketing/api/customer-journeys-journeys-steps-actions/) |
| Postscript (SMS) | Not shown (unverified) | **No.** MCP 1.0 is read-only analytics; never creates, edits or sends | Yes, read-only | Larger US SMS programs; not for $0 stores | [Launch page](https://postscript.io/launch), [dev docs](https://developers.postscript.io/docs/getting-started) |
| Attentive | Unverified | Unverified (said to read and write campaigns, read-only by default; secondary) | Unverified | Enterprise | Docs unreachable in research (secondary) |
| Yotpo SMS | n/a | n/a | n/a | **Do not recommend.** Said to be sunset in 2026 (secondary); app listing returned 404 | `apps.shopify.com/yotpo-sms` 404 (secondary) |
| WhatsApp (Meta Cloud API) | Per-message pricing by category and country (unverified) | Templates need Meta approval | n/a | Defer until there is a customer base. Shopify Messaging already sends automated WhatsApp abandonment messages (Fall '26 edition) | [Meta pricing](https://developers.facebook.com/docs/whatsapp/pricing) (not fetched), [Shopify Editions Fall '26](https://www.shopify.com/editions/fall2026) |

## Shopify-native facts used by the skill

- Shopify Messaging (formerly Shopify Email) sends email, SMS and WhatsApp campaigns, creates email and SMS marketing automations, shows Campaign Autopilot's suggested automations next to the merchant's own, and is available on Basic, Grow, Advanced and Plus, priced by messages sent ([Shopify Help](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-email/pricing), checked 2026-12).
- Flow templates "Recover abandoned checkout" (one email 10 hours after, marketing subscribers by default), "Recover abandoned cart" and "Convert abandoned product browse" (both skip customers who got an abandonment email in the last 14 days) ([checkout trigger](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-abandons-checkout), [left store trigger](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/customer-left-online-store), checked 2026-12).
- Sidekick builds Flow workflows from a description and is included in every plan ([Sidekick](https://www.shopify.com/sidekick), checked 2026-12 via research R8).
- Campaign Autopilot suggests and runs Messaging email automations with merchant approval ([Autopilot](https://help.shopify.com/en/manual/promoting-marketing/autopilot), checked 2026-12 via R8).
- Consent is stored on the Shopify customer and can be written with `customerEmailMarketingConsentUpdate` and `customerSmsMarketingConsentUpdate` ([Admin GraphQL](https://shopify.dev/docs/api/admin-graphql), docs page not fetched in research: verify before relying on this). Seller Starter only writes consent when the merchant has proof of the opt-in, and asks first.

## When to suggest moving off Shopify Messaging

Only when the merchant needs something Messaging does not cover for them: advanced segmentation, many SMS flows, features their plan lacks, or they want an agent to build every flow by API. Before suggesting a move:
1. Compare the merchant's real list size and monthly sends to the free tier limits above (third-party free tiers stop at about 250 contacts).
2. Name the cost at their size from the provider's pricing page, with the date you checked.
3. Say whether the recommended flow set fits the free plan (MailerLite free allows only 3 automations; the 7-flow set does not fit).
4. Disclose any commission.

## Note on the companion skill

The Partnerz `shopify-campaign-skill` (`config/providers.json`) lists only Omnisend, MailerLite and Brevo and says their APIs are not workflow builders. That was true when written but is out of date for Omnisend and MailerLite (both create full automations now, sources above). It has no Shopify Messaging, Klaviyo, SMS or Flow entries. Use this file for provider facts.

## Sources (all checked 2026-12)

Primary: Shopify Messaging help (pricing URL above), Shopify Messaging app listing, Shopify Flow trigger reference, Flow developer docs, `flowTriggerReceive`, Klaviyo Create Flow, Klaviyo MCP overview and tools, Klaviyo pricing, Omnisend API llms.txt, abandoned checkout guide, MCP v2, pricing, MailerLite developer llms.txt, MCP page, pricing, Brevo MCP, Mailchimp Journeys API, Postscript launch page and dev docs.

Secondary or failed (treat as unverified): Messaging free allowance and SMS rates (Google summaries of Shopify pages), Attentive MCP, Yotpo SMS sunset, Meta WhatsApp pricing, Shopify consent mutation docs.
