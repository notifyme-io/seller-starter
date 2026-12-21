# Shipping recipes

Each recipe has: when to use it, the Admin GraphQL operation (surfaces A, B fallback, C), a Sidekick prompt (E), the admin path (D), and its verification status.

**Verification status used below.**
- "Shape checked": every field and input name was checked against Shopify's Admin GraphQL reference on 2026-12-21 (API version 2026-10). It was **not** run against a live store. Run R0 first; if a field is rejected, read the error, fix it, and do not guess.
- "Admin only": no API route was checked. Use Sidekick or the admin path.

**Before any write.**
- Run R0 and use the IDs it returns. Never type IDs from memory.
- If `shop.features.marketDrivenShipping` is true, do not use R1 to R4 or R9: those zones and rates are ignored at checkout on such stores. Use the M recipes at the end of this file, or the admin path Markets > the market > Shipping.
- Never write to a profile that an app owns (it does not appear with `merchantOwnedOnly: true`).
- Shopify's reference says to send no more than five location groups in `locationGroupsToUpdate` per request. Keep to one change set per request anyway, so each change can be read back and logged.
- Scopes: delivery profile reads and writes need a `shipping` scope (`read_shipping`, `write_shipping`) or the staff permission to manage delivery settings. Weights (R5) need `write_products`.
- Money amounts are in the store currency from R0 (`currencyCode`). Weight units are from R0 (`weightUnit`).

---

## R0. Read the current setup (no yes needed)

**Run on a live store** (a throwaway preview store, 2026-12-21): this exact query returned the shop fields and the general profile with its zone, rates and an order amount condition. Two lessons from that run are built in: with page sizes of 20 profiles, 25 zones and 25 rates the query cost 1040, above Shopify's limit of 1000 per query, so the sizes are smaller here (page through if there are more); and location names need `read_locations`, so they are in a separate query (R0b). The `features { marketDrivenShipping }` field needs API version 2026-07 or later; if it is rejected, remove it, run the rest, and mark the shipping system as unknown.

```graphql
query ShippingSetupRead {
  shop {
    currencyCode
    weightUnit
    ianaTimezone
    shipsToCountries
    countriesInShippingZones { countryCodes includeRestOfWorld }
    features { marketDrivenShipping }
  }
  deliveryProfiles(first: 5, merchantOwnedOnly: true) {
    nodes {
      id
      name
      default
      productVariantsCount { count }
      locationsWithoutRatesCount
      activeMethodDefinitionsCount
      profileLocationGroups {
        locationGroup { id }
        locationGroupZones(first: 10) {
          nodes {
            zone {
              id
              name
              countries { code { countryCode restOfWorld } provinces { code } }
            }
            methodDefinitions(first: 10) {
              nodes {
                id
                name
                active
                description
                rateProvider {
                  __typename
                  ... on DeliveryRateDefinition { id price { amount currencyCode } }
                }
                methodConditions {
                  id
                  field
                  operator
                  conditionCriteria {
                    __typename
                    ... on MoneyV2 { amount currencyCode }
                    ... on Weight { unit value }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
```

Run it a second time without `merchantOwnedOnly: true` to list app-owned profiles by name only. Do not edit those.

**R0b. Ship-from locations** (needs `read_locations`, or `read_markets_home` per the error text). Run on the preview store on 2026-12-21: schema accepted, location names refused for scope. Use it on B or C:

```graphql
query ShipFrom($profileId: ID!) {
  deliveryProfile(id: $profileId) {
    profileLocationGroups {
      locationGroup { id locations(first: 10) { nodes { id name address { countryCode } } } }
    }
  }
}
```

**Product weights.** Only needed for weight tiers, calculated rates and labels. Run on the preview store on 2026-12-21: worked, and showed every test variant with weight 0, which is the usual state of a new store:

```graphql
query Weights($after: String) {
  productVariants(first: 100, after: $after) {
    pageInfo { hasNextPage endCursor }
    nodes {
      id
      displayName
      product { id }
      inventoryItem { requiresShipping measurement { weight { unit value } } }
    }
  }
}
```

Flag variants with `requiresShipping: true` and weight 0 or empty.

**How to read the result.** A `DeliveryRateDefinition` is a fixed price. Any other `rateProvider` type is a carrier or app rate: leave it alone unless the merchant asks, and change it in the admin. A condition with `field: TOTAL_PRICE` and operator `GREATER_THAN_OR_EQUAL_TO` or `LESS_THAN_OR_EQUAL_TO` is an order amount tier; a `Weight` criterion is a weight tier.

**Free shipping set in the admin shows up as an extra rate.** On the live run, a "Standard" $8 rate with "Offer free shipping" over $70 came back as two method definitions with the same name: the $8 rate, and a $0 rate with a `TOTAL_PRICE >= 70` condition whose IDs contain `?source=RateRangeCondition`. Treat such IDs as read-only: change or remove that free tier in the admin, not with R9.

---

## R1. Add one flat rate to an existing zone

When: a zone has no rate, or the merchant wants one simple price. Shape checked.

```graphql
mutation AddFlatRate($id: ID!, $profile: DeliveryProfileInput!) {
  deliveryProfileUpdate(id: $id, profile: $profile) {
    profile { id name }
    userErrors { field message }
  }
}
```

```json
{
  "id": "<profile id from R0>",
  "profile": {
    "locationGroupsToUpdate": [
      {
        "id": "<location group id from R0>",
        "zonesToUpdate": [
          {
            "id": "<zone id from R0>",
            "methodDefinitionsToCreate": [
              { "name": "Standard shipping", "description": "<real transit time, e.g. from the carrier>", "rateDefinition": { "price": { "amount": 6.00, "currencyCode": "USD" } } }
            ]
          }
        ]
      }
    ]
  }
}
```

Sidekick prompt:
```
In Settings > Shipping and delivery, in the General shipping profile, add a flat shipping rate called "Standard shipping" for $6.00 to the "United States" zone. Do not change any other rate. Show me the change before saving.
```

Admin path: Settings > Shipping and delivery > the profile > the zone > Add shipping option > Rate type Flat.

---

## R2. Flat rate plus free shipping over a threshold T

When: Step 3 picked "flat plus free over T". Shape checked. The admin has an "Offer free shipping" box with a minimum amount on each rate; through the API the same result is two rates with order amount conditions, so the tiers cover every cart total with no gap.

Example: $6 under $60, free at $60 and above (amounts are cart totals after discounts, before taxes).

```json
{
  "id": "<profile id>",
  "profile": {
    "locationGroupsToUpdate": [
      {
        "id": "<location group id>",
        "zonesToUpdate": [
          {
            "id": "<zone id>",
            "methodDefinitionsToCreate": [
              {
                "name": "Standard shipping",
                "rateDefinition": { "price": { "amount": 6.00, "currencyCode": "USD" } },
                "priceConditionsToCreate": [
                  { "criteria": { "amount": 59.99, "currencyCode": "USD" }, "operator": "LESS_THAN_OR_EQUAL_TO" }
                ]
              },
              {
                "name": "Free shipping",
                "rateDefinition": { "price": { "amount": 0, "currencyCode": "USD" } },
                "priceConditionsToCreate": [
                  { "criteria": { "amount": 60.00, "currencyCode": "USD" }, "operator": "GREATER_THAN_OR_EQUAL_TO" }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}
```

Use the R1 mutation text. If the zone already has an unconditional flat rate, the dry run must say what happens to it: usually add a `LESS_THAN_OR_EQUAL_TO` condition to it (through `methodDefinitionsToUpdate` with `priceConditionsToCreate`) instead of adding a second paid rate, or shoppers over T will see both.

Sidekick prompt:
```
In Settings > Shipping and delivery, in the General profile, for the "United States" zone: set "Standard shipping" to $6.00 for orders up to $59.99, and add "Free shipping" at $0 for orders of $60.00 and above. Make sure there is no gap between the tiers and no maximum on the free tier. Show me the change before saving.
```

Admin path: edit the rate, select Offer free shipping, enter 60 as the minimum.

---

## R3. Weight tiers

When: products of very different weights. Every weight must be set first (R5). Shape checked. Leave no maximum on the top tier: an order above the last tier gets a shipping error. The store default package weight is added to the order weight before the tier is picked.

```json
"methodDefinitionsToCreate": [
  { "name": "Standard (up to 1 kg)", "rateDefinition": { "price": { "amount": 5.00, "currencyCode": "USD" } },
    "weightConditionsToCreate": [ { "criteria": { "unit": "KILOGRAMS", "value": 1.0 }, "operator": "LESS_THAN_OR_EQUAL_TO" } ] },
  { "name": "Standard (over 1 kg)", "rateDefinition": { "price": { "amount": 9.00, "currencyCode": "USD" } },
    "weightConditionsToCreate": [ { "criteria": { "unit": "KILOGRAMS", "value": 1.0 }, "operator": "GREATER_THAN_OR_EQUAL_TO" } ] }
]
```

Both tiers include exactly 1 kg, so an order of exactly 1 kg sees both rates. A small overlap is safe; a gap (for example 1.0 and 1.001) blocks checkout for orders in between. The prices above are placeholders: use the merchant's S per weight band. Units: `GRAMS`, `KILOGRAMS`, `OUNCES`, `POUNDS`.

---

## R4. New zone, or a custom profile

**New zone in an existing profile** (shape checked): use `zonesToCreate` inside `locationGroupsToUpdate`, with `countries: [{ "code": "CA", "includeAllProvinces": true }]` and its `methodDefinitionsToCreate`. A country can be in only one zone per location group: remove it from the old zone first (in the same dry run). The country must also be in an active market, which this skill does not change: the merchant adds it in Markets (Shopify admin, Markets > the market).

**Custom profile** for some products (shape checked):

```graphql
mutation CreateProfile($profile: DeliveryProfileInput!) {
  deliveryProfileCreate(profile: $profile) {
    profile { id name }
    userErrors { field message }
  }
}
```

```json
{
  "profile": {
    "name": "Large items",
    "variantsToAssociate": ["<variant ids from the Weights query>"],
    "locationGroupsToCreate": [
      {
        "locations": ["<location id from R0>"],
        "zonesToCreate": [
          { "name": "United States", "countries": [{ "code": "US", "includeAllProvinces": true }],
            "methodDefinitionsToCreate": [ { "name": "Large item shipping", "rateDefinition": { "price": { "amount": 15.00, "currencyCode": "USD" } } } ] }
        ]
      }
    ]
  }
}
```

Every country the store sells to needs a zone in the new profile too, or those products cannot be bought there. Associating a variant moves it out of its old profile, including an app's profile: list them in the dry run. `variantsToDissociate` moves them back to the general profile (the undo).

---

## R5. Set product weights

When: weights are missing or wrong. Needs `write_products`. Shape checked. One product per call; list every variant, old and new weight, in the dry run.

```graphql
mutation SetWeights($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkUpdate(productId: $productId, variants: $variants) {
    productVariants { id inventoryItem { measurement { weight { unit value } } } }
    userErrors { field message }
  }
}
```

```json
{
  "productId": "<product id>",
  "variants": [
    { "id": "<variant id>", "inventoryItem": { "measurement": { "weight": { "unit": "GRAMS", "value": 450 } } } }
  ]
}
```

Packages (store default package, custom packages, packages per variant): admin only, Settings > Shipping and delivery > Packages.

---

## R6. Local delivery and pickup in store

Admin only. Sidekick prompt:
```
In Settings > Shipping and delivery, turn on local delivery for my "<location name>" location: deliver within <n> km / miles (or these postal codes: <list>), price <amount>, minimum order <amount or none>, and this delivery note: "<text>". Show me the settings before saving.
```
```
In Settings > Shipping and delivery, turn on pickup in store for my "<location name>" location with "Usually ready in <time>" and these pickup instructions: "<text>". Make sure this location also has a shipping zone. Show me the settings before saving.
```

---

## R7. Carrier-calculated rates and handling fees

Admin only. The merchant picks the carrier and services and, for their own carrier account, connects it in Shopify's screens (never share logins in chat). Admin path: Settings > Shipping and delivery > the profile > the zone > Add shipping option > Rate type "Carrier or app calculated" > Choose carrier and apps; Handling fee for a percent and fixed markup. Keep a flat rate in the same zone (R1) if checkout must never fail.

Sidekick prompt:
```
In Settings > Shipping and delivery, for the "<zone>" zone in the General profile, add carrier-calculated rates from <carrier> with these services: <list>. Add a handling fee of <x>% plus <amount>. Keep my existing flat rate. Show me the change before saving.
```

---

## R8. Fulfillment time and delivery dates

Admin only. Admin path: Settings > Shipping and delivery > Delivery estimates: choose Manual (or Automated if eligible), then the fulfillment time. Transit times are set on each flat rate (Transit time drop-down).

```
In Settings > Shipping and delivery > Delivery estimates, set my fulfillment time to <option> and turn on <manual | automated> delivery dates. Then show me the transit time on each of my flat rates so I can check them.
```

---

## R9. Change or remove a rate

Shape checked. Change a price: `methodDefinitionsToUpdate: [{ "id": "<method definition id>", "rateDefinition": { "id": "<rate definition id>", "price": { "amount": 7.00, "currencyCode": "USD" } } }]` inside the zone in `zonesToUpdate`. Remove a rate: `methodDefinitionsToDelete: ["<method definition id>"]` at the profile level. Before a removal, confirm another rate still covers every cart in that zone. The undo for a removal is R1 or R2 with the old values from R0, so copy them into the log first.

---

## Stores on shipping options by market (M recipes)

Use these only when R0 shows `marketDrivenShipping: true`. Shopify calls this system early access and moves stores to it gradually (checked 2026-12-21). Rates live on each market. A rate can be limited to collections ("Applies to") and ship-from locations ("Ships from"). Within one shipping option, only the highest matching rate is charged. Needs `read_markets` for reads and `read_markets` plus `write_markets` for writes, and API version 2026-07 or later. Staff need the Markets permission.

### M0. Read market shipping options (no yes needed)

Schema accepted by the Shopify MCP on 2026-12-21; the read itself was refused on the preview store (`read_markets`), so it has not returned live data yet. Note that carrier-calculated options have no `name` field.

```graphql
query MarketShippingRead {
  markets(first: 10) {
    nodes {
      id
      name
      status
      delivery {
        shipping {
          isEnabled
          optionDefinitionsCount { count }
          optionDefinitions(first: 10) {
            nodes {
              __typename
              id
              isActive
              currency
              description
              freeDeliveryMinimumValue { amount currencyCode }
              ... on DeliveryFlatRateOptionDefinition { name }
              ... on DeliveryValueBasedOptionDefinition { name }
              ... on DeliveryWeightBasedOptionDefinition { name }
            }
          }
        }
      }
    }
  }
}
```

`shipping: null` means the market inherits shipping from its parent market. A market with `isEnabled: false` shows no shipping options at checkout. Read the parent before changing a child, and change the parent when the same rates should apply to all its children.

### M1. Flat rate with free shipping over T, for one market

Shape checked against the schema (`marketUpdate` > `MarketUpdateInput.delivery` > `ShippingConfigurationUpdateInput`), not run. Free shipping over a minimum is a field on the option (`freeDeliveryMinimumValue`), the same as the admin's "Offer free shipping" box.

```graphql
mutation MarketShipping($id: ID!, $input: MarketUpdateInput!) {
  marketUpdate(id: $id, input: $input) {
    market { id name }
    userErrors { field message code }
  }
}
```

```json
{
  "id": "<market id from M0>",
  "input": {
    "delivery": {
      "shipping": {
        "optionDefinitionsToCreate": [
          {
            "flatRate": {
              "name": "Standard shipping",
              "currency": "USD",
              "description": "<real delivery details, e.g. Tracked shipping>",
              "freeDeliveryMinimumValue": { "amount": "60.00", "currencyCode": "USD" },
              "rateGroups": [ { "rate": { "price": { "amount": "6.00", "currencyCode": "USD" } } } ]
            }
          }
        ]
      }
    }
  }
}
```

Other option types use the same place: `valueBased` (order amount ranges with `minValue`, `maxValue`, `price`; leave `maxValue` empty on the top range), `weightBased` (`minWeight`, `maxWeight`, `price`; one rate per option) and `carrierCalculated` (needs a `carrierServiceId`; set it up in the admin instead). To limit a rate to some products or locations, its rate group takes `conditions` with `collectionsToAdd` or `originLocationsToAdd`. Transit times exist as `transitTimeMinSeconds` and `transitTimeMaxSeconds`; set them in the admin (in business days) unless you have checked how seconds map to business days.

To change or remove an option, use `optionDefinitionsToUpdate` (one of `flatRate`, `valueBased`, `weightBased`, `carrierCalculated`, each with the option `id`) or `optionDefinitionsToDelete`. Copy the old values from M0 into the log first; that is the undo.

Sidekick prompt:
```
In Markets, open my "<market name>" market, click Shipping, and add a shipping option called "Standard shipping": flat rate $6.00, with Offer free shipping for orders of $60.00 or more. Do not change other options. Show me the change before saving.
```

Admin path: Markets > the market > Shipping > Add shipping option.
