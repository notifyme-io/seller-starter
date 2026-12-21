# Preorder and backorder rules

**Not legal advice.** These are safe defaults for an AI assistant, summarised from the primary texts below. The merchant is responsible for their store. For a real decision, especially a large preorder or one that is already late, tell the merchant to check with a qualified advisor in their country.

Checked 2026-12 (sources read 2026-12-21). Re-check due 2027-06.

## 1. United States: FTC Mail, Internet, or Telephone Order Merchandise Rule

Sources: [16 CFR 435.2](https://www.law.cornell.edu/cfr/text/16/435.2) and [16 CFR 435.1](https://www.law.cornell.edu/cfr/text/16/435.1) (checked 2026-12). The FTC business guide URL we tried returned a 404, so this summary uses the regulation text only.

- **Reasonable basis.** Do not take the order unless you have a reasonable basis to expect to ship within the time clearly and conspicuously stated in the offer. If no time is stated, within 30 days of receiving a properly completed order (50 days if the buyer applies to you for credit to pay for it).
- **If you cannot ship on time,** you must, before the promised time passes, offer the buyer the option to consent to the delay or to cancel and get a prompt refund. The notice gives a definite revised shipping date, or says you cannot give one (with the reason).
- **Revised date 30 days or less after the original:** silence counts as consent to the delay.
- **Revised date more than 30 days later, or no date:** the order is treated as cancelled unless the buyer expressly agrees to the delay, or you ship within 30 days after the original time. A buyer who agrees to an indefinite delay keeps the right to cancel until you ship.
- **Free way to reply.** The option notice must give the buyer an adequate way to answer at your expense (for example a reply link or email).
- **Prompt refund:** within 7 working days, or for credit you extended, a credit within one billing cycle.
- **Records.** Keep records showing the systems you use to meet the rule.

What it means in practice:
1. Pick a ship date you can back up (supplier confirmation, production schedule) and show it.
2. Watch the date. If it is at risk, send the delay notice (template below) before it passes.
3. Cancel and refund anyone who asks or who has not consented when the rule requires consent. The merchant does the cancel and refund in the admin (the assistant never does, G5).

## 2. United Kingdom: Consumer Rights Act 2015, section 28

Source: [legislation.gov.uk, s.28](https://www.legislation.gov.uk/ukpga/2015/15/section/28) (checked 2026-12).

- Unless a delivery time or period is agreed, deliver without undue delay and in any event within 30 days after the contract is made.
- If the trader does not deliver on time, the consumer can treat the contract as at an end if delivery on time was essential (or the trader refused to deliver); otherwise the consumer can set a further reasonable period and end the contract if that is missed.
- When the contract ends this way, the trader reimburses all payments without undue delay.

So a UK preorder needs an agreed delivery period stated before purchase (the ship date on the page and in the order), and a late delivery gives the buyer a right to cancel.

## 3. European Union: Consumer Rights Directive 2011/83/EU, Article 18

Source: [Article 18](https://www.legislation.gov.uk/eudr/2011/83/article/18) (checked 2026-12; this is the retained copy on legislation.gov.uk, the wording matches the Directive, and each member state has its own implementing law: verify locally).

- Unless agreed otherwise, deliver without undue delay and at the latest 30 days from the conclusion of the contract.
- If the trader misses the agreed time, the consumer asks for delivery within an additional appropriate period; if that is missed, the consumer may terminate. Where the date was essential, the consumer may terminate at once.
- On termination, the trader reimburses all sums paid without undue delay.

## 4. Delay notice template (US rule shape; fine to use in the UK and EU too)

Send before the promised date passes. It is a transactional message about an existing order, so no marketing content. `lifecycle-flows` can send it through Shopify Messaging or the merchant's provider; for a few orders the merchant can email by hand.

```
Subject: Your order [order number]: new shipping date for [product]

Hi [first name],

We promised to ship [product] by [original date]. We can't make that date,
and we're sorry. [One honest sentence on why, e.g. "Our supplier's shipment is late."]

New shipping date: [revised date]
(or: "We can't yet say when it will ship. We'll tell you as soon as we know.")

You can choose:
1. Keep your order. [If the new date is 30 days or less after the original:
   "You don't need to do anything."] [If more than 30 days later, or no date:
   "Please reply YES to keep your order. If we don't hear from you, we will cancel it
   and refund you in full."]
2. Cancel for a full refund. Reply CANCEL or click [free cancel link]. We'll refund
   you within [the merchant's refund time, no more than 7 working days in the US].

[Store name] | [contact email]
```

Rules for the template: the revised date must have a reasonable basis too; no discount or upsell in the notice; log who was sent the notice and their answer (no personal data in the action log beyond the order number).

## 5. Preorder page copy checklist

Before a preorder goes live, the merchant confirms each line:

- [ ] The word "Preorder" (or "Backorder") is on the button or right next to it.
- [ ] "Ships by [date]" (or "Expected to ship in [month]") is next to the button, in the description, and in the cart or order confirmation where the theme or app allows.
- [ ] The date has a reasonable basis (supplier confirmation, production plan). Write the basis in the action log.
- [ ] What the buyer pays now: full price, or a deposit and when the rest is charged.
- [ ] How to cancel before it ships, and the refund terms (match the store's refund policy; hand wording to `policies-and-compliance`).
- [ ] If the order mixes in-stock and preorder items: whether it ships together or separately, and who pays extra shipping.
- [ ] No fake scarcity ("only 5 preorder spots left" only if that is the real cap), no countdown without a real deadline.
- [ ] Units capped at what the merchant can really get.
- [ ] Google feed availability set to `preorder` (new product) or `backorder` (restock) with the same date (section 7).

## 6. Selling plan sketch (deposit or exact ship date at checkout)

Only for surfaces A and C, only after the merchant chooses a deposit or wants the date built into checkout, and only with a yes. Most merchants are better served by an app or by full payment with "Sell when out of stock". From [shopify.dev, pre-order and TBYB](https://shopify.dev/docs/apps/build/purchase-options/deferred) (checked 2026-12):

- Created with `sellingPlanGroupCreate`, selling plan `category` `PRE_ORDER`. Delivery and billing policies must both be `fixed`.
- `deliveryPolicy`: fulfil `ASAP`, at `EXACT_TIME`, or `UNKNOWN`.
- `inventoryPolicy`: reserve stock `ON_SALE` (when ordered) or `ON_FULFILLMENT`.
- `billingPolicy`: a checkout charge (deposit), with the remaining balance charged at `EXACT_TIME`, `TIME_AFTER_CHECKOUT`, or, from API version 2026-01, `ON_FULFILLMENT` via `remainingBalanceChargeTrigger`. The page says a checkout charge value of `0` charges the full amount at checkout; check the `SellingPlanCheckoutChargeInput` reference before relying on that reading.
- Optional `pricingPolicies` (one fixed adjustment). A price change on a preorder is a price change: G8 and `offers-and-discounts` apply.
- Shopify stores the buyer's payment method, but collecting the remaining balance and handling failed payments is the app's job (`orderCreateMandatePayment`). With no app to do that, do not create a deposit plan.
- Not available with local payment methods, POS, draft orders, B2B, cart permalinks, or stores on checkout.liquid; works only with some gateways (Shopify Payments, PayPal Express, Adyen on Shopify, and Stripe for some merchants) ([deferred purchase options](https://shopify.dev/docs/apps/build/purchase-options/deferred), checked 2026-12). The theme also has to show the selling plan choice on the product page (not stated on that page; check it with the app or a test order).

Shape of the mutation. Input field and enum names were checked against the shopify.dev reference pages for `SellingPlanFixedBillingPolicyInput`, `SellingPlanCheckoutChargeInput` (type `PERCENTAGE` or `PRICE`; value `percentage` or `fixedValue`), `SellingPlanFixedDeliveryPolicyInput`, `SellingPlanInventoryPolicyInput` and `SellingPlanRemainingBalanceChargeTrigger` (`EXACT_TIME`, `NO_REMAINING_BALANCE`, `ON_FULFILLMENT`, `TIME_AFTER_CHECKOUT`), API 2026-10, checked 2026-12. Still look it up with `graphql_schema` (operation `mutation`, field `sellingPlanGroupCreate`) before running; a rejected mutation was never sent, so fix and retry. For full payment at checkout with only a ship date, the enum's `NO_REMAINING_BALANCE` ("no remaining balance to be charged after checkout") is the matching trigger:

```graphql
mutation CreatePreorderPlan($input: SellingPlanGroupInput!, $resources: SellingPlanGroupResourceInput) {
  sellingPlanGroupCreate(input: $input, resources: $resources) {
    sellingPlanGroup { id name }
    userErrors { field message }
  }
}
```

```json
{
  "input": {
    "name": "Preorder",
    "merchantCode": "preorder-[product-handle]",
    "options": ["Preorder"],
    "sellingPlansToCreate": [{
      "name": "Preorder, ships by [date]",
      "category": "PRE_ORDER",
      "options": ["Ships by [date]"],
      "billingPolicy": { "fixed": { "checkoutCharge": { "type": "PERCENTAGE", "value": { "percentage": [deposit percent] } }, "remainingBalanceChargeTrigger": "[EXACT_TIME | TIME_AFTER_CHECKOUT | ON_FULFILLMENT | NO_REMAINING_BALANCE]" } },
      "deliveryPolicy": { "fixed": { "fulfillmentTrigger": "EXACT_TIME", "fulfillmentExactTime": "[ISO date and time]" } },
      "inventoryPolicy": { "reserve": "ON_SALE" }
    }]
  },
  "resources": { "productIds": ["[product GID]"] }
}
```

After running: read the group back, show the merchant the product page with the plan, place a test order on the merchant's own card, and log the group ID with how to undo it (`sellingPlanGroupDelete`, with a yes). A deposit below the unit cost risks a loss if buyers walk away; the merchant chooses the deposit.

## 7. Google Merchant Center availability

Source: [Merchant Center Help, availability](https://support.google.com/merchants/answer/6324448) (checked 2026-12).

| Store situation | `availability` | Also needed |
|---|---|---|
| In stock | `in_stock` | |
| Sold out, coming back or not yet decided | `out_of_stock` | Keep the item; do not delete it (re-adding takes significant time). `pause` is available for up to 14 days |
| New, unreleased product, taking orders | `preorder` | `availability_date`, also shown on the landing page (an estimated month is allowed) |
| Existing product being restocked, taking orders | `backorder` | `availability_date`, also shown on the landing page |
| Discontinued | Remove the item | |

Structured data on the page maps the same way: schema.org `PreOrder` or `PreSale` = `preorder`, `BackOrder` = `backorder`, `OutOfStock` or `SoldOut` = `out_of_stock`. The page, structured data, checkout and feed must agree, or the product can be disapproved. A theme may still mark a variant sold past zero as in stock in its structured data: check it and hand fixes to `google-shopping-feed`.
