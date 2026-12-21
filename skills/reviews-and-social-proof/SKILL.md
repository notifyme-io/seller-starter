---
name: reviews-and-social-proof
description: Get honest product reviews and social proof for a Shopify store and stay inside the FTC Consumer Reviews and Testimonials rule (16 CFR 465), the UK DMCC Act and EU fake-review rules. Use when a merchant says "I have no reviews", "how do I get reviews", "how do I build trust with no reviews", wants a reviews app (Shop product reviews, Judge.me, Loox, Okendo, Yotpo, Stamped), review request emails, photo or video reviews, star ratings on product pages, how to reply to a bad or negative review, how to remove a review, Google seller ratings, store ratings or Google Customer Reviews, testimonials, user-generated content (UGC) or permission to repost customer photos. Picks the free native option first, writes neutral review requests that go to every buyer, sets up honest display with a written moderation policy, drafts replies to bad reviews, and blocks fake, bought, AI-written and gated reviews. Nothing is installed, sent or published without the merchant's explicit yes.
license: MIT
---

# Reviews and social proof

Shoppers trust other shoppers more than they trust the store. This skill helps a merchant collect real reviews from real buyers, show them honestly, answer the bad ones well, get star ratings into Google, and reuse customer photos with permission. It never creates a review, and it treats the review laws as hard limits, not suggestions.

Plain words used here:
- **Review**: a buyer's rating (1 to 5 stars) and comment about a product or the store.
- **Social proof**: anything that shows real people bought and liked the product: reviews, customer photos, testimonials, press mentions that really happened.
- **UGC** (user-generated content): photos, videos and posts made by customers, not by the store.
- **Review gating**: asking only happy customers for a public review, or screening people first ("Did you love it? Yes: leave a review. No: contact support"). Not allowed.
- **Incentivized review**: a review written in return for something of value (a discount, points, free product, a prize draw entry).
- **Verified buyer**: a reviewer the review tool matched to a real order.

## Where this skill fits (be honest)

Shopify already gives every store a free way to collect reviews: **Shop product reviews**. Buyers get a review request after delivery through the Shop app, only verified purchasers can review, and the merchant can reply from the admin ([Shopify Help](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews), checked 2026-12). Most review apps also have a free plan. Seller Starter adds the order of work for the store's stage, request copy that stays legal, a written moderation policy, reply drafts, the Google ratings route, a permission template for customer content, and a compliance check before anything goes live. If the merchant only wants Shop product reviews switched on, say so and give them the click steps in Step 3. Work alongside Shopify's tools; do not replace them.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md) (G7 covers reviews). Legal detail and sources: [references/review-rules.md](references/review-rules.md). The ones that bite most here:

1. **Never write a review.** Do not write, invent, "improve", translate into new meaning, or suggest wording for any review or testimonial. AI-written reviews are fake reviews (16 CFR 465.2; the UK DMCC Act says "writing" includes creating by any means).
2. **Ask every buyer.** Requests go to all buyers of eligible orders. No screening question that sends only happy customers to the public review form (16 CFR 255.2, Example 11).
3. **No reward tied to sentiment.** Nothing of value may depend on a review being positive (or negative) (16 CFR 465.4). Default: no incentive at all, because Shop product reviews bans any compensation for reviews.
4. **Show the bad with the good.** Remove a review only under a written policy applied the same way to every rating (16 CFR 465.7(b)). Never hide low-star reviews.
5. **No staff, family or friends reviews** unless the relationship is clearly disclosed on the review (16 CFR 465.5). Shop product reviews does not allow them at all.
6. **No threats.** No legal threats, intimidation or false "fake review" reports to get an honest review removed (16 CFR 465.7(a)).
7. **Permission before reuse.** Customer photos and posts are reused in ads, emails or the site only with written permission.
8. **Explicit yes per action.** Installing an app, turning on review requests, importing reviews, publishing a reply, and changing the live theme each need their own yes (guardrails G2).
9. **Log everything** to `seller-starter/action-log.md` (guardrails G4).
10. **Not legal advice.** Say so whenever the rules come up, and point to a qualified advisor for real decisions.

Stop command: if the merchant says "stop everything", turn nothing new on, list every review request, app setting, widget change and published reply made this session with its status, and give the exact steps to switch each off or delete it.

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md). What that means for this skill:

| Surface | Read store data | Install or configure a review app | Show reviews on the product page | Review requests and alerts |
|---|---|---|---|---|
| A. Preview store (Shopify MCP) | Products and metafields via `graphql_query`. Orders and customers are refused: ask the merchant (a new store has none) | No. The merchant installs apps after saving the store | Theme edits via `theme_bash` for no-review trust content only; the review widget waits for the app | No. Write the plan and copy now |
| B. Existing store, hosted connector | Products, orders (read only), `reviews.rating` metafields | No. Give click steps; the merchant installs | Theme edits stay pending until a yes | Give the Sidekick prompt and click steps |
| C. Existing store, Shopify AI Toolkit | Same as B via `shopify store execute` | No (merchant installs) | `shopify theme` commands to an unpublished theme | Flow automations via the Toolkit, built off |
| D. No Shopify tools | Public product pages, policies and structured data | No | Give a Sidekick or theme editor brief | Sidekick prompt only |
| E. Hand to Sidekick | n/a | Merchant installs from the App Store | Sidekick or the theme editor adds the app block | Sidekick builds Flow workflows from a prompt |

Never install an app, click through the admin, or sign the merchant up for a service on their behalf.

## Step 1: gather the facts (max 3 questions at a time)

Skip anything already in `seller-starter/profile.md` or already said in chat.

1. How many orders has the store had, and do you already collect reviews anywhere (a reviews app, Shop product reviews, Etsy, Amazon, Google Business Profile)?
2. Which countries do your customers live in? (The US, UK and EU rules differ in detail.)
3. Do you give, or plan to give, anything in return for a review (discount, points, free product, prize draw)?

Then, if needed: which email tool sends your post-purchase emails, how long after delivery a buyer can judge the product, whether you run Google Ads or Merchant Center, and whether you work with creators.

Read from the store where the surface allows (read-only):
- Products: titles, images, and the `reviews.rating` and `reviews.rating_count` metafields.
- Installed review app: on a live store, look at the product page HTML for a reviews widget (the `store-audit` skill greps for `judgeme|stamped|loox|yotpo|okendo`).
- Policies and contact page, because Step 2 leans on them.

## Step 2: pick the work for the store's stage

| Stage | Do now | Do later |
|---|---|---|
| 0 orders | Trust without reviews (below). Choose the collection tool (Step 3) so the first order gets a request | Requests, display, Google |
| First orders (roughly 1 to 20) | Turn on neutral requests to every buyer (Step 4). Write the moderation policy (Step 7). Personal thank-you notes | Photo reviews, Google |
| Some reviews | Show them on product pages (Step 6), reply to every negative one (Step 7), photo reviews (Step 5) | Google store and product ratings (Step 8), UGC reuse (Step 9) |

**Trust without reviews (0 orders).** A new store has no reviews, and that is fine. Never fill the gap with fake, friends', supplier or AliExpress reviews. Use proof that is real today:
- Real product photos and short videos taken by the merchant, with true dimensions, materials and what is in the box.
- Clear shipping, returns and refund policies, linked from the product page and footer (`policies-and-compliance` skill).
- A real contact page: email, response time the merchant can keep, business address where required.
- A short founder or "why we made this" story in the merchant's own words.
- A guarantee only if it is real and written into the refund policy.
- A small note near the reviews area: "New product. Reviews will appear here from verified buyers." (Design choice; not required.)

Early testers are allowed with care: giving free product to people who then review it is an incentive. Do not condition it on a positive review, disclose it on each review ("received the product free"), do not label it a verified purchase, and keep those reviews out of Shop product reviews, which bans compensation. If the testers are creators, hand to the `creator-collabs` skill.

## Step 3: choose the collection tool

Default for a new store: **Shop product reviews first** (free, native), then **one** free-plan review app only if the merchant wants reviews shown on their own product pages, photo reviews or their own request emails. Details and sources: [references/review-tools.md](references/review-tools.md).

**Shop product reviews** ([Shopify Help](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/manage), checked 2026-12):
- Buyers from the Shop app and, unless switched off, from the online store get a review request after delivery. Only verified purchasers can review: 1 to 5 stars and a comment up to 1,000 characters, shown in the Shop app.
- The delay is set between 1 and 180 days after delivery.
- Showing these reviews on your own product pages goes through a supported partner app (Judge.me, Loox, Okendo, Stamped.io, Yotpo); they carry a "Verified by Shop" badge that cannot be removed ([sync partner apps](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/sync-partner-apps), checked 2026-12).

Click-by-click (menu names from Shopify Help 2026-12; your admin may word them slightly differently):
1. Shopify admin, **Sales channels**, **Shop**, **Settings**, **Shop reviews**.
2. In "Once an order is delivered customers will get a notification after", set the delay the merchant chose.
3. Decide on **Reviews on purchases outside of Shop**. If a review app will also email online-store buyers, consider unticking it so buyers do not get two requests (design choice).
4. Save, and log the setting (G4).

**A review app** (free plans seen on the Shopify App Store, checked 2026-12; prices and limits change, so open the listing before recommending):

| App | Free plan seen | Worth knowing |
|---|---|---|
| Judge.me | "Forever Free" | Photo and video reviews, request emails, widget, rich snippets, Shop sync, marketplace importer. Not on Google's store ratings partner list |
| Loox | "Beginner", free up to an order limit | Photo-first, request emails and reminders, Shop sync. Its "discounts for photo reviews" feature is an incentive (Step 5). Not on Google's partner list |
| Okendo | Free up to an order limit | Request emails, moderation, Google snippets, a rewards feature (incentive rules apply). On Google's partner list |
| Stamped.io, REVIEWS.io, Yotpo | Listing shows a free plan or check the listing | Stamped.io, REVIEWS.io and Yotpo are on Google's store ratings partner list |

Pick by need, not by brand: photo reviews and a clean widget on the free plan, then whether Google partner status matters (Step 8). Installing is a gate: tell the merchant what it costs after the free limit and what customer data the app gets, then wait for a yes (guardrails gate table). Seller Starter has no affiliate links for these apps.

## Step 4: set up review requests

Who: **every buyer** of an eligible order. Exclusions are allowed only when they are about the order, not the customer's mood: refunded, cancelled or returned orders, test orders, and customers who unsubscribed.

When: after delivery, once the buyer has had time to use the product. A starting point (design choice, not a benchmark): about 7 to 14 days after delivery for most goods, longer for things that take weeks to judge (skincare, supplements, plants). One request and at most one reminder.

What: a short, neutral message. Name the real product, ask for an honest review, say good and bad reviews are both welcome, one link to the review form, and a support contact that every buyer sees. No promotion in the same message (keep it a service message; if it carries product promotions it needs marketing consent, see the `lifecycle-flows` skill). Copy to adapt: [assets/review-request-templates.md](assets/review-request-templates.md).

Not allowed in a request:
- A screening question ("Happy? Review us. Not happy? Tell us privately"). Offering support to everyone in the same message is fine.
- Suggested star ratings, pre-filled text, or "please leave 5 stars".
- A reward only for good ratings, or "update your review and we'll refund you".

Where it is built:
- Shop product reviews: automatic once on (Step 3).
- A review app: turn on its request email in the app, paste the approved copy, set the delay from delivery, send a test to the merchant only, then turn on after a yes to a prompt that says who it will email (for example "every buyer of an eligible order from now on, about [N] a month at the current order rate"). If the app offers to email past orders, that is a separate send: count the past buyers it would reach, state that number, and get its own yes.
- Shopify Flow with the merchant's email tool: use the review request flow (#6) in the `lifecycle-flows` skill (trigger **Order fulfilled**, tag `review-requested`, a wait, then the email). Hand that build to it rather than rebuilding it here.

Sidekick prompt (paste into Sidekick in Shopify admin; replace the brackets):

```
I use [Shop product reviews / app name] for reviews. Check my store for anything that would send
two review requests to the same buyer, and tell me which setting to switch off.
Do not change anything yet. List what you found and wait for my answer.
```

**Incentives.** Default: none. If the merchant insists on one, all of these must hold, and say plainly that it breaks Shop product reviews' guidelines even when it is legal elsewhere ([Shop merchant guidelines](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/merchant-guidelines), checked 2026-12):
- The same reward for any review, whatever the rating or wording (16 CFR 465.4).
- A clear label on each incentivized review, and a note next to the average rating if those reviews noticeably raise it (16 CFR 255.5, Example 6).
- In the UK, a review with a hidden incentive is banned outright (DMCC Act Schedule 20 para 13).
- Points from a loyalty program count too (16 CFR 255.5, Example 9); see the `loyalty-and-referrals` skill.

## Step 5: photo and video reviews

Photos from buyers are often the most convincing proof. Most review apps above collect them in the review form; ask for a photo, never require one.
- A discount for adding a photo is an incentive: give it for every photo review regardless of rating, label those reviews, and know that Shop product reviews forbids it.
- Moderate photos under the same written policy as text (Step 7): remove ones showing other people's personal information, faces of people who did not agree, or unrelated content.
- A photo inside a review is shown under the app's terms. Using that photo anywhere else (ads, emails, social posts, product image gallery) needs separate permission (Step 9).

## Step 6: show reviews on the product page

Placement (design choice): the star rating and count near the product title, the review list lower on the page. Review apps add both as theme app blocks.

Click-by-click (theme editor labels may differ slightly):
1. **Online Store**, **Themes**, **Customize** on the theme to edit (a copy, or the live theme after a yes).
2. Open the **Product** template, **Add block** under the product information, choose the app's star rating block. **Add section** lower down, choose the app's review list.
3. Preview on mobile and desktop, then **Save** only after the merchant's yes (a save on the live theme goes live at once).

Sidekick prompt:

```
Add my reviews app's star rating block under the product title and its reviews section below the
product description on the product template, in a duplicate of my live theme. Do not publish.
Show me a preview of a product page with reviews and one with no reviews.
```

Honest display rules:
- Default sort neutral (newest, or the app's default). Do not call hand-picked reviews "most helpful" or "top reviews" unless that is really how they were chosen (16 CFR 255.2, Example 8).
- No setting that hides reviews under a star level, and no "show only 4 and 5 stars" carousel presented as the store's reviews.
- Show the true count and average. Label incentivized reviews.
- Store-wide or shipping reviews may sit on a separate page; do not merge them into a product's rating.
- Imported reviews: only reviews of the merchant's own products from the merchant's own marketplace store (Etsy, Amazon), labelled with their source. Never import reviews of the same item from a supplier or another seller. Shop product reviews does not accept imported reviews.
- EU and UK buyers: add a short note saying how reviews are collected and checked (EU Directive 2019/2161, Art. 7(6)). Template: [references/reply-and-moderation.md](references/reply-and-moderation.md). Only claim checks that really happen.

Data that themes and AI shopping agents read:
- Shopify standard metafields `reviews.rating` and `reviews.rating_count` on products ([Shopify dev docs](https://shopify.dev/docs/apps/build/custom-data/metafields/list-of-standard-definitions), checked 2026-12). Review apps should fill them; check one product after install. Never write these by hand with numbers that do not come from real reviews.
- Review structured data: the app usually adds it. Google requires the reviews to be visible on the page, bans fake and undisclosed incentivized reviews, and does not allow reviews collected on other sites in this markup ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), checked 2026-12). Check one page with Google's Rich Results Test; if the theme and the app both output ratings, keep one (design choice). Deeper checks go to the `seo-starter` skill.

## Step 7: moderation policy and negative reviews

Write the moderation policy first, before the first bad review arrives. It lists the only reasons a review is removed, applied to every rating the same way (16 CFR 465.7(b)): abusive, harassing, obscene or discriminatory content; someone's personal information; trade secrets; content that is clearly false or reasonably believed fake; content unrelated to the product or the buying experience. Complaints about delivery, customer service or returns ARE related and stay (16 CFR 255.2, Example 8). Template: [references/reply-and-moderation.md](references/reply-and-moderation.md). Publish it as a short page and link it near the reviews.

Replying to a negative review:
1. Read it twice, find the order (never post order details or the customer's personal data in public).
2. Draft a short public reply: thank them, own what went wrong without excuses, state the fix offered, give a contact route. Templates: [references/reply-and-moderation.md](references/reply-and-moderation.md).
3. Show the draft to the merchant. Publish only after a yes. Log it.
4. Fix the cause: product page wording (`product-page-optimizer`), support process (`customer-support-setup`), shipping or returns policy (`policies-and-compliance`).

Never in a reply or follow-up: asking the customer to remove or change the review in return for a refund or anything else; legal threats; arguing; revealing private details; reporting an honest review as fake (16 CFR 465.7(a)). Contract terms that punish honest reviews are banned in the US (Consumer Review Fairness Act, 15 U.S.C. 45b). Fixing the problem is always allowed; the customer may update the review on their own.

Where to reply:
- Shop product reviews: **Sales channels**, **Shop**, **Reviews**, open the review, **Reply to this review** (up to 1,000 characters; Shopify may screen it). To report a review that breaks the rules, use the report icon and pick a reason; Shopify says investigation can take up to 5 business days ([Shopify Help](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/manage), checked 2026-12).
- A review app: its reviews or moderation page (labels vary by app).

Optional alert so no bad review goes unanswered (Flow trigger name verified 2026-12; the rating field name was not, check it in the Flow editor):

```
In Shopify Flow, build "Low review alert (Seller Starter draft)".
Trigger: Shop Review Published. Condition: the review rating is 3 stars or lower.
Action: send an internal email to [merchant email] with the product, rating and review text.
Leave the workflow off and show it to me before saving.
```

## Step 8: Google store ratings and product ratings

Four different things, often confused (sources in [references/review-tools.md](references/review-tools.md)):

| Thing | Where it shows | Where the reviews come from |
|---|---|---|
| Store ratings (seller ratings) | Google Search ads and some unpaid listings | Google Customer Reviews, supported review partners, Google research |
| Product ratings | Shopping ads and free listings | Product reviews sent through an approved partner or a data feed; Google asks for at least 50 |
| Review snippets | Stars in organic search results | Structured data on your own product pages (Step 6) |
| Google Business Profile reviews | Maps and local search | Customers reviewing a physical business on Google. Separate system |

Store ratings basics ([Google Ads Help](https://support.google.com/google-ads/answer/2375474), checked 2026-12): they appear once Google has enough recent unique reviews for the store in that country (Google says most merchants get one at around 100 eligible reviews in 24 months, but it varies), reviews only count in their own country, and text ads need an average of 3.5 or more. Check status at `https://www.google.com/shopping/ratings/account/lookup?q={your website}`.

**Google Customer Reviews** is the free route: a Merchant Center add-on that shows buyers a survey opt-in after checkout, and Google emails the ones who opt in ([Merchant Center Help](https://support.google.com/merchants/answer/7124319), checked 2026-12). The opt-in must be offered to **all** buyers. Path: Merchant Center, **Settings**, **Add-ons**, **Discover**, **Google Customer Reviews**, **Add**, accept the agreement, then follow the opt-in integration steps. How the opt-in code is placed on Shopify's checkout or order status page was not verified for this skill: follow Google's current integration guide, ask Sidekick, or use a review partner that handles it. Merchant Center setup and product ratings belong to the `google-shopping-feed` skill.

For a new store this is a later step: plan it when reviews are flowing, not before the first sale.

## Step 9: reuse customer content (UGC) with permission

No specific statute for this was checked for this skill; these steps are general copyright and consent practice (design choice, not legal advice):
1. Ask in writing (comment reply, DM or email) before reusing a customer's photo, video, post or testimonial anywhere new. Template: [references/reply-and-moderation.md](references/reply-and-moderation.md).
2. Say exactly where it will be used (product page, emails, social, ads), for how long, and how they will be credited.
3. Keep proof of the yes (screenshot or saved message) with the date. Log where it is stored, not the personal data.
4. Use it as posted: crop for size only, never edit the words or change the meaning.
5. Remove it promptly if they withdraw permission.
6. If the person got anything (free product, discount, payment, affiliate link), the reuse is an endorsement with a material connection and needs a disclosure (16 CFR 255.5). Paid or gifted creators go to the `creator-collabs` skill.
7. Platform repost and share features (Instagram, TikTok) have their own terms, which were not checked here; downloading content for ads is a different use from an in-app share.

Testimonials follow the same rules as reviews: real, attributable, kept with proof, not edited in meaning, and never invented or composed by AI.

## Step 10: compliance check before anything goes live

Run this list with the merchant; anything unchecked stays off:
- [ ] Requests go to every buyer of eligible orders; no screening question.
- [ ] No reward, or the same disclosed reward for every review whatever the rating (and not on Shop product reviews).
- [ ] No staff, family or friends reviews, or each one is disclosed.
- [ ] No imported reviews except the merchant's own, labelled by source.
- [ ] Moderation policy written, published and applied to every rating alike.
- [ ] Display shows true count and average; no star filter; incentivized reviews labelled.
- [ ] EU or UK buyers: verification note on the product page.
- [ ] Every reused customer photo or post has a saved written yes.
- [ ] No fake followers, likes or views bought (16 CFR 465.8).
- [ ] The merchant has been told this is not legal advice.

## Step 11: log and next action

Append each proposed and executed action to `seller-starter/action-log.md` (template in [references/guardrails.md](references/guardrails.md), G4). After 30 days, hand two numbers to `weekly-growth-review`: reviews received divided by requests sent, and the share of reviews with photos. The average rating is information, never a target. Never promise a conversion lift from reviews.

End every session with one next action, for example: "Turn on Shop product reviews with a 10-day delay (Step 3)."

## Never

- Write, invent, edit the meaning of, or suggest wording for any review or testimonial, or generate one with AI.
- Buy reviews, swap reviews with other sellers, or reward only positive ones.
- Gate requests, or hide or bury low-star reviews.
- Post reviews from the merchant, staff, family or friends without disclosure (or at all on Shop product reviews).
- Copy reviews from suppliers, AliExpress or other sellers' listings.
- Threaten, pressure or pay a reviewer to remove or change a review, or report an honest review as fake.
- Reuse customer photos or posts without written permission.
- Write `reviews.rating` metafields or structured data with numbers that do not come from real reviews.
- Buy or suggest fake followers, likes or views.
- Install an app, send a request, or publish a reply or theme change without an explicit yes.

## References

- [references/review-rules.md](references/review-rules.md): the US, UK and EU rules on fake, incentivized, gated and suppressed reviews, with sources.
- [references/review-tools.md](references/review-tools.md): Shop product reviews, review apps, Google ratings, metafields and structured data, with sources.
- [references/reply-and-moderation.md](references/reply-and-moderation.md): reply templates, moderation policy, verification note and UGC permission request.
- [assets/review-request-templates.md](assets/review-request-templates.md): neutral review request and reminder copy.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules (identical copy in every skill).
