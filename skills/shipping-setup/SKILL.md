---
name: shipping-setup
description: "Plan, check and set up shipping for a Shopify store so checkout always shows a fair rate and the store does not lose money on delivery. Use when a merchant asks to set up shipping, fix shipping rates or zones, add a flat rate, offer free shipping over an amount, work out a free shipping threshold, use carrier-calculated or real-time rates, add a handling fee, set product weights or a default package, buy or print shipping labels, add local delivery or pickup in store, show delivery dates or processing time, turn on Shop Promise, or ship print on demand or dropshipping products from an app. Reads current profiles, zones and rates, asks what shipping really costs, picks a rate plan with the threshold math, flags gaps that block checkout, shows a dry run and waits for an explicit yes, applies it with the connected Shopify tools or a Sidekick prompt, reads it back, logs it and asks for a test checkout. Never buys labels or touches payments or taxes."
---

# Shipping setup

This skill helps a merchant set shipping up once, correctly: where they ship, what each shopper pays, what it really costs them, and what delivery time they promise. Shopify's own Shipping and delivery settings and Sidekick already do the clicking for free. What this skill adds is the order, the math, the gap checks that stop checkout errors, and a record of every change.

Plain words used here:
- **Two shipping systems.** Shopify is moving stores, a few at a time, from **shipping profiles** (the older system, set up in Settings > Shipping and delivery) to **shipping options by market** (the newer system, set up in Markets). A store uses one of them at a time. Step 1 finds out which.
- **Shipping profile** (older system): a set of shipping rules for some products. Every store has a general profile for all products; custom profiles are for products that ship differently (heavy, fragile, from another place).
- **Zone** (older system): a group of countries or regions inside a profile (for example "United States" or "Europe"). In the newer system the market plays this part.
- **Shipping option** (newer system): a choice at checkout such as "Standard" or "Express", set per market. It holds one or more rates, and each rate can be limited to some collections or ship-from locations.
- **Rate**: a price the shopper sees at checkout for one zone. Flat (fixed), conditional (by order amount or by weight), or calculated (asked from a carrier at checkout).
- **Location**: a place orders ship from (your home, a warehouse, a print partner).
- **Carrier**: the delivery company (USPS, UPS, Canada Post, Royal Mail and so on).
- **Label**: the paid postage sticker. Buying one spends money.
- **Fulfillment time** (processing time): days from order to handing the parcel to the carrier.
- **Transit time**: days the carrier takes after that.
- **POD** (print on demand) and **dropshipping**: a partner makes or stocks the product and ships it for you, usually through an app.

## Guardrails (short form)

Full rules: [references/guardrails.md](references/guardrails.md). How to connect and what each connection can do: [references/surfaces.md](references/surfaces.md). The rules that matter most here:

1. **Dry run first (G1).** Show the full shipping plan (Step 8) before any profile, zone, rate, weight, package or delivery setting changes.
2. **Explicit yes for every settings change (G2).** One yes per change set, listing every zone, rate and product it touches. A shipping change hits every checkout at once, so treat it like a price change even when only one record moves.
3. **Never leave checkout without a rate.** Before and after any change, every country the store sells to must have at least one rate for every product. A gap means "no shipping available" at checkout and a lost sale.
4. **Log everything (G4).** Append every proposal and every action to `seller-starter/action-log.md`, or a log block in chat if there is no file access.
5. **No money moves (G5).** Never buy, void or refund a label, never schedule a paid pickup, never change payment or tax settings or the Shopify plan. The merchant does those in the admin. Third-party carrier rates can need a plan change or a monthly fee: say so, do not do it.
6. **No secrets in chat.** Never ask for passwords, API keys, tokens or carrier account logins. Carrier accounts are connected by the merchant in Shopify's own screens.
7. **Honest delivery promises (G7).** No delivery dates, "ships today" or "free delivery" claims that the settings do not back up. No invented transit times: use the carrier's or the merchant's real numbers.
8. **Not legal advice (G11).** The written shipping policy belongs to `policies-and-compliance`; this skill only supplies the facts that policy must state.

**Stop command.** If the merchant says "stop everything": change nothing more, list every shipping change made this session (profile, zone, rate, before and after value), and give the exact admin path to put each one back. Revert only after a yes.

## Step 0: detect the surface

Follow [references/surfaces.md](references/surfaces.md) and tell the merchant in one sentence what you can do. For shipping specifically:

| Surface | Read shipping setup | Change zones and rates | Local delivery, pickup, delivery dates, packages | What to do |
|---|---|---|---|---|
| A. Preview store (Shopify MCP) | Partly, see note | Plan only, see note | No API route checked | Read once; plan the rest for after the store is saved |
| B. Existing store, hosted connector | Through the raw Admin API fallback, if it allows | Same, one confirmation per change | No | Fallback for reads and rate changes; Sidekick for the rest |
| C. Existing store, AI Toolkit | Yes, with the scopes below | Yes, with the scopes below | No API route checked | Recipes from [references/rate-recipes.md](references/rate-recipes.md); admin or Sidekick for the rest |
| D. No Shopify tools | Public pages only | No | No | Plan, Sidekick prompt and admin path |
| E. Sidekick | Yes, inside the admin | Yes | Ask Sidekick; if it cannot, give the admin path | Ready-to-paste prompt |

**A. Preview store note (tested 2026-12-21 on a throwaway preview store).** The delivery profile read (recipe R0) worked once location details were left out: location names need `read_locations`, which was refused. Reading shipping options by market needs `read_markets`, which was also refused. That store reported `marketDrivenShipping: true`, so the profile rates it returned are not what its checkout uses. So on a preview store: run R0 once, report what it shows with that warning, do not retry refused reads or look for a way around them, write the plan into `seller-starter/shipping-plan.md`, and apply it after the store is saved through B, C or E. Shopify may add scopes later; if a read succeeds, use it.

**C. AI Toolkit sign-in**, with only the scopes needed:

```
shopify store auth --store <store>.myshopify.com --scopes read_shipping,write_shipping,read_locations,read_products
```

Add `read_markets,write_markets` only on stores that use shipping options by market (Step 1), and `write_products` only when product weights are being set (Step 5). Check `shopify store execute --help` for the exact flags first. Read queries run without `--allow-mutations`.

**D and E. Sidekick hand-off.** Give the prompt from the recipe in a code block, say "open Sidekick in your Shopify admin and paste this", say what they should see, and ask them to tell you the result so you can log it. The admin path for almost everything here is **Settings > Shipping and delivery**; on stores with shipping options by market, rates live in **Markets > the market > Shipping**.

## Step 1: read what is set up now

Reading needs no yes; say what you are about to read. Use the read query in [references/rate-recipes.md](references/rate-recipes.md) (recipe R0). It returns:
- The store's currency, weight unit, time zone, the countries it ships to and whether "rest of world" is on.
- Whether the store uses **shipping options by market** (`shop { features { marketDrivenShipping } }`, needs API version 2026-07 or later).
- Every merchant-owned profile, its locations, zones, rates and conditions, and how many products it covers.

Then check, in this order, and report the top 3 problems in plain words:
1. **Which system.** If `marketDrivenShipping` is true, the store uses shipping options by market: zones and rates in merchant-owned profiles are still saved but ignored at checkout. Read the market shipping options instead (recipe M0) and use the M recipes; never write profile zones or rates on such a store. If the field is rejected because the API version is older, call it unknown and ask the merchant whether Settings > Shipping and delivery shows shipping profiles or a Shipping options section (the newer system). After an upgrade, a store can switch back to profiles until July 1, 2027 (checked 2026-12-21), so read it every session.
2. **Countries with no rate.** Countries the store sells to (`shipsToCountries`) missing from every zone, and profiles with `locationsWithoutRatesCount` above 0.
3. **Tier gaps.** Order amount or weight tiers that stop at a maximum. An order above the top tier gets a shipping error at checkout; the top tier needs no maximum.
4. **Missing weights.** Physical products with weight 0 when any rate is weight-based or carrier-calculated (weight query in recipe R0). A missing weight is treated as 0.
5. **App-owned profiles.** Profiles that an app manages (POD, dropshipping, shipping apps) do not show with `merchantOwnedOnly: true`. Run the read once without the filter to see them, and never edit an app's profile.
6. **Stray profiles.** Custom profiles with 0 products, or products sitting in a profile that has no rate for a country.

Also note what you could not read (for example local delivery and pickup) as "unknown, ask".

## Step 2: ask what shipping really costs

Ask once, in one message, and store the answers in `seller-starter/profile.md` if file access exists. Onboarding may already hold some of them (shipping is two numbers: what it costs you and what the shopper pays).
1. Where do orders ship from (city and country), and who packs them: you, a warehouse, or an app partner?
2. Which countries do you want to sell to now? Start with the home country unless there is real demand abroad.
3. What does one typical parcel cost you to send (S), from your carrier receipts or the carrier's price calculator? Per country group if you ship abroad.
4. What do you want shoppers to pay: a fixed amount, free over an order amount, or the carrier's real price?
5. Weight of each product packed, and the box or mailer you use (outside size and weight).
6. How many business days from order to handing it to the carrier (fulfillment time)? For POD and dropshipping, the partner's production time counts.
7. Any local customers who could collect or get hand delivery?

If a number is missing, do not invent it. Offer to wait for it, or to use a cautious value the merchant picks and agrees to, written into the plan as an assumption.

## Step 3: pick the rate plan

Pick one starting plan from this table; details and worked numbers are in [references/shipping-math.md](references/shipping-math.md).

| Situation | First choice | Why |
|---|---|---|
| Small, similar products, one country | Flat rate that covers S, plus free shipping over a threshold T | Simple, predictable, raises order size |
| Products of very different weights | Weight-based tiers (needs every weight set) | A light item does not pay for a heavy one |
| Heavy or bulky items, wide price spread, or many countries | Carrier-calculated rates, with a flat rate kept as a fallback | Shopper pays close to the real label price |
| Only local buyers, or a shop with a counter | Local delivery and pickup (Step 6), plus one shipped rate | Cheap for both sides |
| POD or dropshipping only | Rates that match the partner's real shipping cost per country (Step 7) | The partner's bill is the real S |

**Free shipping threshold.** Use the same formula as `offers-and-discounts` (its margin-math reference, section 3):

```
T >= AOV0 + S / g
```

AOV0 is today's average order value, S what one shipment costs you, g the gross margin share. Worked example: AOV0 $45, S $7, g 0.60 gives 45 + 11.67 = 56.67, round up to $60. With no sales yet, use the expected price of one typical order for AOV0 and say it is an assumption.

**Two ways to give free shipping. Pick on purpose:**
- **As a shipping rate** (this skill): a free rate for orders at or over T, set in Shipping and delivery. Always on, no code, no end date, covers one zone. Shopify compares the cart total **after discounts and before taxes** (checked 2026-12-21), so a discount code can drop a cart below T.
- **As a free shipping discount** (`offers-and-discounts`): set in Discounts. It can have a code, an end date, limits and specific customers. Use this for a time-boxed or targeted offer, and hand over to that skill.
Do not run both for the same orders without checking what the shopper sees. How rates add up differs by system: with shipping profiles, a cart with products from two profiles gets the matching price-based rates added together (two $5 rates show as $10); with shipping options by market, only the highest matching rate inside one shipping option is charged. Test a mixed cart either way.

**Carrier-calculated rates, by plan (checked 2026-12-21).**
- Shopify's built-in carrier rates are on all plans, for some origin countries only: United States (USPS, DHL, UPS), Canada (Canada Post, Purolator), United Kingdom (DPD UK, InPost UK, Royal Mail), Italy (BRT), Germany (DHL Paket), Spain (Seur).
- Rates from the merchant's **own** carrier account (UPS, FedEx, USPS, Canada Post, Australia Post) need third-party carrier-calculated shipping. That is included on Advanced and Plus. On Grow it costs an extra monthly fee or needs annual billing. The merchant decides and pays in the admin; never change the plan (G5).
- A handling fee or discount can be added to calculated rates as a percent and a fixed amount; the percent is applied first.
- Keep at least one flat rate in the same zone if checkout must never fail. Shopify's automatic backup rates cover technical failures only, not a parcel that is over the carrier's weight limit.

## Step 4: profiles only when needed

Default: one general profile. Add a custom profile only when a group of products truly ships differently:
- Heavy, bulky or fragile items that need their own rate.
- Products shipped from another location (a POD partner, a dropshipper, a second warehouse).
- Products that get free shipping on their own (Shopify's way to give free shipping to some products is a custom profile with a free rate).

Rules: a store can have up to 99 custom profiles. Within one group of locations in a profile, a country can be in only one zone. A country also has to be in an **active market** before shoppers there can order, even with a rate. Moving a product into a profile moves it out of its old one, including an app's profile, which can change the rates shoppers see: list every product that moves in the dry run.

**On shipping options by market** there are no custom profiles. The same need is met by a rate limited to a collection ("Applies to") or to ship-from locations ("Ships from"). The upgrade turns old profiles into unpublished collections named "[Shipping] ...": do not delete or publish those. Staff who manage shipping there need the Markets permission.

## Step 5: weights and packages

Needed for weight-based tiers, carrier-calculated rates, labels and backup rates.
- Every physical product needs a real packed weight. Ask the merchant to weigh one of each. Shopify's help has a rough weight table by product type, but a scale beats a guess; never fill weights in from a table without a yes.
- Set the **store default package** (Settings > Shipping and delivery > Packages) to the box or mailer used most, with outside measurements. Its weight is added to the products for weight-based rates and its size is sent to carriers.
- A package assigned to one variant replaces the default only for orders of that single item.
- Carriers charge some services by size (dimensional weight) once a box passes 1 cubic foot; the formula is the carrier's. Smaller boxes save money.
- Setting weights writes to every variant listed: show the full list (product, variant, old weight, new weight) and get one yes for that list. Recipe R5.

## Step 6: local delivery and pickup in store

Both are set per location in the admin (Settings > Shipping and delivery). No API route was checked for them, so the steps go to the admin or Sidekick (recipe R6).
- **Local delivery:** by radius (up to 100 miles or 160 km, not across borders) or by postal codes. Up to 10 zones per location, each with a price, an optional minimum order and up to 3 more price rules. Price 0 means free. Checkout asks for a phone number. It works with Shop Pay but not with other express checkouts (Apple Pay, Google Pay, PayPal). One order cannot mix shipped and locally delivered items. Shipping apps may conflict with it.
- **Pickup in store:** the location must fulfill online orders, and it also needs a shipping zone, or checkout says the order is not available for pickup. Set a realistic ready time. Marking an order "Ready for pickup" notifies the customer. Shoppers only see pickup locations in their own country.
- Never publish a home address as a pickup location without the merchant saying so in writing.

## Step 7: delivery promise and fulfillment model

**What the shopper is told** (checked 2026-12-21):
- Set the fulfillment time first (Settings > Shipping and delivery > Delivery estimates): same business day, next business day, 2 business days, or custom (1 to 40 business days or 1 to 8 weeks). It also sets the "Fulfill by" date on orders. Pick what the merchant hits on a bad week, not a good one.
- **Manual delivery dates** add fulfillment time to the rate's transit time, on all plans, for some origin countries. Business days are Monday to Friday, the daily cutoff is 12 pm at the ship-from location, and the dates do not work with app-provided rates or third-party dropshipping apps.
- **Automated delivery dates** predict dates from the store's own history: Basic plan or higher, an eligible country, at least one fulfilled domestic order.
- Flat rates can carry a transit time (for example "3 to 5 days") and delivery details (for example "Tracked shipping"). Only enter what the carrier really delivers.
- **Shop Promise** (US only, free): a badge on qualifying products for trusted delivery and returns, and a ranking signal in the Shop app and Shopify Catalog. Trusted delivery shows only with automated delivery dates on, and at checkout only with Shop Pay. Mention it for US stores that already ship fast; never promise the badge.

**How orders get fulfilled.** Ask which model fits, then see [references/fulfillment-options.md](references/fulfillment-options.md):
- **Self-fulfilled:** this skill's Steps 3 to 6, plus labels.
- **Shopify Shipping labels:** bought and printed in the admin, with discounts that depend on plan, carrier and country. The merchant buys every label (G5); this skill only explains where and checks weights first.
- **POD and dropshipping apps** (for example Printful, Printify, DSers, AutoDS, Zendrop, Spocket): the app pays the partner and the partner ships. The shopper's rate must cover the partner's real shipping charge, and the fulfillment time must include production. Some apps create their own profile or rates: read them (Step 1, point 5) and do not edit them; change them in the app.
- **A warehouse (3PL):** set it up as a fulfillment service or location following the warehouse's own guide; rates still live here.

## Step 8: show the dry run and wait for a yes

Fill in [assets/shipping-plan-template.md](assets/shipping-plan-template.md), save it as `seller-starter/shipping-plan.md` if file access exists, and show this block. Nothing changes until the merchant answers with a clear yes:

```
Shipping plan for: <store name>
Ships from: <location(s)>              Sells to: <countries>
Shipping system: <shipping profiles | shipping options by market | unknown>
Profiles or product rules: <General only | "<name>" for <n> products: list | rate limited to collection "<name>">
Zone or market <name> (<countries>):
  <rate name>  <price>  <condition: none | orders $0 to $59.99 | 0 to 1 kg>  <transit time>
  <rate name>  <price>  <condition>  <transit time>
Coverage check: <every country and product has a rate | gaps: list>
Free shipping: <none | rate over $T | discount, handled by offers-and-discounts>
Threshold math: T >= <AOV0> + <S> / <g> = <n>, rounded to <T>
Weights to set: <none | n variants, list with old -> new>
Default package: <name, outside size, weight>
Local delivery / pickup: <off | settings to enter in admin>
Fulfillment time: <x business days>   Delivery dates: <off | manual | automated>
Assumptions: <any number the merchant agreed to>
How it will be applied: <surface and recipe, or Sidekick prompt, or admin steps>
Undo: <old values from Step 1, and how to put them back>
Reply "yes, apply it" to go ahead, or tell me what to change.
```

## Step 9: apply, read back, test, log

**Apply** one change set at a time with the recipe from [references/rate-recipes.md](references/rate-recipes.md), filled with real IDs from the Step 1 read. Never type IDs from memory.
- If `userErrors` is not empty, nothing changed. Read the message, fix the input, show the merchant what changed, and ask again only if the plan itself changed.
- If the call timed out or the result is unclear, do not send it again. Run the read first.
- On A, try once; on access-denied, stop and log "planned, not applied".

**Read back** with recipe R0 and compare zone by zone, rate by rate, with the plan. Then run the coverage check again (Step 1, points 2 and 3). If anything differs, propose the fix and wait for a yes. On Sidekick or admin routes, ask for a screenshot of the Shipping and delivery page.

**Test** before announcing anything: ask the merchant to add one product to the cart and go to checkout with an address in each zone (one under T and one over T if there is a threshold, one mixed cart if there are two profiles), and to tell you the rates shown. Only then add "Free shipping over $T" to the storefront or policy.

**Log** to `seller-starter/action-log.md` (format in [references/guardrails.md](references/guardrails.md), G4):

```
## <date time> | shipping-setup | surface <A to E>
Proposed: <one line from the Step 8 plan>
Approved by merchant: "<their exact words>"
Executed: <recipe or prompt> -> <profile and rate IDs, or "planned, not applied: reason">
Before: <zones and rates from Step 1> | After: <zones and rates as read back>
Result: <success, verified by read-back and test checkout | failed: message>
Undo: <recipe R0 values to restore, or admin path Settings > Shipping and delivery>
Review on: <date, usually 30 days or after the first 30 orders>
```

**After setup**, hand the facts to the right skill: shipping times, costs and countries for the shipping policy (`policies-and-compliance`), the threshold banner wording if it is a discount (`offers-and-discounts`), delivery times for the FAQ and saved replies (`customer-support-setup`), preorder or made-to-order dispatch dates (`inventory-and-preorders`), and a re-check of the readiness gate (`store-audit`, checks SH and LG4).

## Review

On the review date, or when the merchant opens a new session after 30 orders: compare what shoppers paid for shipping with what labels or partner bills cost, re-run the threshold math with the real AOV, and propose one change at most, with its own dry run and yes.

## Never do

- Buy, void or refund labels, schedule pickups, or buy insurance.
- Change the Shopify plan, payment, tax or market settings.
- Edit a profile or rate that an app owns.
- Write profile zones or rates on a store that uses shipping options by market (they are ignored at checkout).
- Delete or publish the unpublished "[Shipping] ..." collections that the upgrade created.
- Remove the last rate for any country the store sells to.
- Write delivery dates, "ships today", or "free delivery" claims the settings do not back.
- Drive the admin with a browser or clicking tool (G5).

## References

- [references/rate-recipes.md](references/rate-recipes.md): read query, rate recipes with mutations, Sidekick prompts, admin paths and verification status.
- [references/shipping-math.md](references/shipping-math.md): threshold, flat-rate blend, tiers, handling fee and package math with worked examples.
- [references/fulfillment-options.md](references/fulfillment-options.md): self-fulfillment, labels, local options, POD and dropshipping apps, checked 2026-12-21.
- [references/sources.md](references/sources.md): every source with its check date.
- [assets/shipping-plan-template.md](assets/shipping-plan-template.md): the plan file.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules.
