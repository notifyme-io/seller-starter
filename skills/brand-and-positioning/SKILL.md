---
name: brand-and-positioning
description: Brand basics for a new Shopify store, built only from the merchant's real answers. Works out who the store is for, the one problem it solves and why someone would buy here instead of Amazon, Etsy or a big brand, then writes a positioning statement, checks a store name and tagline (spelling, domain, social handles, and links to official trademark searches, not legal advice), writes a short brand voice guide, records colors, fonts and logo status as a handoff for store-redesign, and drafts an About page and founder story with no invented facts, people, numbers or claims. Saves it all to one brand file other skills reuse. Use when a merchant says "help me with my brand", "who is my target customer", "what makes my store different", "write a positioning statement", "is this store name taken", "check my brand name", "give me a tagline or slogan", "what tone should my store use", "write my About page", "write our story" or "my store has no personality". Creates or publishes a page only after an explicit yes.
license: MIT
---

# Brand and positioning

This skill gives a new store the brand basics that every later step leans on: who it is for, the one problem it solves, a positioning statement, a checked name and tagline, a voice guide, a visual handoff, and a true About page. Shopify already offers free help with parts of this (a business name generator, a slogan maker, a logo maker, Sidekick for page text, and the Brand assets settings). What this skill adds is the questions, the honesty, the checks and one brand file that the rest of Seller Starter reuses.

The rule behind it: **a brand is a set of true promises, said the same way everywhere.** Nothing here is invented. If the merchant has not told you a fact, it does not go into any copy.

Plain words used here:

- **Positioning**: the one sentence that says who the store is for, what problem it solves, and why buy here instead of the obvious alternative.
- **Proof point**: a fact the merchant can show that backs a promise (how it is made, a guarantee they actually offer, where it ships from).
- **Voice**: how the store sounds in writing (friendly or formal, short or detailed).
- **Trademark**: a name, logo or slogan that tells shoppers who a product comes from. Another business may already own rights to a name, even one you like.
- **Brand assets**: Shopify's settings for logo, colors, slogan and short description, which some themes, channels and apps reuse.

## Guardrails (always on)

Full rules: [references/guardrails.md](references/guardrails.md). The ones that matter most here:

- **G7 No invented facts or claims.** Never invent a founder, a team, a backstory, a year founded, customer numbers, awards, press, reviews or "as seen in" lines. Never add "handmade", "family-owned", "eco-friendly", "sustainable", "Made in USA", "organic", "cruelty-free", "small business" or health claims unless the merchant said it and can back it. Details: [references/about-page.md](references/about-page.md), section 4.
- **G1 and G2 Draft first, explicit yes.** Every piece of copy is shown in full in chat first. Creating a page, publishing it, and adding it to a menu each need their own yes.
- **G9 No copying.** Never reuse another brand's name, tagline, About text or story structure word for word. Competitor pages are for learning what is already said, never for copying.
- **Not legal advice (G11).** Trademark and claims guidance here is general, dated 2026-12, and is not a legal opinion. A search that finds nothing does not mean a name is free to use.
- **G4 Log** every page created, changed or published in `seller-starter/action-log.md` (or a chat block).
- Never ask for passwords, API keys or tokens.

**Stop command.** If the merchant says "stop everything": create and publish nothing, list any page this session created or changed with its status, and say how to hide it (Online Store > Pages, set it to hidden). Hide it yourself only after a yes.

## Step 0: Surface and starting point

Detect the surface with [references/surfaces.md](references/surfaces.md) and say in one sentence what you can do. For this skill:

| Surface | Read | Write |
|---|---|---|
| A. Preview store (Shopify MCP) | Shop name, pages, menus, products (`graphql_query`) | Create and update the About page (`pageCreate`, `pageUpdate`) and the footer link (`menuUpdate`) after a yes |
| B. Hosted connector | Products through named actions; pages and menus through the raw Admin API fallback | Page and menu through the fallback, a confirmation each time; else hand to Sidekick |
| C. AI Toolkit | `shopify store execute` (scopes `read_online_store_pages`, `read_online_store_navigation`, `read_products`) | Same with `write_online_store_pages`, `write_online_store_navigation` and `--allow-mutations` for an approved change |
| D. No Shopify tools | Public pages only (`/pages/about`, home page, product pages) | None. Give the text, a Sidekick prompt and the admin path |
| E. Sidekick | Always available | Sidekick writes and creates pages in the merchant's admin |

Brand assets (logo, colors, slogan, short description) are set by the merchant in **Settings > General > Brand assets > Manage** (Shopify Help, checked 2026-12). We found no Admin API write for them, so treat them as a merchant step with exact values from this skill.

Then read what already exists before asking anything:

1. `seller-starter/profile.md` (what they sell, why buy here, audience, price) and `seller-starter/brand.md` if a past session made one.
2. Any `seller-starter/` output from `niche-and-product-validation` or `competitor-research`.
3. On A, B or C: shop name, products (titles, descriptions, price range), existing pages (look for "about", "our story") and the footer menu. On D: the home page and `/pages/about`.

Tell the merchant what you found in two or three lines, then ask only what is missing.

## Step 1: Intake (at most 3 questions at a time)

Ask in plain words. Skip anything already answered. Accept "I don't know" and write "unknown" in the brand file; never fill the gap with a guess.

First batch (needed for positioning):

1. "Who is this for? Picture one real buyer: who are they, and what are they doing when they need your product?"
2. "What problem does it solve for them, or what do they want to feel? Say it the way they would say it."
3. "Why would they buy it from you instead of Amazon, Etsy, a supermarket or a big brand? What can you show that backs that up?"

Second batch (only when you reach names, voice or the About page): the store name and whether it is final; the countries they sell to; who runs the store and why they started it (see the About page questions in [references/about-page.md](references/about-page.md)).

More question options and how to turn vague answers into usable ones: [references/positioning.md](references/positioning.md), section 1.

## Step 2: Who it is for, the one problem, and positioning

Follow [references/positioning.md](references/positioning.md). In short:

1. **One main buyer.** Write a one-paragraph buyer sketch from the merchant's answers. A real, narrow buyer ("people who cook every night in small apartments") beats "everyone". A store can serve more people later; the words on the store speak to one.
2. **One problem.** In the buyer's words, not marketing words. If the merchant lists five problems, ask which one the product solves best and park the rest.
3. **The alternative.** Name what the buyer does today instead (the default choice). Positioning is always against that.
4. **Proof points.** List only facts the merchant can show, each with where it comes from ("merchant says", "product spec", "policy page").
5. **Positioning statement.** Fill the template and show two or three versions:

   ```text
   For <buyer> who <problem or want>, <store name> is the <category> that <main benefit>.
   Unlike <the usual alternative>, we <proof point the merchant can back>.
   ```

6. **Honest check.** Score the "why buy here" answer as clear, weak or missing, with the reason. If it is weak or missing, say so kindly and plainly, offer the options in [references/positioning.md](references/positioning.md) section 5 (narrow the buyer, add a real service or guarantee, a true story, bundle, or re-check the product with `niche-and-product-validation`), and suggest `competitor-research` to see what rivals already promise. Do not cover a missing reason with adjectives.

Ask the merchant to pick or edit one statement. It is internal: it guides copy, it is not a slogan to paste on the home page.

## Step 3: Name check

Only when the merchant has a name, is choosing one, or asks. If they need ideas, Shopify's free Business Name Generator (https://www.shopify.com/tools/business-name-generator) suggests names and checks domain availability; its own page says the results are AI-generated and must be reviewed. Then run the checks in [references/name-and-tagline-checks.md](references/name-and-tagline-checks.md):

1. **Say and spell test.** Easy to say out loud, spell after hearing it, and type on a phone. No confusing look-alikes.
2. **Fit.** Not so narrow it blocks the next product line, not so generic nobody can find it.
3. **Domain and handles.** The merchant checks the domain (Shopify admin: Settings > Domains, or any registrar) and the social handles they plan to use. Buying a domain is the merchant's step (G5).
4. **Trademark search.** Give the official search links for each country they sell to, and how to search (exact name, sound-alikes, spelling variants, related goods). Report what the merchant or you found as "no obvious conflict found in <database> on <date>", never as "the name is free" or "you can use it".
5. **Web and marketplace search.** A name can be in use without being registered. Search the web, Amazon, Etsy and social platforms for the same or a similar name selling related products.
6. **Verdict.** Green (no obvious conflict found), amber (similar names in related goods: think again or ask a trademark professional) or red (same or very similar name selling similar goods: pick another). For amber and red, and before paying for a logo, packaging or a trademark filing, suggest a trademark attorney or the national office's guidance.

Record every search (where, when, what was searched, what came back) in the brand file.

## Step 4: Tagline and short description

Write three tagline options from the chosen positioning statement, each with a one-line reason. Then check each with [references/name-and-tagline-checks.md](references/name-and-tagline-checks.md), section 4:

- 80 characters or fewer, so it fits Shopify's Brand assets slogan field (Shopify Help, checked 2026-12). Shorter is usually better.
- Says something true and specific about the benefit or the buyer; no claim the merchant cannot back (G7).
- Not a famous slogan, a competitor's line or a near copy of one (search it in quotes before using it).
- Reads well on its own, without the logo.

Also write a short brand description of 150 characters or fewer for the Brand assets description field (used in bios and listings).

Shopify's free Slogan Maker (https://www.shopify.com/tools/slogan-maker) can add raw ideas; run the same checks on anything it suggests.

## Step 5: Brand voice guide

Write a one-page voice guide with [references/voice-guide.md](references/voice-guide.md):

- Three or four voice traits, each as "this, not that" ("warm, not gushing").
- Person and form: "we" and "you", contractions or not, reading level, emoji policy, how prices and offers are phrased.
- Words to use (the buyer's own words from Step 1) and words to avoid (claims the store cannot back, jargon, hype).
- Sample lines written fresh for this store: home page headline, product description opener, add to cart area note, sold-out note, welcome email subject, support reply opener.

Base the voice on how the merchant talks and who the buyer is, not on a brand they admire. Other skills (`product-page-optimizer`, `lifecycle-flows`, `email-campaigns`, `social-content-engine`, `customer-support-setup`) should read this guide before writing copy.

## Step 6: Colors, fonts and logo handoff to store-redesign

This skill records brand decisions; it does not edit the theme. Fill the "Visual handoff" section of the brand file with [references/voice-guide.md](references/voice-guide.md), section 5:

- **Logo status:** has one (file type, who made it, owned by the merchant: yes or no), needs one, or text-only for now. Shopify's free Logo Maker (https://www.shopify.com/tools/logo-maker) is fine for a first text logo; a logo should still pass the trademark check in Step 3.
- **Colors the merchant already owns** (from packaging, a logo, labels) with hex values, or two to three starting colors chosen from the buyer and the feeling, each with a role (background, text, accent, button). Check text pairs for contrast (4.5:1 body text, 3:1 large text and buttons); the formula is in the same section.
- **Type direction** by classification (for example "a warm old-style serif for headings, a plain sans for body"), with candidate Shopify font library families marked "verify".
- **Photo style** in words, and **feeling in the first three seconds** in three words.
- **Never look like:** any brand the merchant must not resemble.

Then tell the merchant: "When you want the store to look like this, `store-redesign` uses this handoff as your own brand assets, so it can match them faithfully." Give the merchant the exact Brand assets values to enter (logo, primary and contrasting colors, slogan, short description). Secondary brand colors are not available on the Starter plan (Shopify Help, checked 2026-12).

## Step 7: About page and founder story

Follow [references/about-page.md](references/about-page.md). In short:

1. **Ask the About questions** (at most 3 at a time): who runs the store (first name or "we", their choice), where it is based or ships from, why they started it, how the product is made, chosen or sourced, what they promise buyers, and what they are comfortable sharing. Ask whether they want a personal founder story or a short company-voice page. Both are fine.
2. **Draft only from their answers.** Every sentence must trace to something the merchant said or something on the store (a policy, a product spec). Missing facts become visible gaps like `[ask: where do you ship from?]`, never filler. For a dropshipped or sourced product, say what is true ("we choose and test every product we sell" only if they do).
3. **Claims check** with section 4 of the reference before showing the draft. Hold health, environmental, origin ("Made in USA") and "free" claims for the merchant to confirm with proof.
4. **Show the full draft** with a list of every fact used and its source, then ask for edits.
5. **Create on a yes.** Show the exact change first: page title, handle (`about`, or `our-story`), body, and "hidden until you say publish". On A or C create it with `pageCreate` and `isPublished: false`, read it back, log it. On B use the raw Admin API fallback with a confirmation. On D and E hand over the text with the Sidekick prompt and admin path (Online Store > Pages > Add page) from the reference.
6. **Publish and link with a separate yes each.** Publishing uses `pageUpdate` with `isPublished: true`. Adding it to the footer menu uses `menuUpdate`, which deletes every existing item you leave out, so read the menu first and send every current item back with its `id` (shopify.dev, checked 2026-12). If anything is unclear, hand the menu step to the merchant (Content > Menus, open the footer menu and add the page; Shopify Help, Menus and links, checked 2026-12).

If an About page already exists, show what you would change and why, as old text and new text, and keep anything true the merchant wrote.

## Step 8: Save, log and hand off

Save the brand file to `seller-starter/brand.md` using [assets/brand.md.template](assets/brand.md.template), or as a chat block the merchant can save. Show it in plain language and ask the merchant to approve it; record the approval in its approval table. Update `seller-starter/profile.md` ("Why buy here" and the buyer) with the approved wording, and append every executed store change to the action log.

End with **one next action**, usually one of:

- `store-redesign`, if the store's look does not match the brand yet.
- `product-page-optimizer`, to rewrite product pages in the new voice and with the proof points.
- `store-audit`, to confirm the About page and contact details now pass the trust checks.
- `competitor-research` or `niche-and-product-validation`, if the "why buy here" check came back weak or missing.
- `policies-and-compliance`, if the About page promises something (returns, shipping times, guarantees) that the store's policies do not say yet.
- `product-photos` or `social-content-engine`, to carry the visual handoff and voice into photos and posts.

Never claim that a brand, name or tagline will increase sales.

## References

- [references/positioning.md](references/positioning.md): intake prompts, buyer sketch, the one problem, positioning templates, the honest check and what to do when the reason to buy is weak.
- [references/name-and-tagline-checks.md](references/name-and-tagline-checks.md): name tests, official trademark search links by country, how to search and report results, tagline and description checks. Not legal advice.
- [references/voice-guide.md](references/voice-guide.md): voice guide format, sample lines, and the visual handoff with the contrast formula.
- [references/about-page.md](references/about-page.md): About page questions, structures, the no-invention rule, claims check, page creation per surface and the Sidekick prompt.
- [assets/brand.md.template](assets/brand.md.template): the brand file format.
- [references/guardrails.md](references/guardrails.md) and [references/surfaces.md](references/surfaces.md): shared Seller Starter rules and surface capabilities.
