# Shopify Flow: files, import and what an agent can do

Checked 2026-12 (research track R6 plus Shopify Help and shopify.dev re-opened 2026-12-20).

## The short version

- There is **no public API to create, edit or turn on a Shopify Flow workflow**. Workflows are built in the Flow app, by Sidekick, from a template, or by importing a `.flow` file ([Flow developer docs](https://shopify.dev/docs/apps/build/flow), checked 2026-12).
- An agent can: plan the workflow, write the exact trigger, conditions and actions, write the Sidekick prompt, write click-by-click steps, and check the result with the merchant.
- An agent cannot: create the workflow through the Admin API, turn it on, or read its run history through a public API.

## Export and import (`.flow` files)

Shopify Flow lets a merchant duplicate workflows, copy workflows between stores, and **export and import workflows** as files ([Managing workflows](https://help.shopify.com/en/manual/shopify-flow/manage/managing-workflows), checked 2026-12; the older import/export page cited in research is [here](https://help.shopify.com/en/manual/shopify-flow/manage/import-export)). Flow also keeps a full version history of each workflow and can test a workflow with real or simulated events.

How the merchant does it (button labels may differ slightly in their admin):
1. Export: in Flow, open the workflow, open the workflow's menu (the "..." or **More actions** button), choose **Export**. A `.flow` file downloads.
2. Import: in Flow's workflow list, choose **Import**, pick the `.flow` file, review the workflow that opens.
3. After import, check every step (triggers from apps that are not installed will not work), confirm the workflow is **off**, then save. Whether imported workflows always arrive turned off was not confirmed: check, and turn it off if needed before saving.

What Seller Starter does with `.flow` files:
- It does **not** hand-write `.flow` files. Shopify does not publish the file format (we found no format spec as of 2026-12), so a generated file could import wrong or fail. Research R6 lists "generate a `.flow` file" as possible, but without a published format we treat it as not reliable.
- It may tell a merchant to export a working workflow as a backup before changing it, or to copy a workflow from one of their own stores to another.
- If the merchant has a `.flow` file from a trusted source (Shopify's template library, an app developer, their own other store), the agent can describe what the workflow should contain so the merchant can check it after import.

## `flowTriggerReceive`: only for app triggers

`flowTriggerReceive(handle, payload)` lets an **app** fire one of its own Flow trigger extensions, which starts any workflow the merchant built on that trigger ([flowTriggerReceive](https://shopify.dev/docs/api/admin-graphql/latest/mutations/flowTriggerReceive), checked 2026-12). It does not create workflows, and it only works for triggers that an installed app defines (apps build trigger, action and template extensions; a custom app's Flow extensions work only on Shopify Plus stores with that app installed, per the [Flow developer docs](https://shopify.dev/docs/apps/build/flow)). Seller Starter is instruction-only and ships no app, so it does not use this mutation.

## Sidekick and the AI Toolkit

- Sidekick builds Flow workflows from a plain-language description inside the admin and is free with every plan ([Sidekick](https://www.shopify.com/sidekick), checked 2026-12 via research R8). This is the fastest route for most merchants: give them the prompt from [flow-library.md](flow-library.md), ask Sidekick to show the workflow before saving, and keep it off.
- Shopify's Fall '26 edition says coding agents with the Shopify AI Toolkit can "build and manage Shopify Flow automations" ([Shopify Editions Fall '26](https://www.shopify.com/editions/fall2026), via research R8). The AI Toolkit docs page we read did not describe how ([AI Toolkit docs](https://shopify.dev/docs/apps/build/ai-toolkit), checked 2026-12). **Unverified**: on surface C, check the toolkit's current Shopify skill for a Flow capability before relying on it, and if it exists, still build the workflow off and get a yes before turning it on.

## What Flow is good for in this skill

- Marketing emails through Shopify Messaging's "send marketing email" action (an app action, not a core Flow action; exact label not verified, check it in the Flow editor), built on the verified triggers listed in [flow-library.md](flow-library.md).
- Tags that drive segments and exit rules (`review-requested`, `cross-sell-sent`, `preorder`, `sunset-no-response`).
- Internal alerts to the merchant (back in stock, out of stock, low inventory).
- Plan note: Flow is available on any paid Shopify plan; some features differ by plan ([Flow developer docs](https://shopify.dev/docs/apps/build/flow), checked 2026-12).

## Checks before the merchant turns a workflow on

1. Trigger is the exact one intended (names in [flow-library.md](flow-library.md)).
2. Marketing actions sit behind a "subscribed to marketing" condition.
3. Repeat-firing triggers (for example **Order fulfilled**, which can run more than once per order) are guarded by a tag check.
4. Waits and timings match what the merchant approved.
5. A test run (real or simulated event) behaved as expected.
6. The merchant said yes to this workflow. Log it in `seller-starter/action-log.md` with the workflow name and how to turn it off.
