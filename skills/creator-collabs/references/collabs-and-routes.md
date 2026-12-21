# Routes: Shopify Collabs, the manual native route, other apps

Checked 2026-12-21. Shopify Collabs facts come from Shopify's help center (links per section). GraphQL recipes were schema-checked against the Admin GraphQL reference (https://shopify.dev/docs/api/admin-graphql/latest, checked 2026-12-21) and have **not** been run on a store. Read them back after every write.

## 1. Shopify Collabs

Shopify Collabs is Shopify's own app for working with creators: recruiting, affiliate links and codes, gifts and commission payouts. App listing: https://apps.shopify.com/collabs ("Free to install. Additional charges may apply", checked 2026-12-21). Help center: https://help.shopify.com/en/manual/promoting-marketing/collabs and https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/ (subpages named below).

### 1a. Eligibility checklist (all must be true)

- [ ] The store is not on the **Starter** or **Retail** plan (Collabs is available on all other plans).
- [ ] **Shopify Network Intelligence** is turned on (Collabs requires it).
- [ ] The store passes the Step 1 readiness gate in SKILL.md (not password protected, products in stock).
- [ ] The merchant accepts that Collabs commission is billed on the Shopify bill and that each automatic payment has a processing fee (1d).

Important (help center index, checked 2026-12-21): "Collabs isn't accepting new creator signups at this time". Merchants can still send direct invites and accept applications. Whether an invited creator who has no Collabs account can still join is not stated: **verify before relying on this**. Test with one invite first.

### 1b. Setup steps (merchant does these; agent drafts the texts)

Source: `.../collabs/merchants/setup` (checked 2026-12-21).

1. Install Collabs from the App Store link above. Open **Apps > Collabs > Get started**.
2. Set the store's product category, primary audience and countries. The agent drafts a short, factual brand profile (what you sell, who it is for, what creators get). No claims the store cannot prove (G7).
3. **Verify the point-of-contact email** before inviting anyone. Invites cannot go out until it is verified.
4. Fill the business address. The invite email footer shows it; Shopify says it is "required by law for promotional emails".
5. Payments settings (1d): holding period, and W9 collection if the store is in the US.
6. Create a program (1c), then invite creators (1e).

### 1c. Program types

Source: `.../collabs/merchants/collabs-programs` (checked 2026-12-21).

| Type | How it works | Use when |
|---|---|---|
| **Invite program** (recommended to start) | The merchant chooses which creators join. Settings: link destination, URL parameters, customer discount and commission. | Default. The merchant vets every creator before they get a link or code. |
| **Open access** | Commission is set on all products or per collection. Any eligible creator can get links without approval. Only creators in the US, UK and Canada are eligible. | Only after the merchant has a few vetted creators and is ready for strangers to promote with no review. Brief and disclosure control are weaker. |

A creator can be in only one program at a time. Commission and discount in a program must pass the Step 4 math (safe max commission, `d_max` from `offers-and-discounts`). Put `utm_source`, `utm_medium=creator` and `utm_campaign` in the program's URL parameters so `customerJourneySummary` can see them (tracking-and-math.md).

### 1d. Fees, payouts and tax forms

Source: `.../collabs/merchants/payments` (checked 2026-12-21).

- Commission is charged on the Shopify bill as "Shopify Collabs Commission".
- **Holding period:** defaults to 30 days and can be set from 1 to 90 days. A longer hold leaves time for returns before commission is paid (judgment: match it to the return window).
- **Processing fee:** 2.9% on each automatic commission payment. Shopify's example: a $100 sale at 10% commission is a $10 commission and a $0.29 fee.
- **Manual payments are no longer available.** Creators must turn on automatic payouts (PayPal or bank) to be paid.
- **US merchants:** a setting collects W9 forms. Without a W9, a creator's payouts are capped at $599.99 per year. Shopify mentions Form 1099. Tax treatment is for the merchant's accountant; not legal or tax advice.
- The agent never changes payment settings, never pays and never approves payouts (G5).

### 1e. Invites

Source: `.../collabs/merchants/recruiting-creators` (checked 2026-12-21).

- Invites expire after 30 days. Limit: 100 invites per 7 days.
- Invites can be uploaded by CSV with the columns `Email` and `Creator Code`. Creator emails go into the CSV the merchant uploads, never into this skill's files (G10).
- The agent drafts each invite message (outreach-messages.md, template 2) and the merchant sends it from Collabs.

### 1f. Gifts

Source: `.../collabs/merchants/managing-creators` (checked 2026-12-21).

- Three gift types: a free product, a percentage code or a fixed amount code.
- Free shipping always applies to Collabs gifts.
- A claimed gift appears as an order to fulfil.
- Gifts can only be sent to connections (creators already connected to the store).
- The gift value counts in the round budget (Step 4) the same as a manual gift.

### 1g. Rules, pausing and disputes

Sources: `.../collabs/merchants/community-guidelines` and `.../managing-creators` (checked 2026-12-21).

- Community guideline violations include leaking discount codes and paid ads activity. Brief creators on both (briefs-and-rights.md).
- Disputes that are not resolved within 30 days lead to an automatic pause.
- **Pause connection** cancels unclaimed gifts and switches off that creator's links and codes. Path: Apps > Collabs > Connections > the creator > Pause connection. The merchant does this.
- Open access is switched off at Apps > Collabs > Programs > Open access > Deactivate. The merchant does this.

### 1h. Reports

Collabs shows a Performance report (sales, orders, commission, gifted value), a Sales report, Gifts history, and per-creator visits and conversions. Copy the per-creator lines into `seller-starter/creators.md` each week. Collabs also works with Shopify Flow (help center, checked 2026-12-21); any Flow workflow is set up by the merchant.

## 2. Manual native route

Use when the store is on Starter, Collabs is not wanted, or the round is gift-only seeding. Every write below needs its own dry-run card (SKILL.md Step 7) and its own yes (G2), and gets a line in `seller-starter/action-log.md` (G4). If a write fails or its result is unclear, do not send it again: read the records first (G2).

| Surface | Code | Gift draft order | Read orders by code |
|---|---|---|---|
| A. Preview store | Refused (no discount scope, 2026-12-20). Do not seed from a locked store anyway | Not for real gifts | Not available |
| B. Hosted connector | Named discount action, or raw Admin API fallback with one confirmation | Raw Admin API fallback, one confirmation each | Yes, with order read access |
| C. AI Toolkit | `shopify store execute --allow-mutations` | Same | Yes |
| D. No tools | Sidekick prompt or admin steps | Sidekick prompt or admin steps | Merchant exports orders |
| E. Sidekick | Sidekick prompt | Sidekick prompt | Ask Sidekick |

### 2a. Creator discount code

Same mutation as `offers-and-discounts` recipe 1 and recipe 4 (`discountCodeBasicCreate`). One code per creator so sales can be told apart. Rules:

- Percentage at or below `d_max` from `offers-and-discounts`, and inside the Step 4 math.
- An end date (the round's review date), once per customer, a total usage limit, combines with shipping discounts only.
- Code name: creator's handle in capitals plus the percent, letters and digits only (`MAYA15`). Check it is not already in use: `codeDiscountNodeByCode(code:)` (the read-back query in `offers-and-discounts` Step 6).

```graphql
mutation CreateCodeBasic($d: DiscountCodeBasicInput!) {
  discountCodeBasicCreate(basicCodeDiscount: $d) {
    codeDiscountNode { id }
    userErrors { field message code }
  }
}
```

Example variables (the creator, dates, percent and limit are example inputs, not advice):

```json
{"d": {
  "title": "Creator code: @maya (round 1)",
  "code": "MAYA15",
  "startsAt": "2027-02-01T00:00:00-05:00",
  "endsAt": "2027-03-31T23:59:59-04:00",
  "context": {"all": "ALL"},
  "usageLimit": 50,
  "appliesOncePerCustomer": true,
  "customerGets": {"value": {"percentage": 0.15}, "items": {"all": true}},
  "combinesWith": {"productDiscounts": false, "orderDiscounts": false, "shippingDiscounts": true}
}}
```

Worst case to show on the card: `usageLimit x average order x percent` given away.

Switch off a code: `discountCodeDeactivate(id:)` (lifecycle table in `offers-and-discounts`). Switching off is reversible; deleting is not.

Sidekick prompt:
```
Create a discount code MAYA15: 15% off the entire order, all customers, one use per customer, limited to 50 uses in total, combines with shipping discounts only. Start February 1, 2027 and end March 31, 2027 at 11:59 pm store time. Title it "Creator code: @maya (round 1)". Show me the summary before saving.
```

Status: schema-checked only.

### 2b. Gift draft order ($0 to the creator)

The agent creates the draft; the **merchant** adds the creator's address in admin, completes the draft order and ships. The agent never completes it, never marks it paid and never stores the address (G5, G10).

```graphql
mutation CreatorGift($input: DraftOrderInput!) {
  draftOrderCreate(input: $input) {
    draftOrder { id name totalPriceSet { shopMoney { amount currencyCode } } }
    userErrors { field message }
  }
}
```

```json
{"input": {
  "lineItems": [{"variantId": "gid://shopify/ProductVariant/<VARIANT_ID>", "quantity": 1}],
  "appliedDiscount": {"value": 100.0, "valueType": "PERCENTAGE", "title": "Creator gift", "description": "Creator gift, no obligation to post"},
  "note": "Creator gift: @maya. No obligation to post. Merchant adds the address and completes.",
  "tags": ["creator-gift", "seller-starter"]
}}
```

- Before the card, check stock for the variant (`inventoryQuantity`, `tracksInventory`).
- The draft's total should read 0 plus any shipping the merchant chooses to charge (normally none). If it is not 0, stop and show the merchant.
- Read back after creating: `draftOrder(id:) { name status totalPriceSet { shopMoney { amount } } tags }`. Log the draft order name (for example `#D12`) in the tracker.
- Undo before completion: delete the draft order (`draftOrderDelete`; look its input up in the schema before running, it was not checked for this file), after a yes. After the merchant completes it, it is a real order; cancelling it is the merchant's job in admin.
- Shipping cost is real money even when the product is free. It counts in the round budget.

Sidekick prompt:
```
Create a draft order for 1 x <product, variant> with a 100% discount titled "Creator gift", tags creator-gift and seller-starter, and the note "Creator gift: @maya. No obligation to post." Do not add a customer or address and do not complete it. Show me the draft before saving.
```

Status: schema-checked only (`DraftOrderInput` fields `lineItems`, `appliedDiscount`, `note`, `tags`; `DraftOrderAppliedDiscountInput` fields `value`, `valueType`, `title`, `description`). Not run on a store.

### 2c. Creator link

```
https://<store domain>/products/<product-handle>?utm_source=<instagram|tiktok|youtube|...>&utm_medium=creator&utm_campaign=<creator-handle>
```

Lowercase, no spaces. Open the link once to check it loads and the product is in stock. Codes catch buyers who type the code; links catch buyers who click. Use both.

### 2d. Paying commission on the manual route

The merchant pays by their own method, outside Shopify, after the return window. The agent prepares the monthly statement per creator from the orders query (tracking-and-math.md): orders on the code, revenue after discount, refunds, commission owed. The merchant checks and pays. Tax forms are for the merchant's accountant.

## 3. Other affiliate apps

Do not name or rank apps here. If the merchant needs something Collabs and the manual route do not do, they compare apps in the Shopify App Store. Questions to ask each app:

- Monthly price, and any fee per sale or per payout?
- How are creators paid (PayPal, bank, store credit), and who handles tax forms?
- Does it create a unique Shopify discount code per creator, and does it handle leaked codes?
- Can I approve each creator before they get a link?
- Does it let me export orders per creator, and does it keep data after I uninstall?
- What customer data does it read, and where is it stored? (G10)
- Does it send messages to creators automatically? If yes, can I switch that off? (This skill never automates outreach.)

Read the listing's own pages and reviews; check prices on the day.
