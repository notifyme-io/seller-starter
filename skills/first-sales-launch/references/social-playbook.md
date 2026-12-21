# Social playbook

How `first-sales-launch` builds a 30-day organic social calendar from the store's own catalog and stock, and gets it into a publisher **as drafts**. The merchant presses publish. Facts carry a source and the date checked (2026-12). "Verify before relying on this" marks things not confirmed on the platform's own page.

Shared rules: [guardrails.md](guardrails.md). Creative rules and banned claims: [creative-briefs.md](creative-briefs.md).

## 1. Setup checklist (week 0, mostly the merchant)

- Claim the same handle on the platforms the buyer uses (Instagram, TikTok, Pinterest, YouTube, Facebook). Fewer, well-run channels beat many empty ones (judgment).
- Switch Instagram and TikTok to business or professional accounts. Instagram API publishing needs a professional account (https://developers.facebook.com/documentation/instagram-platform/content-publishing, checked 2026-12).
- Install the free Shopify sales channel apps that fit: Facebook & Instagram (https://apps.shopify.com/facebook), TikTok (https://apps.shopify.com/tiktok), Pinterest (https://apps.shopify.com/pinterest, turns products into Pins and keeps the catalog updated), Google & YouTube (https://apps.shopify.com/google). Checked 2026-12. The merchant connects each through OAuth.
- Link in bio to the store with UTM tags.
- Optional publisher: Buffer, Postiz or Zernio (section 4).

## 2. The 30-day calendar method

### Inputs

- Products, collections, prices, images, descriptions (read from the store, or `/products.json` on Surface D).
- Inventory per product and variant. **Out-of-stock items are excluded.**
- Reviews the customer allowed to be reused (never invented, never edited to change meaning).
- From the profile: hours per week, comfort on camera, audience, target buyer.

### Rules

1. Skip sold-out products. Re-check stock the day before each scheduled post; if an item sold out, swap the post.
2. Stock-based posts only when true right now: "back in stock" after a real restock, "preorder opens Friday" only if preorders are set up, "last few left" only if the live count supports it (G8, no false scarcity).
3. Every post maps to a real product fact or a real story from the merchant. No invented testimonials or results.
4. Every link gets a UTM: `?utm_source=<platform>&utm_medium=organic&utm_campaign=launch30`.
5. Respect the platform limits in section 3.
6. Scale the rhythm to the merchant's hours. If they have 2 hours a week, plan 2 to 3 posts a week, not daily video.

### Content mix (judgment, adapt per niche)

| Pillar | Examples from real data |
|---|---|
| Product in use | Short video or carousel showing the product doing the job its description claims |
| Why we made it / founder | The merchant's real story, behind the scenes, packing orders |
| Questions answered | A carousel answering real FAQs (sizes, materials, shipping time from the policy) |
| Proof | Real reviews with permission, creator posts re-shared with permission |
| Stock moments | Restock, new variant, preorder opening (only when true) |

### Rhythm suggested in our research (R2, judgment, not a platform rule)

- Week 0 to 1: 9 to 12 seed posts so profiles do not look empty; pin 3.
- Weeks 1 to 4: if the merchant has time and is comfortable on camera, 1 short video a day posted to TikTok, Instagram Reels and YouTube Shorts with captions adapted per platform; 3 to 5 Pins a week; reply to every comment within a day (human).
- End of each week: keep what drove sessions or orders (from UTMs), drop the rest.

### Calendar row format

`day | platform | format | product (handle, in stock: yes) | hook (with source fact) | caption draft | alt text | hashtags | link with UTM | asset needed (who makes it) | status (idea / draft queued / published by merchant)`

## 3. Platform API limits (what a publisher can and cannot do)

| Platform | Limits and rules that matter | Source (checked 2026-12) |
|---|---|---|
| Instagram | 100 API-published posts per account per rolling 24 hours (a carousel counts as one; the carousel section of the same page says 50, so the doc contradicts itself). JPEG images only. Media must sit on a public URL at publish time. **No product (shopping) tags through the API**, so tagging stays manual in the app. Professional account required. | https://developers.facebook.com/documentation/instagram-platform/content-publishing |
| TikTok | Unaudited apps post private (SELF_ONLY) only, to 5 users per 24 hours. About 15 posts per creator account per day, shared across all apps. The user must choose privacy by hand (no default), Comment/Duet/Stitch start unchecked, the commercial content disclosure must be offered, music consent shown, and a preview plus explicit consent before upload. "A utility tool to help upload contents to the account(s) you or your team manages" is not acceptable. "Upload as draft" mode lets the user finish in TikTok. | https://developers.tiktok.com/doc/content-sharing-guidelines and https://developers.tiktok.com/doc/content-posting-api-get-started |
| YouTube | `videos.insert` has its own bucket of 100 calls per day by default; other endpoints share 10,000 units a day. Whether uploads from unverified API projects are forced private changed recently and sources conflict: verify before relying on this (test with a real upload). | https://developers.google.com/youtube/v3/determine_quota_cost and https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits |
| Pinterest | New (Trial) apps create Pins only their creator can see; Standard access needs review. Details came from a search summary: verify before relying on this. Product Pins are already created free by the Pinterest channel app. | https://developers.pinterest.com/docs/getting-started/set-up-app/ and https://apps.shopify.com/pinterest |
| X | Pay per use: $0.015 per post, **$0.20 per post containing a URL**. A store posting 2 link posts a day pays about $12 a month. This is spend and needs the merchant's yes and cap. | https://docs.x.com/x-api/getting-started/pricing |
| Facebook Pages | Not re-verified in research. Connect through a publisher that already has approved Meta access. Verify before relying on this. | R2 notes |

## 4. Publisher adapter (drafts only)

Seller Starter does not run its own posting app (TikTok rejects own-account upload utilities, and Meta and Pinterest need app review). Use a publisher the merchant connects.

| Publisher | Connect | Cost for one store | Source (checked 2026-12) |
|---|---|---|---|
| Buffer MCP | `https://mcp.buffer.com/mcp`, OAuth | MCP reportedly free on every Buffer plan; plan limits apply (seen in Buffer's search snippet, site blocked direct fetch: verify before relying on this) | https://buffer.com/mcp |
| Postiz | Hosted MCP (Cloud) or self-hosted; open source AGPL-3.0. Self-hosting needs your own Meta, YouTube and TikTok app approvals, which "can take weeks" | Cloud plan, or free self-hosted | https://github.com/gitroomhq/postiz-app |
| Zernio (formerly Late) | API and MCP, also a Shopify app | First 2 social accounts free, then per-account pricing; X costs passed through | https://getlate.dev/pricing and https://apps.shopify.com/social-connector |

Protocol before the first write:

1. List the publisher's tools. Identify the one that creates a **draft or an unscheduled queue item**. Tool names change; do not guess.
2. If there is no draft-only tool, do not write to the publisher. Export the calendar as a file (CSV or markdown) for the merchant to import.
3. Show the dry run (how many drafts, which days, which accounts) and wait for a yes.
4. Create drafts only. **Never call publish, "share now", or schedule-to-go-live tools.** Never delete existing posts.
5. Buffer's connection reportedly covers the whole account and is not read-only (search summary, verify before relying on this): keep the client's approval prompts on.
6. Log each draft ID.

## 5. What the agent may automate vs what needs a human

| Safe for the agent (after a yes where it writes) | Needs a human |
|---|---|
| Read catalog, inventory and allowed reviews; draft captions, hooks, hashtags, alt text and briefs | Connecting each social account and each Shopify channel app (OAuth, identity or business verification) |
| Build the 30-day calendar and put posts into Buffer, Postiz or Zernio **as drafts** | Approving and publishing every post; on TikTok choosing privacy, interaction and disclosure settings (TikTok requires it) |
| Resize and format the merchant's own assets; create UTM links and per-creator codes | Filming real product video and showing a face |
| Check channel sync status and feed errors, list fixes | Sending creator DMs and emails, negotiating, judging fit |
| Shortlist creators from public info and draft personal messages | Shipping gifts, handling addresses, commission terms |
| Create a $0 gift draft order after a yes | Completing the draft order; replying to comments and complaints |
| Weekly reporting from analytics | Anything that spends money (X link posts, boosts, paid UGC) |

Source: R2 research, built on the platform pages above.

## 6. Never automate

- DMs, comments, replies, follows, likes. Draft them; the human sends. Platforms penalise automated messaging (R2), and fake engagement is banned (16 CFR 465.8, https://www.law.cornell.edu/cfr/text/16/465.8, checked 2026-12).
- Re-posting customer or creator content without their permission.
- Posting on behalf of accounts the merchant does not own.
