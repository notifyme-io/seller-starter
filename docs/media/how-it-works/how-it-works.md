# How Seller Starter works

Text fallback for `how-it-works-dark.svg` / `how-it-works-light.svg`. GitHub and most Markdown viewers draw the Mermaid block below as a diagram.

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

Steps 1 to 3 happen once. Steps 4 to 8 repeat for every task. Shopify's own instructions and permission rules always win over Seller Starter. Seller Starter is not made, endorsed or reviewed by Shopify.

## Embedding the images

Both images come in a dark and a light version, as SVG (all text converted to outlines, no font needed) and as PNG at 2x (1660 px wide, shown at 830 px).

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/how-it-works/how-it-works-dark.svg">
  <img src="docs/media/how-it-works/how-it-works-light.svg" width="830"
       alt="How Seller Starter works: you paste one prompt; your AI connects your store through Shopify's guide and loads Seller Starter; it asks a few questions, checks Shopify's free tools first, routes to the right skill, shows a dry run, waits for your yes, then applies and logs the change.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/media/how-it-works/safety-rules-dark.svg">
  <img src="docs/media/how-it-works/safety-rules-light.svg" width="830"
       alt="Seller Starter safety rules: nothing that changes your store, spends money, sends to customers or publishes goes ahead without a dry run and your yes; stop everything works; every action is logged in seller-starter/action-log.md; no passwords or API keys; no telemetry; ads start paused and discounts get an end date; it never moves money for you.">
</picture>
```

Use the `@2x.png` files where SVG is not allowed (some social sites, email, slide tools).

## Files

| File | What it is |
|---|---|
| `how-it-works-dark.svg`, `how-it-works-light.svg` | Flow diagram, 830 x 1292 |
| `how-it-works-dark@2x.png`, `how-it-works-light@2x.png` | Same, 1660 x 2584 PNG |
| `safety-rules-dark.svg`, `safety-rules-light.svg` | Safety graphic, 830 x 1054 |
| `safety-rules-dark@2x.png`, `safety-rules-light@2x.png` | Same, 1660 x 2108 PNG |
| `how-it-works.md` | This file: Mermaid fallback, alt text and embed code |

The safety graphic follows `skills/seller-starter/references/guardrails.md` (checked 2026-12). If the guardrails change, rebuild the images from the source folder (`media-src/how-it-works/build.py`, not shipped in the pack). Fonts: Inter 4.1 and JetBrains Mono 2.304, both SIL Open Font License, drawn as outlines.
