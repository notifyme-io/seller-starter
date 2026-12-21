# Publishers and the scheduling protocol

How `social-content-engine` gets an approved calendar onto a schedule. Seller Starter does not run its own posting app: TikTok rejects own-account upload utilities, and Meta and Pinterest need app review ([platform-playbook.md](platform-playbook.md)). The merchant either schedules in each platform's own app, or connects a publisher.

None of these tools is endorsed by Shopify, and Seller Starter has no deal with any of them. Prices and plans change: check the publisher's own page before the merchant signs up.

Shared rules: [guardrails.md](guardrails.md).

## Option 1: the platform's own scheduler (default, free)

The plan file is the hand-off. The merchant copies each approved row into:

- **Pinterest:** the Pin builder's publish-later option. Business account, up to 30 days ahead, up to 10 scheduled Pins at once ([Pinterest help](https://help.pinterest.com/en/business/article/schedule-pins), checked 2026-12).
- **Facebook and Instagram:** Meta Business Suite planner, or Instagram's own scheduling (verify before relying on this; Meta help pages could not be read on 2026-12-21).
- **TikTok:** TikTok's own app or web uploader, where the merchant picks privacy, interaction and disclosure settings (verify TikTok's scheduling options before relying on this).
- **YouTube:** YouTube Studio scheduling (verify before relying on this).

The agent's job here: a clean calendar row per post, the day-before stock check, and the log entry when the merchant says it is scheduled.

## Option 2: Postiz (verified 2026-12-21)

Open source (AGPL-3.0). Postiz Cloud is a paid subscription with a 7-day free trial. Self-hosting is free, but the merchant needs their own Meta, YouTube and TikTok app approvals, which "can take weeks". Uses each platform's official login (OAuth). Source: https://github.com/gitroomhq/postiz-app (checked 2026-12).

**Connect** (https://docs.postiz.com/mcp/introduction.md, checked 2026-12):

- `https://mcp.postiz.com/mcp` with a Bearer API key, or
- `https://mcp.postiz.com/mcp-oauth-dynamic` with OAuth (scopes `mcp:read`, `mcp:write`). Prefer OAuth so the merchant never pastes a key in chat. OAuth tokens do not expire; the merchant revokes access under Settings > Apps > Approved Apps.
- The MCP cannot read or reply to comments. Community replies stay with the merchant (SKILL Step 8).

**Tools** (https://docs.postiz.com/mcp/tools.md, checked 2026-12):

| Tool | Use in this skill |
|---|---|
| `integrationList` | List connected accounts. Confirm each account with the merchant by name. |
| `integrationSchema` | Call before any write: returns the platform's rules, `maxLength` and required settings. |
| `integrationSchedulePostTool` | Creates a post. `type` is `draft`, `schedule` or `now`. `date` is UTC in ISO format. Content is HTML (`<p>` paragraphs). **Use `draft` first, `schedule` only after the yes, never `now`.** |
| `postsListTool` | Read back posts and their state: QUEUE, DRAFT, PUBLISHED, ERROR. |
| `postSettingsTool`, `postAttachmentsTool` | Read settings and media for a post. |
| `uploadFromUrlTool` | Upload media from a public URL only. |
| `deletePostTool` | Only with a yes and a list. A post that already published stays live on the platform. |
| `generateImageTool`, video tools, `clippingTool` | Not used by default. Only on real product photos the merchant agreed to, never to invent features or fake customers. `clippingTool` creates drafts only. |
| Analytics tools | Optional input for the weekly look (SKILL Step 9). |

**Behaviour to know** (https://docs.postiz.com/general/composer/scheduling.md, checked 2026-12):

- A draft "never publishes".
- "Post Now" publishes immediately. Never use it.
- Times in the Postiz app use the browser's timezone; the MCP `date` is UTC. Convert and show the merchant's local time on the dry-run card.
- Editing a recurring post changes all future occurrences. Do not create recurring posts.
- Failed posts are not retried. Check `postsListTool` for ERROR after each scheduled time.
- The public API has a "Change Post Status" endpoint that moves a post between draft and schedule; use the matching MCP or app action to move a post back to draft for "stop everything".

## Option 3: Buffer (not verified)

Buffer advertises an MCP server at `https://mcp.buffer.com/mcp` with OAuth (https://buffer.com/mcp). buffer.com, developers.buffer.com and support.buffer.com blocked automated reading on 2026-12-21, so its tool names, whether it has a draft-only tool, and its pricing are not confirmed: verify before relying on this. A search summary said the connection covers the whole Buffer account and is not read-only (verify before relying on this): keep the AI app's own approval prompts on.

## Option 4: Zernio (formerly Late)

API and MCP, plus a Shopify app (https://apps.shopify.com/social-connector). First 2 social accounts free, then per-account pricing; X costs are passed through (https://getlate.dev/pricing, checked 2026-12). Tool names were not checked: list them before use.

## Option 5: Meta tools

If an official Meta MCP or other Meta tool is connected, list its tools and use it only for Facebook and Instagram posts, under the same protocol. If no draft-or-schedule tool can be identified, the merchant uses Meta Business Suite directly (Option 1).

## The protocol (every publisher)

1. **List tools and accounts.** Identify the draft tool and the schedule tool by reading their descriptions. Do not guess names. If you cannot find a tool that only drafts, write nothing: export the calendar as a file.
2. **Read the platform rules** (`integrationSchema` on Postiz) and fix captions that are too long or settings that are missing.
3. **Stock and offer check** for every post in the batch, today.
4. **Dry-run card** listing every post: local date and time with timezone, UTC time, platform, account, format, product (in stock), exact caption, media, link with UTM. State "Nothing is posted now."
5. **Wait for a yes** that covers these exact posts ("yes, schedule these 6"). "Looks good" to a general plan is not a yes. A changed post needs a new yes.
6. **Create as draft, then schedule** only the approved posts. TikTok stays a draft or a file for the merchant to finish.
7. **Read back** with the list tool. Compare each post with the card. If anything differs, move it back to draft and tell the merchant.
8. **If a write fails or the result is unclear, do not send it again.** Read the post list, tell the merchant what happened, log it (G2).
9. **Log** each post: ID, account, scheduled time, the merchant's exact approval words, and how to undo (move back to draft or unschedule).

Log entry example (G4 format):

```
## 2027-01-04 10:20 | social-content-engine | surface B
Proposed: schedule 6 posts (Instagram 4, Pinterest 2), 2027-01-05 to 2027-01-10, captions as in social-plan.md week 1
Approved by merchant: "yes, schedule these 6"
Executed: Postiz integrationSchedulePostTool type=draft then schedule (post IDs from the tool result)
Before: drafts | After: QUEUE, times read back and matched
Result: success
Undo: move each post back to draft in Postiz (or unschedule in the app)
```

## Never

- Call a "now", "post now", "share now" or publish-immediately option.
- Create recurring posts.
- Delete or edit published posts without a yes.
- Reply to comments or send DMs through a publisher.
- Ask the merchant to paste an API key in chat. If they do, do not use it and tell them to rotate it (G5).
