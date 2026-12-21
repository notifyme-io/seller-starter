# Campaign cadence and calendar

How often to email, and how to lay out the next 4 to 8 weeks. Not legal advice. Checked 2026-12.

## Cadence by stage

There is no single right frequency, and this file gives no outside benchmark for one. Pick a rhythm the merchant can keep for months, then adjust it with the store's own results (see [results-review.md](results-review.md)).

| Stage | Regular newsletter | Moment campaigns | Why |
|---|---|---|---|
| Not launched, no list | None yet | Plan the launch email; collect sign-ups (consent at checkout and on a signup form) | Nobody to send to yet |
| Launched, small list | None, or monthly if there is real news | Launch, new product, restock when they happen | Better one real email than a forced one |
| Some sales | Every 2 weeks or monthly, same weekday | Launch, restock, seasonal, store news | A steady rhythm protects delivery and builds a habit |
| Steady sales, growing list | Weekly or every 2 weeks, if the store has enough real news | As above, with separate segments for buyers and non-buyers | Only if unsubscribes and spam complaints stay flat (compare own sends) |

Signals to slow down, from the store's own data: unsubscribe or spam complaint rate rising compared with earlier sends, clicks falling send after send, or nothing real to say.

Delivery rules that shape cadence (Shopify Help, [volume consistency](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/volume-consistency), checked 2026-12):
- Raise sending volume by 20 to 30% a week at most.
- Sending about 5 times the usual daily volume, or a big send after a long gap, can trigger blocks.
- Split very large or monthly sends across days.
- Start ramping up 4 to 6 weeks before a big seasonal send.

## Building a 4 to 8 week calendar

1. List the real moments from Step 1: launch dates, products arriving, restock dates the supplier confirmed, sales the merchant already decided, holidays the products suit, store news (new policy, new shipping area, a pop-up).
2. Put fixed-date moments in first. Then place the regular newsletter on a steady weekday, skipping weeks that already have a moment campaign to the same segment.
3. One campaign per person per day at most. Leave at least a few days between two campaigns to the same segment unless the second one is a planned reminder (for example a "last day" note for a real deadline).
4. Check which automated flows are on (welcome, abandoned checkout). Exclude people in those flows from campaign sends that week where the tool allows it.
5. For each row, write the facts the email needs and who must confirm them (stock arrival date, discount end date, carrier cutoff).
6. Save as `seller-starter/campaign-plan.md` using [../assets/campaign-plan-template.md](../assets/campaign-plan-template.md). Status starts at "idea"; it becomes "draft" when built, "approved" after the Step 8 yes, then "sent".

Each row is only a plan. Writing the calendar is not a yes to send anything in it.

## Holiday date rules

Use rules, then compute the dates for the year you are planning. Dates below were computed with these rules for 2027 (computed 2026-12-21).

| Moment | Rule | 2027 |
|---|---|---|
| Valentine's Day | 14 February | Sun 2027-02-14 |
| UK Mothering Sunday | 3 weeks before Easter Sunday | 2027-03-07 (Easter 2027-03-28) |
| US Mother's Day | 2nd Sunday of May | 2027-05-09 |
| US and UK Father's Day | 3rd Sunday of June | 2027-06-20 |
| US Thanksgiving | 4th Thursday of November | 2027-11-25 |
| Black Friday | Day after US Thanksgiving | 2027-11-26 |
| Cyber Monday | Monday after Black Friday | 2027-11-29 |

Other holidays: only if the merchant's customers actually celebrate them and the products fit. Ask; do not assume a country or culture.

Before any gift holiday, get the shipping cutoff from the store's shipping policy and the carrier's own published holiday cutoff. Promise only what both say. If there is no confirmed cutoff, say "order early" without a date.

Black Friday: Shopify shows its own "recommended series" for some occasions. A series is sent to all subscribers and its audience cannot be changed ([recommended series](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/email/create-email/recommended-series), checked 2026-12). If the merchant wants a segment, build separate campaigns instead.

## Worked example (demo candle store)

A US-only store selling hand-poured soy candles (Cedar & Moss 8 oz $28, Lavender Field 8 oz $28, Fireside Wood Wick 12 oz $36), launching Monday 2027-01-11, voice warm and plain. The list is new, so the calendar is short:

| Date | Campaign | Segment | Facts needed | Status |
|---|---|---|---|---|
| 2027-01-11 | Launch: "We are open" | All subscribers (early sign-ups) | The 3 products, prices, shipping policy, launch offer only if created in `offers-and-discounts` | idea |
| 2027-01-25 | First newsletter: how the candles are made, care tips | All subscribers who did not order | Real process facts from the merchant | idea |
| 2027-02-01 | Valentine's gift note | All subscribers | Carrier and policy cutoff for delivery by 2027-02-14 | idea |
| 2027-02-08 | Newsletter (regular rhythm, every 2 weeks) | All subscribers | Whatever is real that week | idea |

No dates or numbers here are promises to customers; they are the merchant's plan.
