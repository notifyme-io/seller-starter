# Regulated and age-restricted products

**Not legal advice.** **Checked 2026-12** (sources read 2026-12-21). Re-check due **2027-06**. This file helps the assistant notice products that need extra checks and ask the right questions. It does not decide whether a product is legal to sell anywhere. Most rules here are national and change often; most sources below could not be read in full and are marked.

## What Shopify expects

Shopify's Acceptable Use Policy is principle-based: the merchant is responsible for following the rules of the platform, its partners and the law, and is expected to understand the rules of each market they choose to sell in. It does not allow products that facilitate intentional self-harm, and Payment Terms and the terms of other add-on products can also apply ([Shopify AUP](https://www.shopify.com/legal/aup), checked 2026-12). Shopify Payments and other payment providers have their own restricted-business lists: we could not load a current list, so tell the merchant to check the Shopify Payments terms for their country before selling the categories below.

## How to flag

Read product titles, types, tags, descriptions and vendor names (surfaces A to C), or the public catalog (D). Flag a product when it matches a category below or makes a health, safety or performance claim. Show the merchant the list with the reason per product. Do not change, hide or unpublish anything from this step.

## Categories and questions

| Category | Ask the merchant | Typical extra rules to check (verify before relying on this) |
|---|---|---|
| Food supplements, vitamins, sports nutrition | Ingredients and doses? Claims on the page? Registered or notified where required? | Health claims are tightly limited in the EU, UK and US; labelling and notification rules per country |
| Food and drink | Allergens, use-by dates, storage, licence or registration as a food business? | Allergen and labelling rules; perishable goods are excluded from the EU 14-day withdrawal right ([Your Europe](https://europa.eu/youreurope/citizens/consumers/shopping/returns/index_en.htm), checked 2026-12) |
| Cosmetics and skin care | Ingredient list, responsible person in the EU or UK, safety assessment? | EU and UK cosmetics regulations; claims such as "cures acne" or "anti-ageing results in 7 days" |
| Alcohol | Licence to sell and to ship to each destination? | Age checks at sale and delivery; shipping bans by state or country |
| Tobacco, vapes, nicotine | Licence? Destination rules? | Age checks; many countries and US states restrict online sale or shipping |
| CBD and hemp | Product type and THC content? Destinations? | Rules differ sharply by country and US state; payment providers often restrict |
| Knives, weapons, self-defence items | Which items and where shipped? | Age checks and destination bans |
| Medical devices and health products | Is anything sold for diagnosing, treating or preventing a condition? | Device registration; never make medical claims without approval |
| Children's products and toys | Age grading, safety testing and marks? | Toy and child-product safety rules; small-parts warnings |
| Electrical and battery goods | Certification marks, battery type, plug type? | Safety marking per market; lithium battery shipping limits |
| Products sold into the EU (any category) | Manufacturer name and address, EU responsible person, product identifiers, warnings and safety information on the listing? | The EU General Product Safety Regulation (EU) 2023/988, applying from 13 December 2024, requires distance sellers to show these details ([EUR-Lex](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R0988), not loaded: verify before relying on this) |
| Products sold into California | Does any product contain a chemical on the Proposition 65 list? | Proposition 65 warnings ([p65warnings.ca.gov](https://www.p65warnings.ca.gov/), not loaded: verify before relying on this) |

The same policy says the platform does not support uploading Protected Health Information (as defined under the US HIPAA law). So do not add health-condition questions to checkout, forms or order notes, and do not store such details in customer notes or metafields.

## Age-restricted products

1. Tell the merchant an age check may be required at sale, at delivery, or both, depending on the product and destination (verify locally).
2. Suggest searching the Shopify App Store for an age verification app. Before any install, say its price and what data it collects, and get a yes (G2 in [guardrails.md](guardrails.md)).
3. Say plainly that a "click to confirm you are over 18" popup may not meet laws that need real age verification (verify before relying on this).
4. Check that shipping settings do not offer delivery to places the merchant cannot legally ship to. Changing shipping zones is the merchant's job in Settings > Shipping and delivery.

## Claims and warnings

- **Hold** health, cure, disease, weight-loss, appearance-change, "clinically proven", "safe for children" and "non-toxic" claims (G7). List each claim with the product and the exact text. Do not soften them into new claims; the merchant and an expert decide.
- **Warnings** (allergens, choking hazard, Proposition 65, battery, age): draft them as "needs expert check" text. The merchant publishes after an expert or the manufacturer confirms. One yes per product or per shared warning block.
- **Do not invent** certifications, test results, ingredient amounts, licences or approvals. If the merchant has them, ask for the document name and date, and only then mention them.

## Report rows

For each flagged product, add a row to `seller-starter/compliance-check.md`: product, category, reason flagged, questions open, claims held, source to check, status (Held, Needs expert, OK after merchant confirmation).
