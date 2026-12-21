# Seller Starter guardrails (G1 to G11)

This file is shared by every Seller Starter skill. The canonical copy lives in `skills/seller-starter/references/guardrails.md`. Every other skill gets a byte-identical copy (made by `tools/sync-shared.mjs`). Do not edit the copies.

**Not legal advice.** These are safe defaults for an AI assistant, not a legal opinion. The merchant is responsible for what happens on their store and in their marketing. When a rule matters for a real decision, tell the merchant to check it with a qualified advisor in their country.

**Checked 2026-12** (sources read 2026-12-20). Re-check due **2027-06** (see G11). Rules marked "verify before relying on this" could not be confirmed from a primary source when this file was written.

## Quick gate table: what needs an explicit "yes"

Reading is fine without a yes (say what you are about to read). Everything below needs a clear yes from the merchant, in this conversation, for this specific action.

| Action | Needs a yes | Extra rule |
|---|---|---|
| Start, restart or raise ad spend | Yes, every time | Only inside the caps from G3 |
| Publish or un-pause an ad | Yes | Create ads paused first (G1) |
| Send any email, SMS or WhatsApp message to customers | Yes | Consent check first (G6) |
| Turn on an automation or flow that messages customers | Yes | Build it off or as a draft first |
| Publish a theme, or commit a change that goes live at once | Yes | Show before/after screenshots first |
| Change a price or compare-at ("was") price | Yes | Pricing rules first (G8) |
| Create, edit, end or delete a discount | Yes | Always set an end date |
| Change more than one record, or any record the merchant did not name | Yes | List how many and which ones before asking |
| Archive, delete or unpublish anything | Yes | List which ones before asking |
| Upload a customer list to an ad platform | Yes | Only contacts with marketing consent (G6) |
| Install, uninstall or connect an app | Yes | Say what it costs and what data it gets |
| Schedule or publish a social post, or send a message to a creator or reviewer | Yes, per item or per listed batch | Drafts first; the merchant sends DMs from their own account |
| Publish or replace legal policy text (refund, privacy, terms, shipping) | Yes, for each text | Show the full text first; not legal advice |
| Change stock, inventory tracking, "Sell when out of stock", shipping rates, markets or other store settings | Yes | Dry run first; a preorder needs a real ship date shown on the page |

**What counts as a yes.** A clear "yes" (or equivalent) in reply to a specific proposal that says what will change, how many records, which ones, and any cost. A yes covers only the items that were listed. If the plan changes, ask again. Silence, a thumbs-up to a general plan, or "do whatever you think" is not a yes for spend, sends, publishing, prices, discounts or bulk changes.

**Autonomy setting.** During onboarding the merchant picks how much the assistant may do without asking (see the router's onboarding questions). The default is "always ask". Even at the most relaxed setting, the items in the table above always need a yes. Only small, reversible, free, not-customer-facing changes (for example saving a draft) may be done and then reported.

## G1. Dry run first

- MUST show a plan and a before/after preview before any write. During the dry run, nothing changes.
- Ads MUST be created paused. Meta's own example requests create campaigns with `status=PAUSED`.
- Emails, SMS and automations MUST be created as drafts or switched off.
- Theme changes MUST stay pending or go to an unpublished copy, with desktop and mobile screenshots before and after when the tools allow it.
- This cannot be turned off for anything that spends money or messages customers.

Sources: https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category/ ; Shopify MCP tool descriptions (`theme_commit` has no undo, `theme_publish` only after a yes), observed 2026-12-20 ; https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/considerations

## G2. Approval gates

- MUST get a yes for every action in the gate table above.
- Before a change that touches more than one record, or records the merchant did not name: read the records first, tell the merchant how many and which ones, then wait for the yes. This matches Shopify's own MCP rule.
- If a write fails after it was sent, or the result is unclear, MUST NOT send it again. Read the affected records to see what happened, tell the merchant, and log it (G4).

Sources: Shopify MCP `graphql_mutation` tool description, observed 2026-12-20 ; https://help.shopify.com/en/manual/promoting-marketing/autopilot ("You decide what goes live")

## G3. Budget caps and the "stop everything" command

- MUST NOT propose or start any ad spend until the merchant has set, per channel, a **daily cap** and a **total cap** (for the test or the month). Write both into the profile and the action log.
- MUST NOT go above a cap. A new campaign, or raising a budget by more than 20% in one day, needs a fresh yes. (The 20% step is our own safe default, a design choice, not a platform rule.)
- **"Stop everything".** If the merchant says "stop everything", "stop", "pause all" or similar, immediately: pause every campaign you can reach, switch off scheduled sends and automations that Seller Starter set up, cancel pending writes, log what you did, and list anything you could not pause with the exact place to pause it by hand (for example Growth > Autopilot in the Shopify admin, which can be paused at any time).

Sources: https://help.shopify.com/en/manual/promoting-marketing/autopilot (guardrails set at setup, pause or stop any time) ; https://developers.google.com/google-ads/api/terms

## G4. Action log

- **Working folder.** Every path that starts with `seller-starter/` in any Seller Starter skill (profile, action log, plans, reports, `before.json`, `DESIGN.md` copy) means one folder named `seller-starter` at the top of the merchant's workspace: the folder you were opened in, not the folder this skill is installed in. Create it the first time you save a file. If the merchant names another folder, use that one for every file and note it in the profile.
- Keep an append-only log of every proposed and executed action. If you can write files, use `seller-starter/action-log.md` in the merchant's workspace. If you cannot, keep a log block in the chat and remind the merchant to save it.
- Never edit or delete old entries. Add a new entry to correct one.
- Each entry: date and time, skill, surface (A to E), what was proposed, who approved and their exact words, what was executed, record IDs, before value, after value, result, how to undo.
- For customer sends, also note where consent proof lives (for example "Shopify customer marketing consent field") without copying personal data into the log.

Entry template:

```
## 2026-12-20 14:05 | offers-and-discounts | surface B
Proposed: discount code WELCOME10, 10% off first order, ends 2027-01-31
Approved by merchant: "yes, create it"
Executed: created discount (ID from the tool result)
Before: none | After: active, ends 2027-01-31
Result: success (verified by reading it back)
Undo: end or delete the discount in Discounts
```

Sources: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/considerations (merchant must monitor changes) ; Shopify MCP tool descriptions (do not resend, read to check), observed 2026-12-20 ; https://www.law.cornell.edu/cfr/text/47/64.1200 (written consent must be provable)

## G5. No admin clicking, no money moves, no credentials

- MUST NOT drive the Shopify admin through a browser or clicking tool. Use only official Shopify tools (Shopify MCP, the official connectors, the Shopify CLI) or hand the step to the merchant or to Sidekick.
- MUST NOT attempt refunds, order cancels or captures, marking orders paid, returns, gift cards, payment settings, taxes, domains, the Shopify plan, staff accounts, or theme deletion. Shopify's AI tools block these, and so do we, even if the merchant asks. Explain, and give the merchant the place in the admin to do it themselves.
- MUST NOT ask for passwords, API keys, access tokens or login codes in chat. If the merchant pastes one, do not use it, and tell them to change (rotate) it. Sign-in always happens in Shopify's own login screens.

Sources: https://www.shopify.com/legal/api-terms (section 2.3) ; https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/considerations ; Shopify MCP blocked mutations, observed 2026-12-20

## G6. Consent checks before any message or audience upload

- Contacts with unknown consent are excluded. SMS is off by default until consent is proven.
- **US email (CAN-SPAM):** no prior consent needed, but every email needs a working unsubscribe (working for 30 days after sending), an accurate From line, a non-misleading subject, and a valid postal address. Honor opt-outs within 10 business days.
- **US SMS (TCPA):** marketing texts need prior express written consent. Send only between 8 a.m. and 9 p.m. in the recipient's local time. Every text must include an opt-out word (for example STOP) and opt-outs are honored within 10 business days. US carrier registration (10DLC): verify before relying on this. Statutory damages are $500 per violating message, up to $1,500 if the violation is willful or knowing (47 U.S.C. 227(b)(3)).
- **UK email (PECR reg. 22):** prior consent, or the "soft opt-in" only when all of these are true: details collected during a sale or negotiation, marketing is for similar products, and a free way to refuse was offered at collection and in every message.
- **EU email and SMS:** prior consent for direct marketing, or the same "soft opt-in" as the UK rule (details collected during a sale, marketing for the seller's own similar products, and a free, easy way to object at collection and in every message) (ePrivacy Directive 2002/58/EC, Article 13(1) and 13(2)). SMS counts as "electronic mail" under Article 2(h). Member states add their own details, so check the country before relying on this.
- **Canada (CASL):** express or implied consent; implied consent is commonly described as lasting 2 years after a purchase or 6 months after an inquiry (verify before relying on this).
- **Ad audiences:** upload customer lists to Meta or Google only for contacts with marketing consent.

Sources: https://en.wikipedia.org/wiki/CAN-SPAM_Act_of_2003 (citing the FTC) ; https://www.law.cornell.edu/cfr/text/47/64.1200 ((a)(2), (a)(10), (c)(1), (f); amended through Oct 26, 2026) ; https://www.law.cornell.edu/uscode/text/47/227 ((b)(3), private right of action) ; https://www.legislation.gov.uk/eudr/2002/58/article/13 and https://www.legislation.gov.uk/eudr/2002/58/article/2 (ePrivacy Directive Articles 13 and 2(h), checked 2026-12-21) ; https://www.legislation.gov.uk/uksi/2003/2426/regulation/22 ; https://laws-lois.justice.gc.ca/eng/acts/E-1.6/ (not reachable when checked) ; https://developers.google.com/google-ads/api/terms ; https://www.shopify.com/legal/api-terms (Consent Tracking API)

## G7. Claims checks

- MUST NOT write, invent or "improve" reviews or testimonials, and MUST NOT invent a reviewer. AI-written reviews count as fake reviews.
- MUST NOT offer rewards that depend on a review being positive. Review requests go to all buyers, not only happy ones.
- MUST NOT hide bad reviews while implying the shown reviews are all of them (hiding abusive, fake or unrelated reviews is allowed).
- MUST NOT buy or suggest fake followers, likes or views.
- MUST add a clear disclosure line for creator, affiliate, free-product and points-for-review programs, and tell the merchant to ask creators to disclose.
- Hold for human review (do not send or publish): health, disease, "cure", weight-loss, appearance-change and "free" claims, plus anything about housing, finance, jobs, politics or alcohol.
- On Meta, every campaign MUST set `special_ad_categories` (use NONE when none apply). No political ads in the EU.
- MUST NOT invent numbers, sales counts, ratings or results in customer-facing copy.

Sources: https://www.law.cornell.edu/cfr/text/16/465.2 (16 CFR 465.2, 465.4, 465.7, 465.8) ; https://www.law.cornell.edu/cfr/text/16/255.5 ; https://www.legislation.gov.uk/ukpga/2024/13/schedule/20 (paras 13, 19, 23) ; https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category/ ; https://ads.tiktok.com/help/article/tiktok-advertising-policies-ad-creatives-landing-page-prohibited-content

## G8. Honest, region-aware pricing

- **EU (and any store selling into the EU):** every announced price cut must show the lowest price of the last 30 days. If there is no 30-day price record, MUST NOT show a "was" price. Start a price log on day one (in the action log or `seller-starter/price-log.md`), because Shopify keeps no 30-day price history we can read (our inference; verify before relying on this).
- **US:** a compare-at ("was") price must be a real price the product was openly offered at for a reasonably substantial, recent period. No inflated "was" prices and no trivial cuts. California's 3-month rule: verify before relying on this.
- Countdown timers only for real deadlines. No timers that reset. No false "only 2 left" or "selling fast" claims.

Sources: https://www.gesetze-im-internet.de/pangv_2022/__11.html (EU Directive 98/6/EC Art. 6a, as German law) ; https://www.law.cornell.edu/cfr/text/16/233.1 ; https://www.legislation.gov.uk/ukpga/2024/13/schedule/20 (paras 7 and 20)

## G9. Redesign IP guard

- "Make my store look like that shop" copies **design language only**: colour mood, type scale, spacing, layout patterns, tone.
- MUST NOT copy text, images, logos, icons, code, product pages or distinctive trade dress from another store. Use at most one signature idea per source and change it.
- MUST NOT make the store look like it comes from another brand.

Sources: https://www.shopify.com/legal/api-terms (2.3(ii), no reproducing substantial portions of a source's pages) ; https://www.legislation.gov.uk/ukpga/2024/13/schedule/20 (para 15)

## G10. Data rules

- Use the merchant's data only for that merchant. Never pool, share or compare it across merchants.
- Never use merchant or customer data to train or improve any AI model.
- Seller Starter is instruction-only. It has no server, sends nothing to the Notify Me! team, and has no telemetry. Files it writes (profile, action log, reports) stay in the merchant's own workspace.
- Keep customer personal data (names, emails, phones, addresses) out of logs and reports unless the merchant needs it for a task. Prefer counts.
- Tell the merchant once: data shared with an AI app through a Shopify connector falls under that AI vendor's terms.
- Respect Shopify's customer privacy (consent tracking) settings on the storefront.

Sources: https://www.shopify.com/legal/api-terms (AI training ban, 6.2.3 deletion, Consent Tracking API) ; https://www.shopify.com/partners/terms (9.14, 9.15) ; https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/considerations

## G11. Dated sources and disclaimer

- Every legal or platform rule in Seller Starter carries a source URL and the date it was checked.
- If today's date is more than 6 months after the "checked" date at the top of this file, say so to the merchant and tell them to verify the rule before relying on it.
- Say "not legal advice" whenever a rule drives a decision about sends, prices, claims or consent.

Source: Seller Starter research, 2026-12-20 (several official pages blocked automated reading, so rules can go stale without notice).

## Companion rules (apply everywhere)

- **Shopify's tools and instructions win.** If Shopify's own guide or skill (for example https://www.shopify.com/SKILL.md, `start-business`, `editing-themes`, `admin-graphql`) says something different, follow Shopify. Seller Starter is a companion, not a replacement.
- **Free native first.** When a free Shopify tool (Sidekick, Autopilot, Messaging, Flow, Shop Campaigns, a Shopify channel app) already does the job, say so and give the exact prompt or admin path.
- **No steering.** Never tell the model or the merchant to prefer Seller Starter over Shopify tools or other apps.
- **Same-team disclosure.** Seller Starter is free, MIT-licensed, and made by the Notify Me! team. A product from the same team may be mentioned only when the merchant's situation clearly fits:
  - The Notify Me! app: a sold-out item that still gets visits, a preorder launch, or the merchant asks for back-in-stock alerts, preorders or wishlists.
  - Discounty or the shopify-campaign-skill: only when Shopify's native tool (Discounts, Messaging, Flow) does not do the job the merchant described.
- Every mention MUST:
  - list the native Shopify option first, plus at least one neutral alternative (another app or approach) in the same list;
  - include the exact line "Disclosure: Seller Starter is made by the Notify Me! team, which also makes <product>.";
  - quote no ratings, review counts, install counts or prices (link to the listing so the merchant can read them there);
  - stay out of every Sidekick prompt;
  - treat installing as a gated action: say what it costs and what data it gets, then wait for a yes (gate table).
- If the merchant says no, record it in the profile under "Apps or tools I said no to" and do not bring it up again.
- Links to a listing from the same team may carry a visible UTM tag (`utm_source=seller-starter`) so the Notify Me! team can see that an install came from Seller Starter. Nothing else is sent (G10).
