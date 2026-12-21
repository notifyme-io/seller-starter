---
name: social-content-engine
description: Run organic social for a new Shopify store, honestly and with the merchant's approval. Use when a merchant says "what should I post", "which social platform should I use", "make me a content calendar", "plan a month of posts", "turn my product photos into posts", "write captions", "schedule my posts", "connect Instagram, TikTok or Pinterest to my store" or "help me reply to comments". Picks 1 or 2 platforms that fit the product and the merchant's hours, sets content pillars, turns one product shoot into many posts, writes hooks and captions grounded in real product facts (no invented reviews, results, scarcity or "was" prices), and builds a 4-week calendar from in-stock products. Checks the Shopify sales channel apps (Facebook & Instagram, TikTok, Pinterest). Drafts by default; schedules through the platform's own scheduler or a connected publisher (Buffer, Postiz, Zernio, Meta Business Suite) only after a yes per post or per listed batch. Never posts now or sends replies or DMs; drafts them for the human.
license: MIT
---

# Social Content Engine

Turns "what do I post?" into a small, repeatable social routine the merchant can keep up. The order is fixed: **pick 1 or 2 platforms, set pillars, plan one shoot, write honest posts, build a 4-week calendar, then schedule only what the merchant approved.** Shopify's free sales channel apps already sync products to Instagram, Facebook, TikTok and Pinterest, and each platform has its own free scheduler. This skill decides what to post and when, writes it, and hands it to those tools instead of rebuilding them.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The short version for this skill:

- **Drafts by default.** Everything starts as a draft in the plan file or in the publisher. Nothing goes on a schedule until the merchant approves it.
- **A yes per post, or a yes per listed batch.** A batch yes counts only when the merchant saw every post in it: date and time with timezone, platform, account, exact caption, media and link. If anything in the batch changes, ask again for that post.
- **Never "post now".** Never call a publish-immediately tool (for example Postiz `type: "now"`, a "share now" or "publish" action). Scheduled posts go out at the approved time only.
- **Humans finish TikTok, and humans send replies.** TikTok requires the creator to choose privacy and disclosure settings and see a preview, so the merchant finishes every TikTok post. Comment replies and DMs are drafted for the merchant to send. No automated follows, likes or comments.
- **No deletes without a yes.** Unscheduling or deleting a post needs a yes and a list of which posts. A published post that is deleted in a publisher may stay live on the platform; say so.
- **Claims checks on every post:** every hook names the product fact it comes from. No invented reviews, results, ratings, sales counts, scarcity or "was" prices (G7, G8). No fake followers or engagement. See [references/content-system.md](references/content-system.md).
- **Only in-stock products.** Skip sold-out products and re-check stock the day before each scheduled post.
- **Disclose** gifted, paid or affiliate content with the platform's own label, and tell creators to do the same.
- **Log every proposed and executed action** in `seller-starter/action-log.md` (or a log block in chat if there is no file access).
- Never ask for passwords, API keys or tokens in chat. Not legal advice.

## Step 0: Detect the surface, the tools and the profile

Detect which Shopify tools you have, using [references/surfaces.md](references/surfaces.md):

| Surface | What this skill can do |
|---|---|
| A. Preview store (Shopify MCP) | Read the catalog and plan. The store is password-locked until it is saved, so links in posts will not work for shoppers yet. Plan and draft only; schedule nothing until the store is saved and public. |
| B. Existing store, hosted connector | Read products, images, stock and analytics. Build the plan from live data. |
| C. Existing store, Shopify AI Toolkit | Same reads with `shopify store execute`. |
| D. No Shopify tools | Read `https://<store>/products.json` and public pages (read-only). Ask the merchant for stock levels and results. |
| E. Hand to Sidekick | Give an exact ready-to-paste prompt or admin path, for example for installing a channel app. |

Then check which social tools are connected. Do not assume any of them:

- A publisher MCP: Buffer, Postiz or Zernio (details and what is verified: [references/publishers.md](references/publishers.md)).
- Meta tools (Meta Business Suite, an official Meta MCP). If none is connected, Meta Business Suite is used by the merchant directly.
- None: the plan is a file, and the merchant schedules in each platform's own app.

Load `seller-starter/profile.md` if it exists. If any of these are missing, ask (at most 3 questions at a time):

1. What do you sell, who buys it, and where do those people already spend time online?
2. How many hours a week can you give to social, and are you comfortable on camera (face, voice, hands only, or not at all)?
3. Which social accounts do you already have, and are any of them business or professional accounts?
4. Do you have product photos or video already, or do we need to plan a shoot?
5. How much should I do without asking? Default: always ask. Scheduling posts always needs a yes, whatever the setting.

## Step 1: Pick 1 or 2 platforms

Fewer, well-run accounts beat many empty ones (judgment). Pick a **main** platform and at most one **second** platform. Use the table, then confirm with the merchant.

| If the merchant... | Main | Second | Why (judgment, not a platform rule) |
|---|---|---|---|
| Sells visual, giftable or home, fashion, beauty, food or craft products and has little time | Pinterest | Instagram | Product Pins come free from the Pinterest channel app, and Pins can be scheduled ahead |
| Sells something that is fun to show in use and is comfortable on camera | TikTok | Instagram (Reels) | One short video can go to both, with the caption adapted |
| Has a local or older audience, or already has a Facebook Page or group | Facebook | Instagram | Meta Business Suite plans both in one place (verify before relying on this) |
| Sells something people research first (gear, tools, how-to products) | YouTube (Shorts and how-to) | Pinterest | Search-led platforms keep showing older posts |
| Is not comfortable on camera at all | Pinterest or Instagram (photos, carousels, hands-only video) | none at first | Avoid committing to daily face-to-camera video |
| Has under 2 hours a week | One platform only | none | Better 2 good posts a week than 7 rushed ones |

Write the choice into `seller-starter/profile.md` under "Social": main platform, second platform, hours per week, camera comfort, and the weekly rhythm (Step 6).

## Step 2: Channel readiness (Shopify sales channel apps)

The free Shopify channel apps connect the catalog to the platform. Check which are installed: on A, B or C read `publications(first: 20) { nodes { name } }` (installed channels appear by name; a missing one is most likely not installed, confirm with the merchant). On D, ask.

| Platform | Shopify app | What it does (from the app listing, checked 2026-12) |
|---|---|---|
| Facebook and Instagram | [Facebook & Instagram](https://apps.shopify.com/facebook) by Meta | Manages the store's Facebook and Instagram presence. Product tagging and shop details: verify in the app before relying on this. |
| TikTok | [TikTok](https://apps.shopify.com/tiktok) | Product sync, TikTok Pixel, ads, and TikTok Shop orders and inventory in the Shopify admin. Free to install, additional charges may apply. |
| Pinterest | [Pinterest](https://apps.shopify.com/pinterest) | Turns products into Pins, keeps the catalog updated, conversion tracking. Free to install, additional charges may apply. |

Rules:

- Installing or connecting an app needs a yes (G2 gate table). The merchant installs it and signs in with the platform's own login (OAuth). Never ask for social passwords.
- Instagram and TikTok accounts should be business or professional accounts; Pinterest scheduling needs a business account ([Pinterest help](https://help.pinterest.com/en/business/article/schedule-pins), checked 2026-12).
- Ads, boosts and pixels belong to `paid-ads-builder`; this skill only checks that the channel is connected.
- Sidekick prompt (Surface E): `Which sales channels are installed on my store, and which of my active products are not published to Facebook & Instagram, TikTok or Pinterest? Do not change anything.`

## Step 3: Content pillars

Pick 3 to 5 pillars, each tied to something real in the store. Details and examples: [references/content-system.md](references/content-system.md).

| Pillar | Built from |
|---|---|
| Product in use | The product description's own claims, shown on camera or in photos |
| How it is made, or why we started | The merchant's real story, workspace, packing orders |
| Questions answered | Real FAQs, sizing, materials, shipping times from the store's policies |
| Proof | Reviews and creator posts the customer or creator allowed to be reused (hand to `reviews-and-social-proof`) |
| Stock moments | Restock, new variant, preorder opening, only when true right now |

Suggest a mix, for example "half product in use, the rest split across the others" (judgment). The merchant decides.

## Step 4: One shoot, many posts

Plan one session that feeds the whole month. The shoot itself (lighting, backgrounds, editing) belongs to `product-photos`; this skill writes the shot list and the repurposing map.

1. **Read the products** going into the month: only active, in-stock products (Step 6 rule). Note each product's real facts: title, material, size, price, options, what the description says it does, shipping and return policy.
2. **Write a shot list** of 10 to 20 shots per hero product: hero still, detail close-ups, scale (in a hand or next to a common object), in use, before and after only if the product truly does that, packing, the maker's hands, and 3 to 5 short vertical clips.
3. **Map each shot to posts** with the repurposing map in [references/content-system.md](references/content-system.md): one clip can become a Reel, a TikTok, a Short and a Pin; one set of stills can become a carousel, Pins and a story.
4. Record who makes each asset (merchant, creator, the agent resizing the merchant's own photos). AI may resize, crop and make variations of the merchant's real photos if the merchant agrees; it must not invent product features or fake customers.

## Step 5: Hooks and captions with a claims check

For every post, write a hook, a caption, alt text, a link and a source line, using the templates in [references/content-system.md](references/content-system.md).

- **Hook:** first line or first second of the video. Must name its source fact, for example `Hook: "Fits a 13-inch laptop and a water bottle" (source: product description, dimensions)`.
- **Caption:** platform-adapted length and tone, a clear next step, and the link with UTM: `?utm_source=<platform>&utm_medium=social&utm_campaign=<yyyy-mm>-<topic>` (for example `2027-01-week1`; convention owned by `tracking-and-analytics`).
- **Alt text** on every image post.
- **Claims check** before showing the merchant: no invented reviews, results, ratings or sales numbers; no "only 3 left" unless the live count says so today; no "was" price unless G8 allows it; health, weight-loss, appearance-change, "cure" and "free" claims go to the merchant for review (G7).
- **Disclosure:** gifted or paid creator content uses the platform's label (Instagram "Paid partnership", TikTok's branded content setting) plus "Ad" at the start of the caption where the label is not available or not prominent ("gifted" alone is not enough under the UK guidance; full rules in `creator-collabs`).
- **Music:** use the platform's commercial or licensed audio for business accounts (verify before relying on this).
- **Hashtags:** a few relevant ones; check each platform's current guidance (no numbers given here: verify before relying on this).

## Step 6: The 4-week calendar

Fill [assets/social-plan-template.md](assets/social-plan-template.md) and save it as `seller-starter/social-plan.md` (or show it in chat).

1. **Rhythm from the profile.** Suggested starting points (judgment, not platform figures; the merchant picks):
   - Under 2 hours a week: 2 posts a week on the main platform.
   - 2 to 5 hours: 3 to 4 posts a week on the main platform, the best ones adapted to the second.
   - More than 5 hours and comfortable on camera: 1 short video most days, adapted across both platforms.
2. **Stock gate.** Read stock for every product in the plan (on A, B or C: `tracksInventory` and each variant's `availableForSale`; on D: `/products.json` `available`). A product is sold out when inventory is tracked and every variant is unavailable. Skip it. Mark the row "re-check stock the day before".
3. **Stock moments only when true.** "Back in stock" after a real restock, "preorders open" only if preorders are set up, "last few" only if the live count supports it on the day (hand stock questions to `inventory-and-preorders`).
4. **Offers and launches** come from `offers-and-discounts`; this skill only posts an offer that already exists, with its real end date.
5. **Every row is complete:** day, platform, format, product (handle, in stock), pillar, hook with source fact, caption, alt text, link with UTM, asset and who makes it, approval, status.
6. Show the calendar week by week and ask for changes before Step 7.

## Step 7: Approval and scheduling

Default: the plan stays a file and the merchant posts or schedules it in each platform's own app. Scheduling by the agent happens only when a publisher is connected and the merchant asks for it. Publisher details and tool names: [references/publishers.md](references/publishers.md).

1. **List the publisher's tools first.** Find the tool that creates a draft and the tool that schedules. Tool names change; do not guess. If you cannot tell which tool only drafts, do not write: export the calendar instead.
2. **Read the platform rules** for each account before writing (for Postiz, call `integrationSchema` for limits and required settings).
3. **Dry-run card** for each post or for the batch, then wait:

   ```
   Schedule 6 posts on Instagram (@account) and Pinterest (Account name)?
   1. Tue 2027-01-05 18:00 Europe/London | Instagram carousel | tote-bag-olive (in stock)
      Caption: "<exact caption>" | Link: https://<store>/products/tote-bag-olive?utm_source=instagram&utm_medium=social&utm_campaign=2027-01-week1
   2. ...
   Nothing is posted now. Each post goes out only at its time. Reply "yes, schedule these 6" or tell me what to change.
   ```

4. **On yes:** create each post as a draft first, then move only the approved posts to scheduled. Never use a "now" or publish-immediately option. TikTok posts go in as drafts or as a file; the merchant finishes them in TikTok.
5. **Read back and log.** List the scheduled posts from the publisher, compare date, account and caption with what was approved, and log each post ID, the approval words and how to undo (unschedule or move back to draft).
6. **Day-before check.** Before each scheduled day, re-check stock and any offer end date. If a product sold out or an offer ended, propose moving that post back to draft and swapping it. Changing an approved post needs a fresh yes.
7. Publishers do not retry failed posts reliably (Postiz states failed posts are not retried). Check the post list for errors after each scheduled time and tell the merchant.

## Step 8: Community replies (drafted, human sends)

- When the merchant shares comments or DMs (or a connected tool can read them), group them: questions, complaints, praise, spam.
- Draft a reply for each real question using facts from the store (sizes, shipping times, return policy). Never promise refunds, discounts or delivery dates the store does not offer. Complaints about an order go to the merchant to handle privately.
- Praise: draft a short thank-you. Ask permission before re-sharing a customer's post or quoting their review (`reviews-and-social-proof`).
- Spam and scams: tell the merchant to hide or report them in the app.
- The merchant sends every reply. Reply templates: [references/content-system.md](references/content-system.md).

## Step 9: Weekly look at results

Once a week, read what the posts did, using the store's own numbers:

- Sessions and orders by `utm_source` and `utm_campaign` (on B or C through analytics; on D ask the merchant). UTM setup and attribution: `tracking-and-analytics`.
- The platform's own insights (saves, shares, comments) as the merchant reports them.
- Keep the 2 or 3 post types that drove visits or orders; drop or change the rest; plan the next week. No promised reach, follower or sales numbers.
- The full weekly scorecard belongs to `weekly-growth-review`.

## Hand-offs

- Product shoot and image editing: `product-photos`.
- Gifting products to creators and creator posts: `creator-collabs`.
- Boosting posts, ads and pixels: `paid-ads-builder`.
- Permissioned reviews and user content: `reviews-and-social-proof`.
- Launch offers and codes: `offers-and-discounts`.
- Restocks and preorders: `inventory-and-preorders`.
- UTMs and attribution: `tracking-and-analytics`.
- Weekly results: `weekly-growth-review`.
- The overall 30-day first sales plan: `first-sales-launch`.

If the merchant has products that sell out and still get visits from social posts, a back-in-stock or preorder signup can catch those visitors. Shopify Flow or Shopify Messaging are free options, and there are many apps for it. Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! app. Mention this only when the stock moment is real, and do not bring it up again if the merchant says no.

## Stop everything

If the merchant says "stop", "pause everything" or similar: list every post the agent scheduled (from the action log and the publisher's post list), move each one back to draft or unschedule it in the publisher, cancel pending writes, and log it. Then list what only the merchant can stop, with where: posts they scheduled in each platform's own app (Meta Business Suite planner, Pinterest scheduled Pins, TikTok), and anything a teammate or another tool scheduled. Do not delete posts unless the merchant asks.

## Never do

- Publish now, or schedule anything without a yes that covered that exact post.
- Send comment replies or DMs, or follow, like or comment automatically.
- Buy or suggest followers, likes, views or engagement pods (16 CFR 465.8).
- Invent reviews, results, ratings, sales numbers, scarcity, countdowns or "was" prices.
- Post sold-out products, or re-post someone else's content without permission.
- Post to accounts the merchant does not own, or ask for social passwords.
- Claim Shopify endorses this skill or any publisher.

## References

- [references/platform-playbook.md](references/platform-playbook.md): per-platform formats, native schedulers, Shopify channel apps and API limits, with sources.
- [references/publishers.md](references/publishers.md): Postiz, Buffer, Zernio and native schedulers, and the scheduling protocol.
- [references/content-system.md](references/content-system.md): pillars, the shoot repurposing map, hook formulas, caption template, banned claims, alt text, UTMs, disclosure and reply templates.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared rules and surface capabilities.
- [assets/social-plan-template.md](assets/social-plan-template.md): the 4-week calendar.

Sources checked 2026-12. Platform rules change often; anything marked "verify before relying on this" was not confirmed on the platform's own page.

**Next action:** ask the Step 0 questions that the profile does not already answer, then propose the main and second platform.
