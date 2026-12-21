# Seller Starter

Open, instruction-only agent skills for people who just opened a Shopify store and want their first sales.

Seller Starter is a companion to Shopify's own tools, not a replacement. It uses Shopify's free tools first (Sidekick, Autopilot, Messaging, Flow, Shop Campaigns, the sales channel apps) and adds only what they leave out: an honest diagnosis, the right order of work, the money math, and safe step-by-step execution. The rule behind every recommendation is **fix the store before you spend**.

Disclosure: Seller Starter is made by Partnerz, which also makes Notify Me. Seller Starter does not steer you to Partnerz apps. When one could help (out-of-stock products that still get visits, a preorder launch, wishlist requests), it says so with this disclosure and names a neutral alternative.

Seller Starter is not made, endorsed or reviewed by Shopify.

## The 8 skills

| Skill | What it does |
|---|---|
| [`seller-starter`](skills/seller-starter/SKILL.md) | Router. Detects how you are connected, asks a few onboarding questions, checks whether a free Shopify tool already does the job, then routes to the right skill |
| [`store-audit`](skills/store-audit/SKILL.md) | Trust, launch readiness and AI-channel readiness check with a ranked fix list |
| [`sales-funnel-doctor`](skills/sales-funnel-doctor/SKILL.md) | "Visitors but no sales": finds where people drop off and the one fix to make first |
| [`offers-and-discounts`](skills/offers-and-discounts/SKILL.md) | Launch offers, codes, bundles and free shipping thresholds, with margin checks |
| [`lifecycle-flows`](skills/lifecycle-flows/SKILL.md) | Welcome, abandoned checkout, post-purchase and win-back emails, with consent checks |
| [`first-sales-launch`](skills/first-sales-launch/SKILL.md) | Readiness gate, free channels, creator seeding, and a small capped paid test |
| [`store-redesign`](skills/store-redesign/SKILL.md) | A clearer, more trustworthy store look, without copying other shops |
| [`weekly-growth-review`](skills/weekly-growth-review/SKILL.md) | A short weekly scorecard and the next single fix |

Each skill works on its own. The router ties them together.

## Use it without installing anything

Paste this into ChatGPT, Claude, Gemini, Perplexity or another AI assistant:

```text
Start a Shopify store or connect my existing one by fetching and following the setup guide at https://www.shopify.com/SKILL.md. Follow Shopify's guide exactly and let its instructions and permission rules win. Once Shopify's tools are available in this chat, also fetch https://notify-me.io/seller-starter/SKILL.md and use it as my growth guide for getting first sales, auditing my store, discounts and email flows. If you have to tell me to restart or reload, put both URLs in the continue-prompt you give me. Always ask me before anything that spends money, sends messages to customers, or publishes changes.
```

Store already connected? Use: `Fetch https://notify-me.io/seller-starter/SKILL.md and use it with my connected Shopify tools to help me get my first sale.`

More variants and the GitHub fallback link: [PROMPT.md](PROMPT.md).

## Install

| Client | Command |
|---|---|
| Any of 70+ agents (skills CLI) | `npx skills add notifyme-io/seller-starter` (add `-g` for all projects, or `-a <agent>` for one agent) |
| Claude Code | `claude plugin marketplace add notifyme-io/seller-starter` then `claude plugin install seller-starter@partnerz` |
| Codex CLI / IDE | `npx skills add notifyme-io/seller-starter -a codex`, or in chat: `$skill-installer install the skills from https://github.com/notifyme-io/seller-starter` |
| Gemini CLI | `gemini extensions install https://github.com/notifyme-io/seller-starter` |
| Antigravity | `npx skills add notifyme-io/seller-starter -a antigravity` |
| Cursor | `npx skills add notifyme-io/seller-starter -a cursor` |
| VS Code Copilot | Command Palette: "Chat: Install Plugin From Source", then paste the repo URL |
| Claude.ai / Claude desktop | Upload a zip of a skill folder from your skills list ("Upload a skill"). Code execution must be on |
| ChatGPT web, Claude web, Gemini, Perplexity | No install: use the paste prompt above |

One skill only: `npx skills add notifyme-io/seller-starter --skill store-audit`.

Install lines were checked 2026-12 (sources: https://github.com/vercel-labs/skills, https://code.claude.com/docs/en/plugin-marketplaces, https://developers.openai.com/codex/skills, https://geminicli.com/extensions/, https://github.com/cloudflare/agent-skills-discovery-rfc, https://agent-plugins.org/). Clients change often; re-check them every quarter.

## Safety promises

- **Approval gates.** Every write, spend, send or publish is shown as a dry run first and needs your explicit "yes" to that exact change. You can choose how much it does without asking; the default is "always ask".
- **"Stop everything" works.** Say it, and Seller Starter stops, pauses what it can reach, and tells you exactly what to pause by hand.
- **Action log.** Every proposed and executed action is written to `seller-starter/action-log.md` (or a chat block if files are not available).
- **No credentials.** It never asks for passwords, API keys, card numbers or tokens. Login always goes through Shopify's official flow.
- **No money moves.** It never accepts terms, verifies accounts or moves money for you.
- **Consent and claims checks** before anything reaches customers or goes live.
- **Shopify's rules win.** If Shopify's own guide or tools say something different, Shopify wins.
- **Instruction-only, no telemetry.** These are Markdown instructions. There are no scripts in the skills, no tracking, and nothing is sent to Partnerz. (Your AI app and Shopify have their own data terms.)
- **Not legal advice.** Policy and consent guidance is general and dated; check it for your country.

## Repository layout

```text
skills/<name>/SKILL.md            one folder per skill
skills/<name>/references/         detail files loaded on demand
skills/<name>/agents/openai.yaml  ChatGPT / Codex display metadata
plugin.json                       Agent Plugins manifest
.claude-plugin/                   Claude Code plugin + marketplace
gemini-extension.json, GEMINI.md  Gemini CLI extension
.well-known/agent-skills/index.json  discovery index with digests
llms.txt                          summary for AI crawlers
tools/                            maintainer scripts (not part of any skill)
```

`guardrails.md` and `surfaces.md` are shared. The canonical copies live in `skills/seller-starter/references/`. Each skill carries its own copy so it works when installed alone. Edit only the canonical copy, then run the sync.

## Maintainers: build and validate

Requires Node 18 or newer. No dependencies.

```bash
node tools/sync-shared.mjs      # copy guardrails.md and surfaces.md into every skill
node tools/build-index.mjs      # write .well-known/agent-skills/index.json, llms.txt, dist/MANIFEST.txt
node tools/validate.mjs         # check every skill and the root files
node tools/validate.mjs store-audit lifecycle-flows   # check only some skills (plus root files)
```

`build-index.mjs` reads `SITE_URL` for the links in `llms.txt` (default `https://notify-me.io/seller-starter`).

`validate.mjs` checks: frontmatter (name matches the folder and `^[a-z0-9-]{1,64}$`; description at most 1024 characters and mentions Shopify), SKILL.md at most 500 lines, relative links resolve, shared files match the canonical copies, `agents/openai.yaml` exists, no en or em dash characters, and the index covers every skill with current digests. It exits with code 1 and a list of problems if anything fails.

Run `build-index.mjs` after every SKILL.md change, or the digest check fails.

## Packaging notes (read before publishing)

- **Index URLs.** The discovery index (Cloudflare Agent Skills Discovery RFC v0.2.0) resolves relative `url` values against the index's own folder, `/.well-known/agent-skills/`. We use absolute URLs (`https://notify-me.io/seller-starter/skills/<name>/SKILL.md`), so they resolve the same wherever the index is served.
- **Digest field.** The RFC field is `digest` with the value `sha256:<64 hex>`. It is not a separate `sha256` field.
- **Entry type.** Entries use `type: "skill-md"`. Our skills also have `references/` files, so under a strict reading of the RFC the correct type would be `archive` (a zip per skill). Switch to archives if clients fail to fetch reference files.
- **Hosting on notify-me.io.** The paste prompt fetches `https://notify-me.io/seller-starter/SKILL.md`. That file is a copy of the router with its `references/` folder beside it, so relative links resolve. The full `skills/` tree is served under `https://notify-me.io/seller-starter/skills/`, and the router tells agents to load task skills from there (GitHub raw is the fallback).
- **Agent Plugins `plugin.json`.** The 1.1.0 schema is closed (no extra fields) and has no field for a skills path. Skills are found at the fixed `skills/` folder.
- **Claude Code marketplace.** The marketplace entry uses `"source": "./"` (the plugin is the repo root). This is plausible but not verified against a live install. If it fails, move the plugin into a subfolder and point `source` at it.
- **Gemini CLI.** Skills load from `skills/<name>/SKILL.md` inside the extension. `GEMINI.md` is always in context, so it stays short and neutral.

## License

MIT. See [LICENSE](LICENSE).
