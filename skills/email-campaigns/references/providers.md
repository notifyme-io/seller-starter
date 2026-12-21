# Campaign providers: what an agent can and cannot do

Campaign-specific facts only. For choosing a provider for flows too, and for free-tier and plan prices, see the `lifecycle-flows` skill's provider notes. All facts checked 2026-12 from the sources linked; menu and button names were taken from documentation, not a live account.

| Provider | Create a draft | Count recipients | Test send | Schedule or send | Cancel | Report |
|---|---|---|---|---|---|---|
| Shopify Messaging | UI or Sidekick only (no public campaign API found) | Segment editor; Admin API `customerSegmentMembers` `totalCount` | **Send test**, up to 5 addresses | UI: **Schedule send** (Suggested time, Send now, custom) | **Remove send date**; **Cancel delivery** while sending | Marketing analytics in admin |
| Klaviyo | MCP `create_campaign`, `create_campaign_message`; REST `POST /api/campaigns` | MCP `get_campaign_recipient_estimation` | MCP `create_template_preview_send_job` | MCP `schedule_campaign_message`, `send_campaign` | MCP `cancel_campaign_send` | MCP `get_campaign_report` |
| Omnisend | `POST /api/campaigns` (creates a draft) | Segment statistics (contact count) | `POST /campaigns/{id}/test-email`, up to 5 | `POST /campaigns/{id}/send` (immediate or scheduled per `sendingSettings`) | `POST /campaigns/{id}/cancel` | In app (API report not checked) |
| MailerLite | Campaigns API, official MCP | Not checked | Not checked | Schedule or send (API) | Cancel (API) | Campaign reports (API) |
| Mailchimp | Campaigns API | Not checked | Send test email | Schedule, Unschedule, Send, Resend | Unschedule | Not checked |
| Brevo | Official MCP `email_campaign_management` module | Not checked | Not checked | Not checked (module scope only) | Not checked | MCP `campaign_analytics` module |

## Shopify Messaging

- Installed by default; open **Apps** > **Shopify Messaging**; the sender email is set there ([setup](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/setup), checked 2026-12).
- Create: **Create message**, template or **Code your own** (HTML import). **To** takes "All subscribers", a segment, or **Create segment**. The subject also names the campaign; preview text is optional. Personalization: 2 values in subject and preview, 10 in the body, with defaults. **Edit UTM parameters** is available. No attachments; emails are not translated. A segment with 0 subscribers reverts the campaign to draft ([create campaigns](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/create-campaigns), checked 2026-12).
- Schedule: **Review**, then **Schedule send**: Suggested time, Send now, or a custom date and time; an estimated cost is shown. Cancel a scheduled send with **Edit send date** > **Remove send date**; stop one in progress with **Cancel delivery**. Delivered emails cannot be recalled.
- Pricing: 10,000 free emails a month on Basic, Grow, Advanced and Plus, counted per recipient; then $1 per 1,000 up to 300,000, $0.65 per 1,000 after 300,000, $0.55 per 1,000 after 750,000. Automations count toward the free allowance; abandoned checkout emails are always free. Unused emails do not carry over. A monthly spending threshold sends alerts and does not cap spend ([pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing), checked 2026-12).
- Requirements: active paid plan, Online Store channel, payment provider. Free trial or Pause and Build: create campaigns and send tests to yourself, but not to subscribers ([requirements](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/requirements), checked 2026-12).
- Smart delivery (default on): filters to engaged subscribers only when the send list is over 1,000. Bot filtering and list health always on ([delivery](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/delivery), checked 2026-12).
- Recommended series: occasion-based (for example BFCM), limited time, one active at a time, always to all subscribers ([recommended series](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/recommended-series), checked 2026-12).
- Sidekick writes subject and body text in the editor; the merchant is responsible for accuracy ([generate text](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/generate-text), checked 2026-12).
- Note: older Shopify Email help URLs (`.../create-marketing/shopify-email/...`) now redirect to the [Shopify Messaging help landing page](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging) (seen 2026-12-21).

## Klaviyo

- Official MCP tools for campaigns: `create_campaign`, `create_campaign_message`, `assign_template_to_campaign_variation`, `create_campaign_variation` (A/B test), `get_campaign_recipient_estimation`, `refresh_campaign_recipient_estimation`, `create_template_preview_send_job`, `send_campaign`, `schedule_campaign_message` (requires confirmation), `cancel_campaign_send`, `get_campaign_report`, `get_segments`, `create_or_update_segment`. The MCP can run with a read-only option ([MCP tools](https://developers.klaviyo.com/en/docs/klaviyo_mcp_server_available_tools.md), page updated 2026-12-19, checked 2026-12).
- REST: `POST /api/campaigns`, revision `2026-10-15`, scope `campaigns:write`; rate limits 10 per second burst, 150 per minute steady; the audience holds up to 10 included and excluded lists or segments; messages are created with the campaign ([Create Campaign](https://developers.klaviyo.com/en/reference/create_campaign), checked 2026-12). Read the current reference before writing a payload.
- Agent route: create, read the recipient estimate, preview-send to the merchant, stop. Schedule or send only after the Step 8 yes.

## Omnisend

- `POST /api/campaigns` creates a **draft**; scope `campaigns.write`; API version header `Omnisend-Version: 2026-03-15` ([how to send an email campaign](https://api-docs.omnisend.com/docs/how-to-send-email-campaign.md), checked 2026-12).
- Audience: `includedSegmentIDs` and `excludedSegmentIDs`. **If omitted, the campaign targets all subscribers.** Always set it.
- `sendingSettings`: immediate (default) or scheduled; optional time zone optimization (`isTZOptimizationEnabled`).
- Test: `POST /campaigns/{id}/test-email`, up to 5 recipients. Send: `POST /campaigns/{id}/send` (returns 204). Cancel: `POST /campaigns/{id}/cancel` when scheduled or started; a scheduled campaign can be restored to draft. Error 402 means the plan's allowance is exceeded.
- The first campaign, or the first after 90+ days, goes to about 1,000 contacts first and is reviewed for up to 60 minutes.
- Templates must include `[[unsubscribe_link]]`. Free email domains (gmail.com, yahoo.com) cannot be the sender. The guide covers email; SMS campaigns have a separate guide.

## MailerLite, Mailchimp, Brevo

- MailerLite: Campaigns API to create, schedule, send, cancel and report; official MCP ([developer docs](https://developers.mailerlite.com/llms.txt), checked 2026-12).
- Mailchimp: Campaigns API actions include Send test email, Schedule, Unschedule, Send and Resend ([Campaigns API](https://mailchimp.com/developer/marketing/api/campaigns/), checked 2026-12).
- Brevo: official MCP with `email_campaign_management`, `campaign_analytics`, `sms_campaigns` and `whatsapp_campaigns` modules ([Brevo MCP](https://developers.brevo.com/docs/mcp-protocol), checked 2026-12). Keep SMS and WhatsApp modules unused unless the SMS checklist passes.
- Free plans on third-party tools are small (about 250 contacts on Klaviyo, Omnisend and MailerLite, per the `lifecycle-flows` provider notes, checked 2026-12). Mailchimp and Brevo free limits were not checked for this file.

## Access

Never ask for API keys or tokens in chat (G5). Use the provider's official MCP sign-in, or a key the merchant sets in their own environment.
