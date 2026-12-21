# Send checklist, approval prompt and log

Run this before every scheduled or immediate send. Any "no" keeps the campaign a draft. Not legal advice: rules differ by country; check with a qualified advisor for real decisions. Checked 2026-12.

## 1. Consent and audience

- [ ] The segment includes only `email_subscription_status = 'SUBSCRIBED'` (or the provider's subscribed status). Unknown consent is excluded (G6).
- [ ] No contacts were imported, bought or scraped without proof of how and when each opted in. Buying lists breaks Shopify's Terms of Service ([subscriber list management](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/subscriber-list-management), checked 2026-12).
- [ ] Role addresses (info@, sales@) removed from imports, as Shopify advises.
- [ ] Countries in the segment are known, and the G6 rule for each holds: US (CAN-SPAM: unsubscribe, accurate From, honest subject, postal address); UK (consent, or soft opt-in only for past buyers and similar products with a refusal offered at collection and in every message); EU (treat like the UK); Canada (express or implied consent with time limits). See [guardrails.md](guardrails.md), G6.
- [ ] Checkout sign-up box: Shopify has a "Preselect the sign-up option" setting under Settings > Checkout. Our inference, not Shopify's advice: leave it off for UK and EU customers, because a pre-ticked box is not consent there; Gmail's sender guidelines also say not to pre-check opt-in boxes.
- [ ] Double opt-in considered if the merchant wants proof of each sign-up (set in checkout settings; the confirmation email is under Settings > Notifications).

## 2. Required content

- [ ] Working unsubscribe link. Shopify Messaging adds it; Omnisend templates need `[[unsubscribe_link]]`; check other providers' templates.
- [ ] Store postal address in the footer. Shopify adds it by default from Settings > General; a PO box is allowed ([data privacy and legal compliance](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/data-privacy-legal-compliance), checked 2026-12).
- [ ] Sender display name is the store name; subject is honest; no fake "Re:" or "Fwd:".
- [ ] No promotion inside a transactional email.
- [ ] Every fact traces to the fact sheet ([copy-and-subject-lines.md](copy-and-subject-lines.md)); prices, stock and discounts re-read today.
- [ ] Any discount exists, works at checkout (test it), and has an end date (G2 table).
- [ ] Claims hold cleared by a human for any health, appearance or "free" lines (G7).

## 3. Sender and delivery

- [ ] Sender email is a real address the merchant reads (set in Apps > Shopify Messaging). Omnisend cannot send from free domains such as gmail.com or yahoo.com.
- [ ] Domain authentication: without it Shopify sends from an authenticated shopifyemail.com address; own-domain authentication (SPF and DKIM records plus a DMARC record) is optional but recommended and can take up to 48 hours ([deliverability](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/deliverability), [volume consistency](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/volume-consistency), checked 2026-12).
- [ ] Gmail rules ([sender guidelines](https://support.google.com/a/answer/81126), checked 2026-12): all senders need SPF or DKIM; senders of more than 5,000 messages a day to Gmail need SPF, DKIM, DMARC and one-click unsubscribe. Spam complaints must stay below 0.3%; Google and Shopify say to aim for below 0.1%.
- [ ] Volume: compared with recent sends, is this one much bigger, or the first after a long gap? If yes, split it across days or start with the engaged segment ([segments.md](segments.md)). Raise weekly volume by 30% at most.
- [ ] Links: every link and button opens the right live page; UTM parameters set if the merchant tracks them.
- [ ] Cost: Shopify Messaging shows an estimated cost at Review. 10,000 emails a month are free on Basic, Grow, Advanced and Plus, counted per recipient, then $1 per 1,000 up to 300,000; unused emails do not carry over; a monthly spending threshold sends alerts but does not cap spend ([pricing](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/pricing), checked 2026-12). Other providers: check the plan's send allowance (Omnisend returns error 402 when it is exceeded).
- [ ] Store can send: a paid plan, the Online Store channel and a payment provider. On a trial, only tests to yourself work.

## 4. Test send

- [ ] Test sent only to the merchant's own address (Shopify Messaging: **Send test**, up to 5 addresses; Omnisend test-email, up to 5; Klaviyo `create_template_preview_send_job`).
- [ ] Merchant opened it on a phone and on a computer, clicked every link, read it once for spelling (Shopify does not spell-check), and checked images with images turned off.
- [ ] Personalization defaults show correctly for a customer with no first name.

## 5. SMS and WhatsApp campaigns (off by default)

Do not draft a text or WhatsApp campaign until all of these are true and the merchant says yes:

- [ ] Prior express written consent recorded for each recipient (`sms_subscription_status = 'SUBSCRIBED'`); for WhatsApp, the opt-in the platform requires.
- [ ] Sender number registered where the country requires it (US carrier registration: verify before relying on this).
- [ ] Every message names the store and has an opt-out line such as "Reply STOP to opt out"; opt-outs honoured.
- [ ] Send window 8 a.m. to 9 p.m. in each recipient's local time (US TCPA, G6).
- [ ] A frequency cap the merchant chose, written in the plan.
- [ ] Cost per message checked in the provider (no free SMS allowance assumed).
- [ ] Its own approval prompt and yes, separate from any email yes.

## 6. Approval prompt (exact)

> Send **[campaign name]** to **[segment name]**, about **[N] subscribers** (estimate from [tool], after consent and Smart delivery filtering), on **[date, time, time zone]**, estimated cost **[amount, or free within the 10,000 monthly emails]**. Yes to send?

Fill every bracket from a tool or the merchant. If a value is unknown, say "unknown" and why; do not guess. Ask again if anything changes.

## 7. Log entry template

Append to `seller-starter/action-log.md` (G4). Counts only, no names or emails.

```
## 2027-01-11 09:10 | email-campaigns | surface B
Proposed: "We are open" launch email to segment "All subscribers", about 140 subscribers (estimate from Shopify segment editor), send 2027-01-11 10:00 America/New_York, cost free within 10,000
Checklist: passed (consent, footer, sender, links, test opened by merchant)
Approved by merchant: "yes, send it"
Executed: scheduled in Shopify Messaging by the merchant (campaign name "We are open")
Before: draft | After: scheduled
Consent proof: Shopify customer email marketing consent field
Result: success (merchant confirmed status "Scheduled")
Undo: Edit send date > Remove send date before the send time; during the send, Cancel delivery (delivered emails cannot be recalled)
```

The numbers in the template are placeholders that show the shape, not facts about any store.
