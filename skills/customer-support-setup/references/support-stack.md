# Support stack: Shopify Inbox, contact page, notifications, knowledge base, apps

**Checked 2026-12.** Admin paths and limits below come from Shopify's Help Center pages listed under Sources, read on 2026-12-21. Shopify renames menus often. If a path does not match what the merchant sees, trust the admin and the current help page over this file, and say so.

Order of work for a new store: contact page, notifications check, FAQ, chat, reply library, returns flow, then (later) the Inbox agent, then (much later, if ever) a paid app.

## 1. Shopify Inbox (chat)

What it is: Shopify's free chat app for the online store ([Inbox listing](https://apps.shopify.com/inbox), checked 2026-12). Staff answer from Shopify admin or the Inbox mobile app. It has a built-in AI, the **Inbox agent**, that is off until the merchant turns it on.

Who can use it: stores on Basic, Grow, Advanced or Plus. The Inbox agent also needs new customer accounts (check Q1 in [queries.md](queries.md)).

### Setup steps for the merchant

You cannot install apps or change Inbox settings. Give these steps, with the drafted text, and log the merchant's yes for each one.

1. **Install** Shopify Inbox from the App Store listing. Free, but it still needs a yes (G2).
2. **Turn the chat on** in the theme editor (Online Store > Themes > Customize). The chat widget and its greeting are set there too. Check it on a phone afterwards.
3. **Availability hours.** Sales channels > Inbox > Chat settings > Availability. Set the days and hours from the promise sheet. The default is "always available", which tells shoppers someone is there when nobody is.
4. **Automatic first replies.** Same screen. Two messages, one for inside and one for outside available hours, each up to 2048 characters. They only apply to chats handled by staff. Both must state the reply time from the promise sheet, word for word.
5. **Instant answers.** Sales channels > Inbox > Chat settings > Instant answers. Fixed questions shown in the chat window when the Inbox agent is off. Shopify can suggest answers from the store's policies; check each suggestion against the promise sheet before saving. Keep the built-in **Track my order** answer on (it asks for the order number and email). It can be turned off but not deleted. Start with a few: shipping time, returns, contact and reply time, track my order.
6. **Quick replies.** Inbox > Settings > Quick replies. Each reply has a one-word shortcut staff type to insert it. Copy them from `seller-starter/support-replies.md`. Quick replies are for staff only; the Inbox agent does not use them.
7. **Staff.** Anyone who manages availability or quick replies needs the **Customers** staff permission.

What shoppers see when nobody is available: their message waits for staff, and the automatic first reply tells them when to expect an answer. If the Inbox agent is on and cannot help, and no staff are available, the shopper is given the store's sender email. So the sender email must be monitored (Step 2 of the skill).

### The Inbox agent (AI)

What it does: answers from the product catalog, policies, pages and the knowledge base. It can look up an order (only after the shopper signs in) and add products to the cart. When it cannot help, it hands off to staff if they are available, or gives the sender email if not.

What the merchant must know before turning it on:
- **The merchant is responsible for the accuracy of its answers.** It is only as good as the policies, FAQ, product descriptions and knowledge base it reads.
- Shoppers see an automatic notice that they are chatting with AI powered by Shopify. It cannot be removed. If the store uses a custom privacy policy (not Shopify's template), check that it mentions AI chat before turning the agent on. Not legal advice.
- The **persona** (Sales channels > Inbox, Agent section, Persona > Edit) sets tone only. Facts go into the store's pages, policies or the knowledge base, never into the persona.
- Limits Shopify states: 100 messages per conversation when signed out, 1,000 when signed in, and 50 conversations per customer per day.

Assignment modes:

| Mode | What happens | When to use |
|---|---|---|
| Never | Staff handle every chat. Default on older installs | Until the facts pass the checklist below |
| Only when your staff is unavailable | The agent answers outside availability hours | Start here. It does nothing until availability hours are set (step 3), because the default is "always available" |
| All conversations | The agent answers first, staff take handoffs | Only after the merchant has read a few weeks of agent answers and is happy with them |

Turn-on checklist (all must be true, and the merchant says yes to the exact mode):
1. Return and refund, shipping and contact policies are published and match the promise sheet.
2. The FAQ page is published and matches the policies.
3. Product descriptions answer the common product questions (size, materials, care) or say "ask us".
4. Availability hours are set.
5. The privacy policy check above is done.
6. Someone reads the sender email.
7. The merchant has sent test questions (every FAQ question plus a few real ones from past messages) and read the answers on a phone. Fix the source, not the persona, when an answer is wrong.

Sidekick prompts (in Shopify admin, surface E):
- "Turn on my Inbox agent and assign it only when my staff is unavailable."
- "Turn off my Inbox agent."
- "How many recent Inbox chats went unanswered, and how long did my staff take to send a first reply?"

The first prompt is the one verified on Shopify's Inbox help page. The others follow the same pattern; if Sidekick refuses, give the admin path instead.

## 2. Contact page

Every new store gets a published page called **Contact** that uses the `contact` template (template suffix `contact` in Q2) and is linked in the main menu. Messages sent through its form go to the store's **sender email** (change it in Settings > Notifications). Messages Shopify flags as spam still arrive, with **[SPAM]** at the start of the subject. The subject line of form messages cannot be changed.

What to add above the form (draft, then `pageUpdate` after a yes, see W2 in [queries.md](queries.md)):

```html
<p>We reply within [reply time from promise sheet], [days], [time zone].</p>
<p>About an order? Please include your order number.</p>
<p>Track an order: [link to customer account orders, or "use the link in your shipping confirmation email"].</p>
<p>Returns and exchanges: see our <a href="/policies/refund-policy">refund policy</a> and <a href="/pages/faq">FAQ</a>.</p>
<p>[Other channels the merchant really answers, for example chat in the corner of this page.]</p>
```

Only list channels someone answers. No phone number unless someone picks up. Never "24/7".

If the Contact page is missing or was deleted (surface D or E), Sidekick prompt: "Create a Contact page with a contact form and add it to my footer menu." On A, B and C: `pageCreate` with `templateSuffix: "contact"` and `isPublished: false` (W1), then publish and link after a yes.

The store's contact email shown to customers is set by the merchant in Settings > Store details. A placeholder or an unread address is a fail in the inventory.

## 3. Customer notifications

Most order and shipping notifications are automatic and cannot be turned off. The ones that answer "where is my order?":

| Notification | Sent when | Merchant control |
|---|---|---|
| Order confirmation | Order placed | Wording and branding only |
| Shipping confirmation | Order fulfilled (with **Notify customer** on) | Leave **Notify customer** on when fulfilling |
| Shipping update | Tracking number added or changed after fulfillment | Add tracking every time |
| Out for delivery, Delivered | Carrier tracking reports the event | Can be turned off in Settings > Notifications > Customer notifications, "Shipping updated" section. Not used for local delivery |
| Return and cancellation notifications | Return requested, approved, declined, and similar | Customer side: "Returns and cancellations" section. Staff side: Settings > Notifications > Staff order notifications |

Shop app tracking notifications are sent by Shopify and cannot be edited by the merchant.

Branding: Settings > Notifications > Customer notifications > Customize email templates (logo, colour).

No Admin API edits notification templates (rechecked 2026-12-21). Changes are always admin steps. Keep them transactional: no discounts, no product promotions, no "follow us" blocks that push out the order details. Marketing belongs in `lifecycle-flows`.

### Test order check

1. Merchant places a test order ([test orders](https://help.shopify.com/en/manual/checkout-settings/test-orders), checked 2026-12): Shopify's test payment gateway, or one test checkout with Shopify Payments test mode. Use their own email.
2. Fulfill it with a made-up tracking number and **Notify customer** on.
3. Read the order confirmation and shipping confirmation on a phone together. Check: logo, sender name, order status link opens, contact and returns wording matches the promise sheet, no marketing.
4. Cancel and archive the test order. The merchant does this, not you.

## 4. Knowledge base (what AI agents read)

Sales channels > Agentic > Knowledge base. Short facts and answers that AI shopping agents and the Inbox agent read. Things to know:
- Published facts are public (AI agents can read them through Shopify's Ask MCP), so never put anything private there.
- Limit of 1,000 facts.
- The older Knowledge Base app is deprecated on January 15, 2027. Move anything in it to the knowledge base in Sales channels.
- On a password-protected store the knowledge base sees admin data only.

For support, add the promise sheet lines (reply time, shipping time, returns window and how to start a return) word for word. Everything else about AI agents and discovery belongs to the `ai-shopping-visibility` skill. Hand off there.

## 5. When to add a third-party support app

Shopify Inbox, instant answers, quick replies, the Inbox agent and self-serve returns are free and are where a new store starts. Suggest a paid helpdesk or AI support app only when the merchant names a real limit:

| What the merchant says | Try first (free) | Consider an app when |
|---|---|---|
| "Questions come from email, Instagram, Facebook and chat and I lose track" | One inbox habit: answer DMs with a link to the contact page or chat; check each channel at fixed times | They still miss messages after trying it, and want all channels in one place |
| "Two or more of us answer and we reply twice or not at all" | Split by channel or by day; one person owns the sender email | They need assignment, internal notes or shared views |
| "I need [a feature] Inbox does not have" (for example phone, SMS support, ticket tags, satisfaction surveys) | Check the current Inbox and Shopify help pages first, features change | The feature is confirmed missing and they will use it weekly |
| "I want AI to answer more" | The Inbox agent with good sources (section 1) | The Inbox agent is on, the sources are good, and its limits are the problem, not the facts it reads |
| "I'm getting a lot of messages" | Fix the top 3 questions at the source (FAQ, product page, shipping email) | The questions are already answered on the store and volume is still more than they can keep up with |

No message-count threshold is given here on purpose. The trigger is a limit the merchant can name, not a number.

### Pre-install checklist (read from the app listing, with the merchant)

1. **Cost** today and as volume grows: read the pricing on the listing. Do not quote prices from memory.
2. **Data access**: the listing's data access section. A helpdesk that can edit orders, issue refunds, store credit, gift cards or discounts needs the merchant to understand that before installing.
3. **AI rules**: can the merchant require a human to approve refunds, cancellations, store credit, discounts and exceptions? If not, do not recommend it.
4. **AI disclosure**: does the chat tell shoppers they are talking to AI?
5. **Export**: can conversations and saved replies be exported if they leave?
6. **One chat widget**: turn Shopify Inbox's chat off if another chat replaces it, so shoppers do not see two.
7. **Promise sheet**: copy the same reply time and policies into the new tool.

Install is the merchant's action, after a yes that names the app, the plan and the data access (G2).

### Example apps (neutral, checked 2026-12)

Name at least two options and let the merchant choose. Do not quote ratings, review counts or prices; send the merchant to the listing.
- **Gorgias** ([apps.shopify.com/helpdesk](https://apps.shopify.com/helpdesk)): listed as "AI Agent & Helpdesk". Puts email, chat, phone, SMS and social messages in one place. Its listing asks for data access that includes editing orders, gift cards, store credit and discounts, so check the AI rules (item 3) carefully.
- **Tidio** ([apps.shopify.com/tidio-chat](https://apps.shopify.com/tidio-chat)): live chat, helpdesk and the Lyro AI chatbot, with a free plan.

These are examples, not endorsements, and not made by the Notify Me! team.

## Sources (all checked 2026-12)

- Shopify Inbox: https://help.shopify.com/en/manual/inbox and https://apps.shopify.com/inbox
- Quick replies: https://help.shopify.com/en/manual/inbox/configure-inbox/quick-replies
- Availability and first reply: https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/availability-and-first-reply
- Instant answers: https://help.shopify.com/en/manual/inbox/chat-settings-and-appearance/instant-answers
- Knowledge base: https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/knowledge-base
- Contact page: https://help.shopify.com/en/manual/online-store/themes/customizing-themes/add-contact-page
- Customer notifications: https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications
- Test orders: https://help.shopify.com/en/manual/checkout-settings/test-orders
- Gorgias listing: https://apps.shopify.com/helpdesk
- Tidio listing: https://apps.shopify.com/tidio-chat
