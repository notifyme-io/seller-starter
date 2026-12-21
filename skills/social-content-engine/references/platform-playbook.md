# Platform playbook

Per-platform facts `social-content-engine` relies on: formats, the platform's own scheduler, the Shopify sales channel app, and what a publisher can do through the platform's API. Every fact carries a source and "checked 2026-12". Anything marked "verify before relying on this" could not be confirmed on the platform's own page (several help centres blocked automated reading on 2026-12-21). If the live app or help page says something different, trust it.

Shared rules: [guardrails.md](guardrails.md). Content rules: [content-system.md](content-system.md). Publishers: [publishers.md](publishers.md).

## Summary table

| Platform | Account needed | Shopify channel app | Own scheduler | Agent can schedule through a publisher? |
|---|---|---|---|---|
| Instagram | Professional (business or creator) | [Facebook & Instagram](https://apps.shopify.com/facebook) | Meta Business Suite planner and in-app scheduling (verify before relying on this) | Yes, after a yes. No product tags through the API |
| Facebook Page | Page | [Facebook & Instagram](https://apps.shopify.com/facebook) | Meta Business Suite planner (verify before relying on this) | Yes, through a publisher with approved Meta access (verify before relying on this) |
| TikTok | Business account | [TikTok](https://apps.shopify.com/tiktok) | TikTok's own scheduling (verify before relying on this) | Drafts only. The merchant finishes every post |
| Pinterest | Business account | [Pinterest](https://apps.shopify.com/pinterest) | Yes, up to 30 days ahead | Yes, after a yes |
| YouTube (Shorts) | Channel | [Google & YouTube](https://apps.shopify.com/google) | YouTube Studio scheduling (verify before relying on this) | Yes, after a yes, within the upload quota |

## Instagram

**Formats:** feed photo, carousel, Reel, Story. Hands-only and product-only Reels work for merchants who do not want to show their face (judgment).

**Own scheduler:** Meta Business Suite has a planner, and the Instagram app has its own scheduling option. Exact limits and how far ahead could not be checked (help.instagram.com and facebook.com help returned errors on 2026-12-21): verify before relying on this.

**Shopify app:** [Facebook & Instagram](https://apps.shopify.com/facebook), developer Meta, listed as "Seamlessly manage your Facebook and Instagram presence", free to install (checked 2026-12). How product tagging in posts works through the channel could not be confirmed on Shopify's help centre: verify before relying on this.

**API facts a publisher must respect** (https://developers.facebook.com/documentation/instagram-platform/content-publishing, checked 2026-12):

- A professional account is required for API publishing.
- 100 API-published posts per account per rolling 24 hours (the same page gives 50 in its carousel section, so the page contradicts itself).
- JPEG images only. Media must sit on a public URL when the post publishes.
- No product (shopping) tags through the API. If the merchant wants tagged products, they add tags in the app.

**Disclosure:** the "Paid partnership" label for paid or gifted creator content.

## Facebook Page

**Formats:** photo, link, video, Reel.

**Own scheduler:** Meta Business Suite planner (verify before relying on this; Facebook's help pages returned errors when checked).

**API:** not re-verified. Connect through a publisher that already has approved Meta access (Postiz Cloud, Buffer or Zernio). Verify before relying on this.

## TikTok

**Formats:** short vertical video, photo posts.

**Own scheduler:** TikTok offers scheduling for some accounts; details could not be read (support.tiktok.com needs JavaScript): verify before relying on this.

**Shopify app:** [TikTok](https://apps.shopify.com/tiktok), developer TikTok Inc. Product sync, TikTok ads, one-click TikTok Pixel, TikTok Shop sync, and TikTok Shop orders and inventory managed in the Shopify admin. Free to install, additional charges may apply (checked 2026-12).

**Rules for any app that posts** (https://developers.tiktok.com/doc/content-sharing-guidelines and https://developers.tiktok.com/doc/content-posting-api-get-started, checked 2026-12):

- Unaudited apps can post only as private (SELF_ONLY).
- The user must pick the privacy setting by hand (no default). Comment, Duet and Stitch start unchecked.
- The commercial content disclosure option must be offered, and the user must see a preview and agree before upload.
- An "upload as draft" mode lets the user finish the post inside TikTok.

**What this means for the skill:** the agent prepares the video, caption and settings note; the merchant finishes and posts every TikTok. Never present a TikTok as "scheduled by the agent".

**Disclosure:** TikTok's branded content setting for paid or gifted content.

## Pinterest

**Formats:** standard Pin (image), video Pin, product Pins from the catalog.

**Own scheduler** (https://help.pinterest.com/en/business/article/schedule-pins, checked 2026-12):

- Needs a business account.
- Schedule up to 30 days ahead.
- Up to 10 Pins scheduled at once, one Pin at a time.
- After scheduling you can edit the date, title, board, description and link, but not the image or video. A wrong image means deleting the scheduled Pin and making a new one (a delete needs the merchant's yes).

**Shopify app:** [Pinterest](https://apps.shopify.com/pinterest): turns products into Pins that can be discovered for free, keeps the catalog updated automatically, conversion tracking, Pinterest Performance+ campaigns, and ad credits for eligible merchants. Free to install, additional charges may apply (checked 2026-12). Ads and credits belong to `paid-ads-builder`.

**API:** new (Trial) apps create Pins only their creator can see; Standard access needs review (https://developers.pinterest.com/docs/getting-started/set-up-app/, from a search summary: verify before relying on this). Use a publisher that already has Standard access, or the native scheduler.

## YouTube Shorts

**Formats:** vertical video; how-to videos for research-led products.

**API:** `videos.insert` has its own bucket of 100 calls per day by default; other calls share 10,000 units a day (https://developers.google.com/youtube/v3/determine_quota_cost, checked 2026-12). Whether uploads from unverified API projects are forced private changed recently and sources conflict: verify before relying on this.

**Shopify app:** [Google & YouTube](https://apps.shopify.com/google) for product listings; ads belong to `paid-ads-builder`.

## X

Not a default pick for a new store. The API is pay per use: $0.20 per post containing a URL (https://docs.x.com/x-api/getting-started/pricing, checked 2026-12). Posting links through the API is spend, so it needs the merchant's yes and a cap (G3). Posting by hand in the app costs nothing.

## Hashtags, music and length limits

- Hashtag counts and caption lengths change often. Read them live: for Postiz, `integrationSchema` returns the rules and `maxLength` per platform. No numbers are given here (verify before relying on this).
- Use the platform's commercial or licensed audio for business accounts (verify before relying on this). Never add music the merchant has no right to use.
