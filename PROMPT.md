# Paste prompts

Copy one of these into ChatGPT, Claude, Gemini, Perplexity or any AI assistant. Nothing to install.

## 1. New store, or a store not yet connected to your AI

```text
Start a Shopify store or connect my existing one by fetching and following the setup guide at https://www.shopify.com/SKILL.md. Follow Shopify's guide exactly and let its instructions and permission rules win. Once Shopify's tools are available in this chat, also fetch https://notify-me.io/seller-starter/SKILL.md and use it as my growth guide for getting first sales, auditing my store, discounts and email flows. If you have to tell me to restart or reload, put both URLs in the continue-prompt you give me. Always ask me before anything that spends money, sends messages to customers, or publishes changes.
```

Why it is shaped this way: Shopify's own guide goes first, so Seller Starter never interferes with store setup. Seller Starter loads only after Shopify's tools exist. If the assistant needs a restart, the continue-prompt carries both links. The approval rule matches what Shopify and the AI apps already require.

## 2. Store already connected

```text
Fetch https://notify-me.io/seller-starter/SKILL.md and use it with my connected Shopify tools to help me get my first sale.
```

## 3. No store yet

```text
Fetch https://notify-me.io/seller-starter/SKILL.md and help me check whether my product idea is worth selling before I build a Shopify store.
```

## Fallback link (if the domain is not live yet)

Use this URL in place of `https://notify-me.io/seller-starter/SKILL.md` in any of these prompts:

```text
https://raw.githubusercontent.com/notifyme-io/seller-starter/main/skills/seller-starter/SKILL.md
```

GitHub raw links work, but they are long and tied to a branch. The domain link is the one to share with merchants.

Disclosure: Seller Starter is made by the Notify Me! team, the same team that makes the Notify Me! app.
