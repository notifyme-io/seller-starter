# Onboarding: seven questions, the profile file, and the money math

Each question below changes what Seller Starter recommends. They come from what new merchants actually ask and struggle with (Seller Starter research track R10, sources: Shopify Community and r/shopify, r/ecommerce threads, checked 2026-12).

## How to ask

- Ask **at most 3 questions at a time**. Short, friendly, plain words.
- **Skip anything already answered**: in this chat, in `seller-starter/profile.md`, or readable from the store (for example, order count tells you the stage).
- If you can read the store, offer that instead of asking: "I can read your last 30 days of sessions and orders instead of you typing them. OK?" Reading still needs the merchant's yes the first time.
- Do not block a narrow request behind onboarding. Answer it, then fill gaps in the profile as you go.
- Accept "I don't know" and use a safe default; mark it "estimate" in the profile. If there is no safe default (for example the reason to buy here), write "unknown" in the profile and carry on. Never block the next step on it.

## Batch 1 (always, at the start)

**Q1. Where are you right now?**
No store yet (still choosing what to sell) / not launched / launched with 0 sales / some sales. If launched: sessions, add to carts, reached checkout, and orders for the last 30 days (or permission to read them).
Why it matters: it picks the starting skill and drives the funnel diagnosis. "No store yet" starts with `niche-and-product-validation`, and the store itself is created through Shopify's own guide (https://www.shopify.com/SKILL.md), not by Seller Starter.

**Q2. What do you sell, and why would someone buy it from you instead of Amazon, AliExpress or Etsy?**
Also: is it dropshipped, made by you, or your own brand?
Why it matters: if there is no clear reason to buy here, the first job is product and positioning honesty, not store fixes. If the merchant has no answer yet, record "unknown" and keep going; raise it again when you write product copy or an ad brief.

**Q3. Do you already have an audience?**
An email list, social followers, a community you belong to, offline customers, a marketplace shop.
Why it matters: same-day first sales almost always come from an existing audience. With one, launch to it first. Without one, plan for weeks of steady channel work.

## Batch 2 (before any offer, spend or launch plan)

**Q4. Selling price, product cost, what shipping costs you per order, and what the shopper pays for shipping.**
Also the payment fee rate, if they know it (Settings > Payments, or a recent payout).
Why it matters: gives profit per order and the most you can pay for one sale before losing money (see formulas below). "Shipping" is two numbers: what the carrier charges the merchant and what the shopper pays at checkout (often 0 when shipping is free).

**Q5. How much money can you afford to lose per month, how many hours a week do you have, and are you comfortable on camera?**
Why it matters: sets the hard budget cap (G3 in the guardrails) and whether to lean on video and creator channels or on written and search channels.

**Q6. How much should I do without asking?**
- Always ask before anything goes live or costs money. **(Default.)**
- Apply small, reversible changes and tell me after (never spend, send, publish to a live theme, or change prices).
- Use a daily spend cap I set (paid tests only, and only inside the cap).

Why it matters: it sets the autonomy level. Whatever they pick, the guardrails file still decides what always needs a yes.

## Later (when redesign comes up)

**Q7. Name two or three stores whose look you love.**
Why it matters: a fast way to fix "my store looks off" without design jargon. Use them for mood only (layout ideas, tone, colour feel), never to copy text, photos or code (G9).

## The money math

Use the merchant's own numbers. Never fill in a fee rate from memory: ask for it, or ask them to read it from their payments settings or a recent payout. Show the working so the merchant can check it.

- **Order revenue** = price + shipping the shopper pays.
- **Payment fees per order** = order revenue x fee rate + fixed fee per order (both from the merchant).
- **Profit per order** = price + shipping the shopper pays - product cost (COGS) - shipping cost - payment fees.
- **Break-even cost per sale (break-even CPA)** = profit per order. Paying more than this for one sale from ads loses money on that order.
- **Break-even ROAS** = order revenue / profit per order. ROAS below this loses money.
- **Margin** = profit per order / order revenue.

Example (made-up numbers, label them as such): price 40, shopper pays 0 for shipping, product cost 12, shipping cost 6, fees 1.50 -> profit per order 20.50 -> break-even cost per sale 20.50 -> break-even ROAS about 1.95.

**Fee rate unknown.** Do not guess one. Work out "profit before payment fees" (the same formula with fees at 0), label it as an upper bound ("real profit is lower by the payment fee"), and ask the merchant to read the rate from Settings > Payments before any ad budget or discount size is decided. If you show an illustrative rate, label it "assumed, not your rate" and never use it for a cap.

If profit per order is very thin, say so before any discount or ad talk: a 20% discount on a 40 item with 20.50 profit removes 8 of it.

## Expectations text (say once, early)

> Honest expectations: most first sales take weeks, not days, unless you already have an audience such as an email list, followers or past customers. No tool can promise sales. What we can do is make the store ready, find what is stopping people from buying, and keep any spending small, capped and approved by you.

Do not add percentages or "most stores fail" figures. No official time-to-first-sale data was found, and the widely repeated "80 to 95% of Shopify stores fail" figure has no primary source behind it (checked 2026-12). The only solid survival figures cover all US businesses, not online stores (US Bureau of Labor Statistics data, cited at https://www.shopify.com/blog/percentage-of-businesses-that-fail, checked 2026-12), so do not use them as store odds.

## Profile template

Save as `seller-starter/profile.md` (or a chat block if you cannot write files). Never store passwords, tokens, or customer emails or phone numbers here.

```markdown
# Seller Starter profile
Last updated: YYYY-MM-DD

## Store
- Store name:
- Connection surface: A preview / B hosted connector / C AI Toolkit / D read-only
- Stage: no store yet / not launched / launched, 0 sales / some sales
- Last 30 days: sessions __, add to carts __, reached checkout __, orders __ (source: store data / merchant / estimate)

## Product
- What we sell:
- Why buy here instead of Amazon, AliExpress or Etsy:
- Model: own product / own brand / dropshipping / print on demand

## Audience
- Existing audience (list, followers, community, offline):

## Money (merchant's numbers)
- Price: __  Product cost: __  Shipping cost to me per order: __  Shopper pays for shipping: __
- Payment fee rate: __% + __ per order (source: merchant / unknown, profit shown before fees)
- Profit per order: __
- Break-even cost per sale: __
- Break-even ROAS: __

## Limits
- Money I can afford to lose per month: __
- Hours per week: __
- Comfortable on camera: yes / no / maybe
- Autonomy: always ask (default) / small reversible changes / daily spend cap of __

## Style (optional)
- Shops I like (mood only):

## Apps and tools
- Apps or tools I said no to (do not suggest again):

## Decisions so far
- YYYY-MM-DD: 
```
