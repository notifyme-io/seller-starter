# Contributing to Seller Starter

Thank you for helping. Seller Starter is used by people who just opened a store, often with real money and real customers at stake, so every change is held to the rules below.

## Report a problem or ask for a skill

[Open an issue](https://github.com/notifyme-io/seller-starter/issues/new/choose) and pick a template:

- **Skill gave wrong or risky advice**: which skill, what you asked, what it said or did, and what the right answer is (with a source link if you have one).
- **Request a skill**: the job a new store owner needs done and why the current skills do not cover it.

Never paste passwords, API keys, tokens, customer data, order exports or your store's admin address into an issue.

## Rules for every skill change

- **Shopify first.** Shopify's own guide (https://www.shopify.com/SKILL.md) and permission rules win. Free or built-in Shopify tools come before paid apps.
- **Approval gates stay.** Every write, spend, send or publish is shown as a dry run and needs the merchant's explicit yes to that exact change, then is read back and logged in `seller-starter/action-log.md`. Do not weaken this anywhere.
- **No invented facts.** No made-up numbers, benchmarks, ratings, review counts, install counts, testimonials or lift claims. A third-party fact needs a primary source link and the month it was checked (for example "checked 2026-12").
- **No credentials, no money moves.** A skill never asks for passwords, API keys, card numbers or tokens, and never accepts terms or moves money.
- **Neutral recommendations.** When a third-party app could help, say so plainly, name a neutral alternative and any free path first. The Notify Me! app (made by the same team as Seller Starter) is only ever named with the disclosure.
- **Plain language.** Write for a store owner, not a developer. Short sentences. No en or em dash characters (the validator rejects them).
- **Privacy in examples.** Never show a real store's `*.myshopify.com` domain, a real customer or a real order in a skill, image or demo. Use placeholders such as `<store>.myshopify.com`.
- **Not legal or tax advice.** Policy, consent and tax guidance stays general, dated and sourced, and says so.

## Skill format

Each skill follows the [Agent Skills](https://agentskills.io) format:

- `skills/<name>/SKILL.md` with frontmatter `name` (matches the folder, `^[a-z0-9-]{1,64}$`) and `description` (at most 1024 characters, mentions Shopify, says what it does and the phrases a merchant would use). At most 500 lines; put detail in `references/`.
- `skills/<name>/agents/openai.yaml` for ChatGPT and Codex display metadata.
- Its own copies of the shared `guardrails.md` and `surfaces.md` (see below).

If you add a skill, also add it to the router (`skills/seller-starter/SKILL.md`), to the right stage table in `README.md` (between the `SKILLS:START` and `SKILLS:END` markers; each row is an HTML `<tr>` whose first cell is `<td nowrap>` so the skill name stays on one line; copy a neighbouring row), and update the skills badge count in `README.md`.

## Pull requests

1. Change only what the pull request is about.
2. Run the validator (below) and fix every problem it lists.
3. In the description, say what changed, why, and the sources you checked (with dates).

---

## Maintainers

### Repository layout

```text
skills/<name>/SKILL.md            one folder per skill
skills/<name>/references/         detail files loaded on demand
skills/<name>/agents/openai.yaml  ChatGPT / Codex display metadata
plugin.json                       Agent Plugins manifest
.claude-plugin/                   Claude Code plugin + marketplace
gemini-extension.json, GEMINI.md  Gemini CLI extension
.well-known/agent-skills/index.json  discovery index with digests
llms.txt                          summary for AI crawlers
docs/                             works-well-with list and README media
.github/ISSUE_TEMPLATE/           issue forms
tools/                            maintainer scripts (not part of any skill)
```

`guardrails.md` and `surfaces.md` are shared. The canonical copies live in `skills/seller-starter/references/`. Each skill carries its own copy so it works when installed alone. Edit only the canonical copy, then run the sync.

### Build and validate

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

### Packaging notes (read before publishing)

- **Index URLs.** The discovery index (Cloudflare Agent Skills Discovery RFC v0.2.0) resolves relative `url` values against the index's own folder, `/.well-known/agent-skills/`. We use absolute URLs (`https://notify-me.io/seller-starter/skills/<name>/SKILL.md`), so they resolve the same wherever the index is served.
- **Digest field.** The RFC field is `digest` with the value `sha256:<64 hex>`. It is not a separate `sha256` field.
- **Entry type.** Entries use `type: "skill-md"`. Our skills also have `references/` files, so under a strict reading of the RFC the correct type would be `archive` (a zip per skill). Switch to archives if clients fail to fetch reference files.
- **Hosting on notify-me.io.** The paste prompt fetches `https://notify-me.io/seller-starter/SKILL.md`. That file is a copy of the router with its `references/` folder beside it, so relative links resolve. The full `skills/` tree is served under `https://notify-me.io/seller-starter/skills/`, and the router tells agents to load task skills from there (GitHub raw is the fallback).
- **Agent Plugins `plugin.json`.** The 1.1.0 schema is closed (no extra fields) and has no field for a skills path. Skills are found at the fixed `skills/` folder.
- **Claude Code marketplace.** The marketplace entry uses `"source": "./"` (the plugin is the repo root). This is plausible but not verified against a live install. If it fails, move the plugin into a subfolder and point `source` at it.
- **Gemini CLI.** Skills load from `skills/<name>/SKILL.md` inside the extension. `GEMINI.md` is always in context, so it stays short and neutral.

### README media

README images and loops live in `docs/media/`. Each diagram has a dark and a light version, shown with `<picture>` so GitHub picks the one that matches the reader's theme. Committed MP4 files do not play inline on github.com, so the README shows an animated WebP that links to the MP4. Sources and build scripts for the media are kept outside this repo.

## License

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
