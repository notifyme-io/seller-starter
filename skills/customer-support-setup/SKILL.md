---
name: customer-support-setup
description: Set up a new Shopify store's first customer support system, using Shopify's free tools first. Use when a merchant asks about customer service, live chat or a chat widget, Shopify Inbox or its AI agent, a contact page or contact form, an FAQ page, "where is my order" questions, order confirmation and shipping update emails, saved or canned replies, handling return, refund, exchange or cancellation requests, how fast to reply to customers, or whether to add an AI support or helpdesk app. Builds the FAQ only from the store's real policies and product data, writes reply templates for the top questions, sets reply-time and shipping promises the merchant can keep, plans a returns flow with Shopify's return rules and self-serve returns, and checks the order and shipping notifications with a test order. Pages are created as unpublished drafts. Nothing is published, switched on, installed or sent to a customer without the merchant's explicit yes, and refunds and returns are always processed by the merchant.
---

# Customer support setup

A small store's first support system: one place where shoppers can ask, honest answers that match the store's policies, order emails that answer "where is my order?" before anyone asks, and reply times the merchant can actually keep. This skill finds what is missing, drafts it from real store data, and sets it up only after the merchant says yes.

Plain words used here:
- **Shopify Inbox**: Shopify's free chat app for the online store. Staff answer from the Inbox app on desktop or phone.
- **Inbox agent**: the AI inside Shopify Inbox. It answers from the store's products, policies, pages and knowledge base, and hands off to staff. Off until the merchant turns it on.
- **Instant answers**: fixed questions and answers shown in the chat window when the Inbox agent is off.
- **Quick replies** (saved or canned replies): text snippets staff insert with a shortcut word.
- **Customer notifications**: the automatic order, shipping and refund emails (and SMS) Shopify sends. Transactional, not marketing.
- **Return rules** and **self-serve returns**: Shopify settings that decide which items can be returned and let customers request a return or cancellation from their account.
- **WISMO**: "where is my order?", a question every store that ships gets.

## Where this skill fits (be honest about it)

Shopify already gives a new store most of the parts for free: the Shopify Inbox app (free, with a built-in AI agent), a Contact page that every new store gets, automatic order and shipping notifications, return rules, self-serve returns, and a knowledge base that AI agents read ([Shopify Inbox](https://help.shopify.com/en/manual/inbox), [Inbox listing](https://apps.shopify.com/inbox), [contact page](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/add-contact-page), [notifications](https://help.shopify.com/en/manual/fulfillment/setup/notifications), [return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules), all checked 2026-12). Sidekick can also turn the Inbox agent on or off and report unanswered chats and first-reply times.

Seller Starter does not rebuild any of that. It adds: one written set of promises (reply time, shipping time, returns) that is the same on every page, email and chat answer; an FAQ and reply library built only from the store's real policies; a returns flow the merchant can run; and a plain rule for when an AI agent or a paid helpdesk is worth it.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). The ones that bite most here:

1. **Drafts first.** New pages are created unpublished. Reply templates, instant answers and Inbox settings are shown as text first. Nothing goes live without a yes for that exact change (G1, G2).
2. **No customer sends.** You never message a customer. Replies are drafts the merchant sends from Inbox or email.
3. **The merchant processes refunds, returns, cancellations and exchanges.** Never attempt them, even if asked (G5). Plan the flow and give the exact admin steps.
4. **Only real facts.** Every FAQ answer and reply comes from a published policy, a store setting, product data or the merchant's own words. If a fact is missing or the policy disagrees with what the merchant actually does, stop and fix the policy first. No invented delivery times, guarantees, reviews or "24/7" claims (G7).
5. **Promises the merchant can keep.** A promise on the store is a commitment. Write the slowest normal time, not the best case.
6. **Support is not marketing consent.** A chat or contact form email is not permission to send marketing (G6). Never add chat contacts to a marketing list.
7. **No secrets, no personal data in files.** Never ask for passwords or keys. Keep customer names, emails, phones and order details out of the plan and the log (G10).
8. **Installing or switching on an app needs a yes** with what it costs and what data it gets. The merchant installs it; you cannot.
9. **Not legal advice** whenever returns law, shipping-time rules or privacy wording come up (G11).
10. **Log everything** to `seller-starter/action-log.md` (G4).

Stop command: if the merchant says "stop everything", make no new changes, list every page, menu link and setting you created or changed this session with its status, and give the exact steps to unpublish or turn off each one (for example: Sales channels > Inbox, turn the Inbox agent off).

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md). What that means for this skill:

| Surface | Read | Contact and FAQ pages, footer links | Inbox, notifications, return settings |
|---|---|---|---|
| A. Preview store (Shopify MCP) | Shop, pages, menus, products (`graphql_query`). Policies, orders and customers are refused (no scope, rechecked 2026-12-21): ask the merchant | Yes: `pageCreate` unpublished, `pageUpdate`, `menuUpdate` after a yes (validated 2026-12-21, [references/queries.md](references/queries.md)) | No. Write the plan now; the merchant sets these up after saving the store |
| B. Existing store, hosted connector | Products and orders through named actions; pages, menus and policies through the raw Admin API fallback, confirm each call | Raw Admin API fallback, one change at a time, read back, log | No API. Admin steps or Sidekick prompts (E) |
| C. Existing store, AI Toolkit | All of the above with `read_online_store_pages`, `read_online_store_navigation`, `read_legal_policies`, `read_products` (verify scope names before asking) | Yes with `--allow-mutations` after a yes | Same as B |
| D. No Shopify tools | Public `/pages/contact`, `/policies/*`, footer links, page HTML | No. Give page text plus a Sidekick prompt | Same as B |
| E. Sidekick | n/a | Sidekick can create pages and edit menus from a prompt | Sidekick can turn the Inbox agent on or off and change its assignment mode |

There is no Admin API to edit notification templates (only gift card notification sends were found in the mutation list, 2026-12-21), and no public API for Inbox settings, instant answers, quick replies or return rules. Those are always admin steps or Sidekick.

## Step 1: gather the facts (max 3 questions at a time)

Skip anything already in `seller-starter/profile.md` or said in chat.

1. Who answers customers, and when will you really check messages? (For example "me, weekday evenings" or "me and a partner, twice a day".)
2. Where do questions arrive today? (Email, Instagram or Facebook DMs, WhatsApp, phone, none yet.)
3. What do you do now when someone wants to return or swap something? (Even "I have not decided" is a useful answer.)

Then, if needed: countries you ship to (EU or UK buyers change the returns rules), your processing time before shipping, carriers and whether you add tracking numbers, whether you sell final-sale, custom or perishable items, your Shopify plan (Shopify Inbox needs Basic, Grow, Advanced or Plus), and the top questions you already get.

## Step 2: read what exists (support inventory)

Read only (G1). Queries in [references/queries.md](references/queries.md). Record each line as ok, missing, wrong or unknown in `seller-starter/support-plan.md` (template: [assets/support-plan-template.md](assets/support-plan-template.md)).

| Item | Where to check | Pass |
|---|---|---|
| Real contact email | `shop.contactEmail` (Q1). Preview stores show a placeholder ending in `@previewstore.invalid` | A monitored address on the store's own domain or a business inbox |
| Sender email | Merchant confirms in Settings > Notifications | Someone reads it: contact form messages go there, and the Inbox agent gives it to shoppers when no staff are available |
| Contact page | Page with template suffix `contact` (Q2) | Published, linked in a menu, says when you reply |
| FAQ page | Page titled FAQ or similar (Q2) | Exists, matches the policies, linked in the footer |
| Policies | Q4 on B and C; `/policies/refund-policy` and `/policies/shipping-policy` on D; ask on A | Return and refund, shipping, contact information, privacy and terms exist and match what the merchant does |
| Footer links | Footer menu (Q3) | Contact, FAQ and the policies are linked |
| Notifications | Merchant checks Settings > Notifications > Customer notifications, or a test order | Logo and colours added; order confirmation, shipping confirmation, shipping update, out for delivery and delivered read correctly |
| Chat | Merchant confirms Shopify Inbox (or another chat app) is installed and the chat is on in the theme editor | One chat tool only, with availability hours set |
| Returns setup | Merchant confirms in Settings > Policies (return rules) and Settings > Customer accounts (self-serve returns) | Rules match the written policy |
| Customer accounts | `shop.customerAccountsV2.customerAccountsVersion` (Q1) | `NEW_CUSTOMER_ACCOUNTS` (self-serve returns and the Inbox agent need the new version) |

A refused read is "unknown", not "missing". Ask the merchant.

## Step 3: write the promise sheet first

Before any page or reply, agree one short promise sheet with the merchant and save it in the support plan. Every page, template, instant answer and knowledge base fact must copy these words exactly. Worksheet and rules: [references/returns-and-promises.md](references/returns-and-promises.md).

- **Reply time.** From the hours they gave in Step 1, write the slowest normal gap they can keep on a busy week, in business days with the days and time zone ("We reply within 1 business day, Monday to Friday, UK time"). Never "24/7" or "instant" for human replies.
- **Processing and delivery time.** From the shipping policy and the merchant's real processing time. In the US, the FTC Mail Order Rule requires a reasonable basis for any shipping time you state (30 days if you state none) and a delay notice with a cancel option when you cannot meet it ([16 CFR 435.2](https://www.law.cornell.edu/cfr/text/16/435.2), checked 2026-12). Not legal advice.
- **Returns.** Window, when it starts, who pays return shipping, final-sale items, exchanges, how to start a return. Must match the written return policy and Shopify's return rules.
- **Channels.** Where shoppers can reach the store, and which channels the merchant does not answer.

If the policy text and the merchant's real practice disagree, stop. Fix the policy first (the `policies-and-compliance` skill, or Settings > Policies), then continue. Delivery times and rates come from the `shipping-setup` skill (`seller-starter/shipping-plan.md` if it exists).

## Step 4: build, in this order

Order for a new store: contact page, notifications check, FAQ, chat, reply library, returns flow. Detail, admin paths and Sidekick prompts: [references/support-stack.md](references/support-stack.md).

### 4a. Contact page and footer

Every new store already has a published Contact page with the `contact` template linked in the main menu. Usually the job is to add the reply-time promise, what to include (order number), and the other channels above the form, then make sure the footer links to it. Show the before and after text, get a yes, then `pageUpdate` (A, B, C) or give the Sidekick prompt (D, E). The contact email itself is set by the merchant in Settings > Store details.

### 4b. Notifications check (test order)

Ask the merchant to place one test order ([Placing a test order](https://help.shopify.com/en/manual/checkout-settings/test-orders), checked 2026-12) and fulfill it with a tracking number, then read each email with them. Checks: logo and colours, sender name, the order status link works, the return and contact wording matches the promise sheet, and no marketing was added to a transactional email. Shipping update, out for delivery and delivered emails only fire when tracking is added and the carrier reports events, so the habit that heads off many WISMO messages is: always add the tracking number and leave **Notify customer** on when fulfilling.

### 4c. FAQ page

Build it from the promise sheet, the policies and the product data, using the question bank in [references/faq-and-replies.md](references/faq-and-replies.md). Each answer cites its source in the draft table you show the merchant (policy, setting, product, or "merchant said"). Questions with no source are left out and listed as "decide first". Create the page with `isPublished: false`, share the preview, and publish and add the footer link only after a yes. Publish the page before you add the menu link, so the link never points at a missing page. FAQ structured data is optional: Google limited FAQ rich results to authoritative government and health sites in 2023 ([Google Search Central](https://developers.google.com/search/blog/2023/08/howto-faq-changes), checked 2026-12), so the value is the answers themselves, which Shopify's Inbox agent and knowledge base also read.

### 4d. Chat with Shopify Inbox

Default for a new store: Shopify Inbox, staff answer, Inbox agent off at first. The merchant installs it (it needs a yes, and you cannot install apps) and turns the chat on in the theme editor. Then, from the drafts you write:
1. Availability hours that match the promise sheet, and the two automatic first replies (during and outside available hours) that state the reply time.
2. Instant answers copied from the FAQ (shipping time, returns, contact), and the built-in **Track my order** answer left on.
3. Quick replies from the reply library (4e).

Turning on the Inbox agent is Step 5.

### 4e. Reply library

Write the top replies from [references/faq-and-replies.md](references/faq-and-replies.md), filled with the store's real facts: where is my order, delayed order, change or cancel, return or exchange request, damaged or wrong item, discount code not working, product or sizing question, out of stock. Each has a one-word shortcut for Inbox quick replies. Save the filled library as `seller-starter/support-replies.md`. They are templates: the merchant edits each one per customer and sends it.

### 4f. Returns flow

Plan the flow with the merchant using [references/returns-and-promises.md](references/returns-and-promises.md): set return rules to match the policy, decide on self-serve returns (needs new customer accounts), how a return request is reviewed, approved and refunded, and how exchanges and damaged items are handled. EU buyers: since 19 June 2026 the store must give an electronic way to withdraw within 14 days, and Shopify documents the settings that support it ([return rules](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/return-rules), checked 2026-12). Not legal advice. You never approve, refund or cancel anything yourself.

## Step 5: when to add an AI agent or a support app

Full decision table and the pre-install check: [references/support-stack.md](references/support-stack.md). In short:

1. **Shopify Inbox agent first, when the facts are ready.** Turn it on only after the FAQ, policies and product data pass Step 2, because it answers from them and the merchant is responsible for what it says. Start with the assignment mode **Only when your staff is unavailable** (it does nothing until availability hours are set). Shoppers are told automatically that they are chatting with AI. If the privacy policy is custom, check it mentions this before turning it on.
2. **A third-party helpdesk or AI support app later**, only when the merchant hits a limit they can name: questions arrive on several channels they cannot keep track of, more than one person answers, or they need a feature Shopify Inbox and self-serve returns do not offer. Check cost, data access and AI rules on the app listing before installing. Name at least two options and let the merchant choose.

Never let any AI tool refund, cancel, issue store credit or promise exceptions without a human approving it.

## Step 6: review, then hand off

1. Show a summary: what exists now, what changed (with record IDs), what is still the merchant's job, and the promise sheet.
2. Ask the merchant to place one more test chat and read the answer on a phone.
3. Weekly: list the top 3 questions from real messages (counts only, no customer details), add or fix one FAQ answer, and hand the numbers to `weekly-growth-review`. In Sidekick: "How many recent Inbox chats went unanswered, and how long did my staff take to send a first reply?"
4. Related skills: `store-audit` (contact and trust checks), `policies-and-compliance` (policy text and the legal rules behind returns and delivery promises), `shipping-setup` (rates and delivery times), `inventory-and-preorders` (sold-out products, back-in-stock alerts and preorders), `ai-shopping-visibility` (the knowledge base AI agents read), `lifecycle-flows` (marketing and post-purchase emails, which stay separate from support), `reviews-and-social-proof` (review requests).

## Back-in-stock questions

If one of the top questions is "when will this be back in stock?" for products that still get visits, the fix is not a support reply. Hand it to `inventory-and-preorders`, which owns sold-out handling, back-in-stock alerts and preorders, and the tool options for them. Until then, the reply library's out-of-stock reply gives only a restock date the merchant has confirmed.

## Files

Keep files in the merchant's `seller-starter/` working folder (see G4 in [references/guardrails.md](references/guardrails.md)):

- `seller-starter/support-plan.md`: inventory, promise sheet, FAQ draft, chat settings, returns flow, status of each item. Template: [assets/support-plan-template.md](assets/support-plan-template.md).
- `seller-starter/support-replies.md`: the filled reply library.
- `seller-starter/action-log.md`: every proposed and executed change.

No customer names, emails, phone numbers, addresses or order contents in any file.

## Never

- Send a message to a customer, or reply in Inbox on the merchant's behalf.
- Refund, cancel, approve or decline a return, create a return label, issue store credit or a gift card.
- Publish a page, change a menu, turn on chat or the Inbox agent, or install an app without a yes for that exact change.
- Write an FAQ answer or reply that promises more than the policy says, or a delivery date nobody can back up.
- Claim "24/7 support", "instant replies" or a satisfaction figure that is not true and measured.
- Ask for passwords, API keys, card numbers or full payment details, in chat or in a reply template.
- Add chat or contact form contacts to a marketing list.
- Put promotions inside order, shipping, refund or return emails.

## References

- [references/support-stack.md](references/support-stack.md): Shopify Inbox setup and Inbox agent, contact page, notifications, knowledge base, Sidekick prompts, and when to add a third-party app.
- [references/faq-and-replies.md](references/faq-and-replies.md): FAQ question bank mapped to sources, and the reply library with shortcuts.
- [references/returns-and-promises.md](references/returns-and-promises.md): promise worksheet, shipping-time and delay rules, returns flow, EU withdrawal settings.
- [references/queries.md](references/queries.md): validated reads and writes for shop, pages and menus.
- [assets/support-plan-template.md](assets/support-plan-template.md): the plan file.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules (identical copy in every skill).
