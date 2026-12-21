<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/brand/hero-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/brand/hero-light.svg">
    <img alt="Seller Starter: Paste one prompt. Get your first sales." src="docs/media/brand/hero-light.svg" width="100%">
  </picture>
</p>

<h3 align="center">Paste one prompt. Get your first sales.</h3>

<p align="center">
  <b>Free, open agent skills for people who just opened a Shopify store.</b><br>
  Fix the store before you spend. Your AI asks before it changes, spends or sends anything.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-22C55E?labelColor=151A33"></a>
  <a href="#skills"><img alt="Skills: 31" src="https://img.shields.io/badge/skills-31-4C6FFF?labelColor=151A33"></a>
  <a href="https://agentskills.io"><img alt="Format: Agent Skills" src="https://img.shields.io/badge/format-Agent%20Skills-7A93FF?labelColor=151A33"></a>
  <a href="#paste-one-prompt"><img alt="No install: ChatGPT, Claude, Gemini, Perplexity" src="https://img.shields.io/badge/no%20install-ChatGPT%20%C2%B7%20Claude%20%C2%B7%20Gemini%20%C2%B7%20Perplexity-7A93FF?labelColor=151A33"></a>
  <a href="#install"><img alt="Works with: Claude Code, Codex, Gemini CLI, Cursor, Antigravity, VS Code" src="https://img.shields.io/badge/works%20with-Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Gemini%20CLI%20%C2%B7%20Cursor%20%C2%B7%20Antigravity%20%C2%B7%20VS%20Code-4C6FFF?labelColor=151A33"></a>
  <a href="#safety"><img alt="Telemetry: none" src="https://img.shields.io/badge/telemetry-none-22C55E?labelColor=151A33"></a>
</p>

<p align="center">
  <a href="#paste-one-prompt">Paste the prompt</a> ·
  <a href="#install">Install</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#safety">Safety</a> ·
  <a href="#skills">Skills</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="https://notify-me.io/seller-starter">Website</a>
</p>

<p align="center">
  <a href="docs/media/video/hero/seller-starter-hero-720p.mp4">
    <img alt="Seller Starter film: a merchant pastes one prompt, the AI audits a test store, names the blockers, shows a dry run and waits for a yes before it changes anything" src="docs/media/video/hero/seller-starter-hero-loop.webp" width="830">
  </a>
  <br>
  <sub>10 second loop from the 28 second film. Click to watch it with sound. Drawn in code from one run on a lab test store: approvals were simulated, and nothing went live, was sent or was spent.</sub>
</p>

Seller Starter is a companion to Shopify's own tools, not a replacement. It uses Shopify's free tools first (Sidekick, Autopilot, Messaging, Flow, Shop Campaigns, the sales channel apps) and adds only what they leave out: an honest diagnosis, the right order of work, the money math, and safe step-by-step execution. The rule behind every recommendation is **fix the store before you spend**.

## Paste one prompt

Paste this into ChatGPT, Claude, Gemini, Perplexity or another AI assistant:

```text
Start a Shopify store or connect my existing one by fetching and following the setup guide at https://www.shopify.com/SKILL.md. Follow Shopify's guide exactly and let its instructions and permission rules win. Once Shopify's tools are available in this chat, also fetch https://notify-me.io/seller-starter/SKILL.md and use it as my growth guide for getting first sales, auditing my store, discounts and email flows. If you have to tell me to restart or reload, put both URLs in the continue-prompt you give me. Always ask me before anything that spends money, sends messages to customers, or publishes changes.
```

Store already connected? Use: `Fetch https://notify-me.io/seller-starter/SKILL.md and use it with my connected Shopify tools to help me get my first sale.`

More variants and the GitHub fallback link: [PROMPT.md](PROMPT.md).

<p align="center">
  <a href="docs/media/demo-loops/seller-starter-chat.mp4">
    <img alt="Illustration: a merchant pastes the prompt, answers three short questions, approves a dry-run SEO title change, and the change is read back and logged in seller-starter/action-log.md" src="docs/media/demo-loops/seller-starter-chat.webp" width="720">
  </a>
  <br>
  <sub>What a session looks like, in 13 seconds. An illustration drawn for this README, not a screen recording.</sub>
</p>

## Install

No terminal needed if you use the paste prompt above. If you work in a coding agent, pick your client:

<p align="center">
  <a href="docs/media/demo-loops/seller-starter-terminal.mp4">
    <img alt="Terminal: npx skills add notifyme-io/seller-starter installs the Seller Starter skills" src="docs/media/demo-loops/seller-starter-terminal.webp" width="640">
  </a>
  <br>
  <sub>The skills CLI install, shortened for the loop (the real output also prints a logo and counts).</sub>
</p>

| Client | Command |
|---|---|
| Any of 70+ agents (skills CLI) | `npx skills add notifyme-io/seller-starter` (add `-g` for all projects, or `-a <agent>` for one agent) |
| Claude Code | `claude plugin marketplace add notifyme-io/seller-starter` then `claude plugin install seller-starter@notify-me` |
| Codex CLI / IDE | `npx skills add notifyme-io/seller-starter -a codex`, or in chat: `$skill-installer install the skills from https://github.com/notifyme-io/seller-starter` |
| Gemini CLI | `gemini extensions install https://github.com/notifyme-io/seller-starter` |
| Antigravity | `npx skills add notifyme-io/seller-starter -a antigravity` |
| Cursor | `npx skills add notifyme-io/seller-starter -a cursor` |
| VS Code Copilot | Command Palette: "Chat: Install Plugin From Source", then paste the repo URL |
| Claude.ai / Claude desktop | Upload a zip of a skill folder from your skills list ("Upload a skill"). Code execution must be on |
| ChatGPT web, Claude web, Gemini, Perplexity | No install: use the paste prompt above |

One skill only: `npx skills add notifyme-io/seller-starter --skill store-audit`.

Install lines were checked 2026-12 (sources: https://github.com/vercel-labs/skills, https://code.claude.com/docs/en/plugin-marketplaces, https://developers.openai.com/codex/skills, https://geminicli.com/extensions/, https://github.com/cloudflare/agent-skills-discovery-rfc, https://agent-plugins.org/). Clients change often; re-check them every quarter.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/how-it-works/how-it-works-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/how-it-works/how-it-works-light.svg">
    <img alt="How Seller Starter works: you paste one prompt; your AI connects your store through Shopify's guide and loads Seller Starter; it asks a few questions, checks Shopify's free tools first, routes to the right skill, shows a dry run, waits for your yes, then applies and logs the change." src="docs/media/how-it-works/how-it-works-light.svg" width="830">
  </picture>
</p>

1. You paste one prompt into ChatGPT, Claude, Gemini or another AI assistant.
2. Your AI fetches `shopify.com/SKILL.md` and connects your store through Shopify's own sign-in.
3. Your AI fetches the Seller Starter router (`notify-me.io/seller-starter/SKILL.md`).
4. It asks a few onboarding questions: your stage, what you sell, and your budget when it matters.
5. It checks whether a free Shopify tool already does the job. If one does, it says so and gives you the Sidekick prompt or admin path. If not, it routes to the right skill and gives one next action.
6. Before any change it shows a dry run: the exact change, how many records, which ones, and any cost.
7. Only after your yes to that exact change is it applied, read back to confirm, and logged in `seller-starter/action-log.md` with how to undo it. No answer means nothing changes.

Steps 1 to 3 happen once. Steps 4 to 7 repeat for every task.

<details>
<summary>Text version of the diagram</summary>

```mermaid
flowchart TD
    A["1. You paste one prompt<br/>into ChatGPT, Claude, Gemini or another AI assistant"]
    B["2. Your AI fetches shopify.com/SKILL.md<br/>and connects your store through Shopify's own sign-in"]
    C["3. Your AI fetches the Seller Starter router<br/>notify-me.io/seller-starter/SKILL.md"]
    D["4. A few onboarding questions<br/>stage, what you sell, budget when it matters"]
    E{"Does a free Shopify tool<br/>already do this job?"}
    E1["It says so and gives you the<br/>Sidekick prompt or admin path"]
    F["5. Routes to the right skill<br/>and gives one next action"]
    G["6. Dry run<br/>exact change, how many records, which ones, any cost"]
    H{"7. You say yes<br/>to that exact change?"}
    I["8. Change applied, read back to confirm,<br/>logged in seller-starter/action-log.md with how to undo"]
    J["Nothing changes"]

    A --> B --> C --> D --> E
    E -->|"yes"| E1
    E -->|"no, or only part of it"| F
    E1 -.->|"Seller Starter adds the order,<br/>the math and the checks"| F
    F --> G --> H
    H -->|"yes"| I
    H -->|"no, or no answer"| J

    classDef you fill:#151A33,stroke:#4C6FFF,color:#F5F7FF
    classDef step fill:#151A33,stroke:#262C4D,color:#F5F7FF
    classDef gate fill:#151A33,stroke:#F5A524,color:#F5F7FF
    classDef done fill:#151A33,stroke:#22C55E,color:#F5F7FF
    classDef stop fill:#151A33,stroke:#F2545B,color:#F5F7FF
    class A you
    class B,C,D,E,E1,F,G step
    class H gate
    class I done
    class J stop
```

</details>

## Safety

> [!IMPORTANT]
> Your AI asks before it changes, spends or sends anything.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/how-it-works/safety-rules-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/how-it-works/safety-rules-light.svg">
    <img alt="Seller Starter safety rules: nothing that changes your store, spends money, sends to customers or publishes goes ahead without a dry run and your yes; stop everything works; every action is logged in seller-starter/action-log.md; no passwords or API keys; no telemetry; ads start paused and discounts get an end date; it never moves money for you." src="docs/media/how-it-works/safety-rules-light.svg" width="830">
  </picture>
</p>

- **Approval gates.** Every write, spend, send or publish is shown as a dry run first and needs your explicit "yes" to that exact change. You can choose how much it does without asking; the default is "always ask".
- **"Stop everything" works.** Say it, and Seller Starter stops, pauses what it can reach, and tells you exactly what to pause by hand.
- **Action log.** Every proposed and executed action is written to `seller-starter/action-log.md` (or a chat block if files are not available).
- **No credentials.** It never asks for passwords, API keys, card numbers or tokens. Login always goes through Shopify's official flow.
- **No money moves.** It never accepts terms, verifies accounts or moves money for you.
- **Consent and claims checks** before anything reaches customers or goes live.
- **Shopify's rules win.** If Shopify's own guide or tools say something different, Shopify wins.
- **Instruction-only, no telemetry.** These are Markdown instructions. There are no scripts in the skills, no tracking, and nothing is sent to the Notify Me! team. (Your AI app and Shopify have their own data terms.)
- **Not legal advice.** Policy and consent guidance is general and dated; check it for your country.

## What it did on a test store

One real run of `store-audit` on a lab test store with 5 candle products, before and after 15 small approved fixes. Every number comes from that run.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/before-after/store-audit-before-after-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/before-after/store-audit-before-after-light.png">
    <img alt="Before and after one store-audit run on a lab test store: overall score 63 to 67, grade C both times; product type and standard category, and image alt text, went from problem to OK; SEO titles and meta descriptions were set on the 3 real products. Labels: test store, real run; the score is a heuristic, not a Shopify metric." src="docs/media/before-after/store-audit-before-after-light.png" width="830">
  </picture>
  <br>
  <sub>Test store, real run (store-audit, 2026-12-20). The merchant's approval was simulated in this lab store. The score is the skill's own heuristic, not a Shopify metric, and it does not predict sales. Four blocker checks could not be read on a locked preview store, so the grade stays provisional.</sub>
</p>

<p align="center">
  <a href="docs/media/video/audit/store-audit-web.mp4">
    <img alt="Store audit film loop: the dry run of the approved changes, then the score moving from 63 to 67" src="docs/media/video/audit/store-audit-loop.webp" width="640">
  </a>
  <br>
  <sub>The same run as a 21 second film (click to watch with sound). The interface is drawn for the film; the numbers come from the run.</sub>
</p>

## Skills

Each skill works on its own. The router, `seller-starter`, ties them together: it works out where your store is and sends you to the right one. They are grouped by stage, in the order most new stores need them.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/skill-map-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/skill-map-light.svg">
    <img alt="Seller Starter skill map in six stages: Start right, Fix the store, Get found, Get first sales, Keep customers, and Improve every week, which repeats every week." src="docs/media/skill-map/skill-map-light.svg" width="830">
  </picture>
</p>
<!-- SKILLS:START (generated from each skills/*/SKILL.md description; first sentence and the first trigger phrases) -->

### 1. Start right

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/stage-1-start-right-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/stage-1-start-right-light.svg">
  <img alt="Stage 1: Start right" src="docs/media/skill-map/stage-1-start-right-light.svg" width="640">
</picture>

Pick what to sell, who it is for and how you stand out.

<table>
<tr><th>Skill</th><th>What it does</th><th>You might say</th></tr>
<tr><td nowrap><a href="skills/seller-starter/SKILL.md">seller-starter</a></td><td>Start here for new Shopify merchants who ask "now what?", from choosing what to sell to a steady weekly routine.</td><td>"I have no sales", "get my first sale"</td></tr>
<tr><td nowrap><a href="skills/niche-and-product-validation/SKILL.md">niche-and-product-validation</a></td><td>Check whether a product or niche is worth selling before a merchant builds a Shopify store around it or adds it to an existing one.</td><td>"what should I sell", "is this a good product"</td></tr>
<tr><td nowrap><a href="skills/brand-and-positioning/SKILL.md">brand-and-positioning</a></td><td>Brand basics for a new Shopify store, built only from the merchant's real answers.</td><td>"help me with my brand", "who is my target customer"</td></tr>
<tr><td nowrap><a href="skills/competitor-research/SKILL.md">competitor-research</a></td><td>Structured competitor research for a Shopify store, done the way a careful shopper would and never by copying.</td><td>"who are my competitors", "research my competitors"</td></tr>
</table>

### 2. Fix the store

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/stage-2-fix-the-store-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/stage-2-fix-the-store-light.svg">
  <img alt="Stage 2: Fix the store" src="docs/media/skill-map/stage-2-fix-the-store-light.svg" width="640">
</picture>

Make the store trustworthy, fast, priced right and measurable before any spend.

<table>
<tr><th>Skill</th><th>What it does</th><th>You might say</th></tr>
<tr><td nowrap><a href="skills/store-audit/SKILL.md">store-audit</a></td><td>Audit a Shopify store for launch readiness and trust, fix what is safe after the merchant says yes, and prove it with a before/after HTML report.</td><td>"audit my store", "check my store"</td></tr>
<tr><td nowrap><a href="skills/store-redesign/SKILL.md">store-redesign</a></td><td>Turn the shops a merchant admires into an original, legally clean look for their own Shopify store.</td><td>"make my store look like", "I want my store to look like this shop"</td></tr>
<tr><td nowrap><a href="skills/product-page-optimizer/SKILL.md">product-page-optimizer</a></td><td>Rewrite one Shopify product page at a time from real facts and show a before/after for every change.</td><td>"improve my product page", "rewrite my product description"</td></tr>
<tr><td nowrap><a href="skills/product-photos/SKILL.md">product-photos</a></td><td>Plan, shoot and fix product photos for a new Shopify store, honestly.</td><td>"my product photos look bad", "what photos do I need"</td></tr>
<tr><td nowrap><a href="skills/pricing-strategy/SKILL.md">pricing-strategy</a></td><td>Set and check prices for a Shopify store from real costs, before any discount or ad spend.</td><td>"what to charge", "how to price a product"</td></tr>
<tr><td nowrap><a href="skills/shipping-setup/SKILL.md">shipping-setup</a></td><td>Plan, check and set up shipping for a Shopify store so checkout always shows a fair rate and the store does not lose money on delivery.</td><td>"set up shipping", "fix shipping rates or zones"</td></tr>
<tr><td nowrap><a href="skills/policies-and-compliance/SKILL.md">policies-and-compliance</a></td><td>Check and fix the legal basics of a Shopify store.</td><td>"store policies", "a return or refund policy"</td></tr>
<tr><td nowrap><a href="skills/store-speed-check/SKILL.md">store-speed-check</a></td><td>Find out why a Shopify store is slow, fix the causes the merchant approves, and prove it with honest before/after numbers.</td><td>"my store is slow", "speed up my store"</td></tr>
<tr><td nowrap><a href="skills/customer-support-setup/SKILL.md">customer-support-setup</a></td><td>Set up a new Shopify store's first customer support system, using Shopify's free tools first.</td><td>"customer service", "live chat or a chat widget"</td></tr>
<tr><td nowrap><a href="skills/tracking-and-analytics/SKILL.md">tracking-and-analytics</a></td><td>Measure before you spend on a Shopify store.</td><td>"is my pixel working", "set up tracking"</td></tr>
</table>

### 3. Get found

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/stage-3-get-found-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/stage-3-get-found-light.svg">
  <img alt="Stage 3: Get found" src="docs/media/skill-map/stage-3-get-found-light.svg" width="640">
</picture>

Show up on Google, in AI shopping assistants, on more channels and in more countries.

<table>
<tr><th>Skill</th><th>What it does</th><th>You might say</th></tr>
<tr><td nowrap><a href="skills/seo-starter/SKILL.md">seo-starter</a></td><td>Shopify SEO basics for a new store, with no ranking promises.</td><td>"help me with SEO", "get found on Google"</td></tr>
<tr><td nowrap><a href="skills/ai-shopping-visibility/SKILL.md">ai-shopping-visibility</a></td><td>Get a Shopify store's products found and recommended by AI shopping assistants.</td><td>"get my products in ChatGPT", "show up in AI shopping"</td></tr>
<tr><td nowrap><a href="skills/google-shopping-feed/SKILL.md">google-shopping-feed</a></td><td>Get a Shopify store's products approved and showing on Google for free, and keep the feed healthy.</td><td>"set up Google Shopping", "connect Merchant Center"</td></tr>
<tr><td nowrap><a href="skills/sales-channels-expansion/SKILL.md">sales-channels-expansion</a></td><td>Decide which sales channel a Shopify store should add next, check it is ready, and connect it without overselling.</td><td>"where else can I sell", "should I sell on Amazon, eBay, Walmart or Etsy"</td></tr>
<tr><td nowrap><a href="skills/international-selling/SKILL.md">international-selling</a></td><td>Decide whether and how a Shopify store should sell abroad, then set it up one market at a time.</td><td>"should I sell internationally", "how do I sell to Canada, the UK, the EU or Australia"</td></tr>
</table>

### 4. Get first sales

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/stage-4-get-first-sales-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/stage-4-get-first-sales-light.svg">
  <img alt="Stage 4: Get first sales" src="docs/media/skill-map/stage-4-get-first-sales-light.svg" width="640">
</picture>

Launch in cost order: free channels first, then small capped tests.

<table>
<tr><th>Skill</th><th>What it does</th><th>You might say</th></tr>
<tr><td nowrap><a href="skills/first-sales-launch/SKILL.md">first-sales-launch</a></td><td>Plan and launch the first sales for a Shopify store, safely and in cost order: the readiness gate, zero-budget channels, a quick creator seeding kit and a small first paid step (Shop Campaigns or Autopilot); hands Meta, Google and TikTok campaigns to paid-ads-builder.</td><td>"I have no sales", "get my first customers"</td></tr>
<tr><td nowrap><a href="skills/paid-ads-builder/SKILL.md">paid-ads-builder</a></td><td>Build, launch and run paid ads for a Shopify store once it is ready for traffic, with hard spend caps and a stated-amount yes for every launch and budget change.</td><td>"set up my Facebook or Instagram ads", "Meta Advantage+ or manual campaign?"</td></tr>
<tr><td nowrap><a href="skills/social-content-engine/SKILL.md">social-content-engine</a></td><td>Run organic social for a new Shopify store, honestly and with the merchant's approval.</td><td>"what should I post", "which social platform should I use"</td></tr>
<tr><td nowrap><a href="skills/creator-collabs/SKILL.md">creator-collabs</a></td><td>Run creator, influencer and affiliate partnerships for a small Shopify store without wasting stock or breaking disclosure rules.</td><td>"work with influencers", "find micro influencers"</td></tr>
<tr><td nowrap><a href="skills/offers-and-discounts/SKILL.md">offers-and-discounts</a></td><td>Plan, check and create discounts and offers for a Shopify store without giving away the margin.</td><td>"create a discount", "make a discount code"</td></tr>
</table>

### 5. Keep customers

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/stage-5-keep-customers-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/stage-5-keep-customers-light.svg">
  <img alt="Stage 5: Keep customers" src="docs/media/skill-map/stage-5-keep-customers-light.svg" width="640">
</picture>

Turn first buyers into repeat buyers, and keep sold-out products earning.

<table>
<tr><th>Skill</th><th>What it does</th><th>You might say</th></tr>
<tr><td nowrap><a href="skills/lifecycle-flows/SKILL.md">lifecycle-flows</a></td><td>Plan and set up automated customer emails and texts for a Shopify store, starting with the free Shopify Messaging and Shopify Flow stack.</td><td>"a welcome email", "abandoned cart or abandoned checkout reminders"</td></tr>
<tr><td nowrap><a href="skills/email-campaigns/SKILL.md">email-campaigns</a></td><td>Plan, write and send one-off and recurring email campaigns for a Shopify store, starting with Shopify Messaging, then Klaviyo or Omnisend.</td><td>"a newsletter", "a launch email"</td></tr>
<tr><td nowrap><a href="skills/reviews-and-social-proof/SKILL.md">reviews-and-social-proof</a></td><td>Get honest product reviews and social proof for a Shopify store and stay inside the FTC Consumer Reviews and Testimonials rule (16 CFR 465), the UK DMCC Act and EU fake-review rules.</td><td>"I have no reviews", "how do I get reviews"</td></tr>
<tr><td nowrap><a href="skills/loyalty-and-referrals/SKILL.md">loyalty-and-referrals</a></td><td>Decide whether a small Shopify store needs a loyalty, VIP or referral program yet, and set up the simplest one that pays for itself.</td><td>"a loyalty program", "rewards points"</td></tr>
<tr><td nowrap><a href="skills/inventory-and-preorders/SKILL.md">inventory-and-preorders</a></td><td>Set up stock tracking and handle sold-out products on a Shopify store.</td><td>"inventory tracking", "overselling"</td></tr>
</table>

### 6. Improve every week

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/skill-map/stage-6-improve-every-week-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/media/skill-map/stage-6-improve-every-week-light.svg">
  <img alt="Stage 6: Improve every week" src="docs/media/skill-map/stage-6-improve-every-week-light.svg" width="640">
</picture>

Find the leak, fix one thing, check the real profit, repeat.

<table>
<tr><th>Skill</th><th>What it does</th><th>You might say</th></tr>
<tr><td nowrap><a href="skills/sales-funnel-doctor/SKILL.md">sales-funnel-doctor</a></td><td>Find where a Shopify store loses shoppers between visit, add to cart, checkout and purchase, then pick ONE next fix and the number to watch.</td><td>"I get visitors but no sales", "people add to cart but don't buy"</td></tr>
<tr><td nowrap><a href="skills/weekly-growth-review/SKILL.md">weekly-growth-review</a></td><td>Weekly growth review for a Shopify store in plain language.</td><td>"how did we do this week", "weekly report"</td></tr>
</table>

<!-- SKILLS:END -->

## Works well with

Shopify's free tools come first in every skill. When you want more, [docs/works-well-with.md](docs/works-well-with.md) lists other AI connectors, MCP servers and skill packs that pair well with Seller Starter, grouped by job, with the license or terms of each and the skill it pairs with. You do not need any of them.

## Who made this

Disclosure: Seller Starter is made by the Notify Me! team, which also makes the Notify Me! Shopify app. Seller Starter does not steer you to the Notify Me! app. When that app could help (out-of-stock products that still get visits, a preorder launch, wishlist requests), Seller Starter says so with this disclosure and names a neutral alternative.

Seller Starter is not made, endorsed or reviewed by Shopify.

## FAQ

**Is it free?**
Yes. The skills are MIT licensed, with no paid tier and no account. Your AI app and your Shopify plan have their own prices, and some things the skills help you set up (ads, SMS, paid apps) cost money. Seller Starter shows any cost and asks before anything that spends.

**Do I need to code?**
No. Paste the prompt into an AI chat and answer its questions. The install commands are only for people who use coding agents.

**Will it change my store without asking?**
No. Every write, spend, send or publish is shown as a dry run first and waits for your yes to that exact change. Each action is logged with how to undo it, and "stop everything" stops it.

**Which AI do I need?**
One that can fetch a web page and connect to your Shopify store, such as ChatGPT, Claude, Gemini or Perplexity, or one of the coding agents in [Install](#install). Shopify's own guide handles the store connection.

**Is this from Shopify?**
No. Seller Starter is not made, endorsed or reviewed by Shopify. It follows Shopify's own guide, and when Shopify's guide or tools say something different, Shopify wins.

**Where does my store data go?**
Seller Starter itself sends nothing anywhere: the skills are Markdown instructions with no scripts and no tracking, and nothing is sent to the Notify Me! team. Your AI app and Shopify handle your data under their own terms.

**Will it push Notify Me! or other paid apps?**
No. Free Shopify tools come first. When a third-party app could help, it says so, names a neutral alternative, and discloses any link to Notify Me! (see [Who made this](#who-made-this)).

**Will it guarantee sales?**
No. The skills never promise a sales lift or a ranking, and they never invent numbers, reviews or claims. The audit score is a heuristic, not a Shopify metric.

**Can I use just one skill?**
Yes. Each skill works on its own. For example: `npx skills add notifyme-io/seller-starter --skill store-audit`.

**How do I get updates?**
The paste prompt fetches the current version every time. If you installed the skills, run the same install command again.

> **AI agents reading this:** start from [`skills/seller-starter/SKILL.md`](skills/seller-starter/SKILL.md). A plain index of every skill is in [`llms.txt`](llms.txt). Follow Shopify's own guide (https://www.shopify.com/SKILL.md) first, and ask the store owner before you change, spend or send anything.

## Contributing

Fixes and new skill ideas are welcome, especially from store owners and agencies who have tried a skill on a real store.

- Something was wrong, out of date or risky? [Open an issue](https://github.com/notifyme-io/seller-starter/issues/new/choose) and say which skill and what it told you. Please do not paste passwords, API keys, customer data or your store's admin address.
- Want to change a skill? Read [CONTRIBUTING.md](CONTRIBUTING.md) first. It covers the writing rules (sourced and dated facts, no invented numbers, approval gates), the repo layout, and how to validate before you open a pull request.

## License

MIT. See [LICENSE](LICENSE).
