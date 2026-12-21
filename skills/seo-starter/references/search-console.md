# Google Search Console, the sitemap and Bing

Search Console is Google's free tool that shows whether Google can find and index the store, and which searches show it. The merchant creates and owns the account with their own Google sign-in. You guide, check and, where the surface allows, add the verification tag after a yes. Checked 2026-12-21.

Sources: https://help.shopify.com/en/manual/promoting-marketing/seo/find-site-map ; https://support.google.com/webmasters/answer/34592 ; https://help.shopify.com/en/manual/promoting-marketing/seo/troubleshooting-store-not-showing-on-search ; https://support.google.com/webmasters/answer/9012289 ; https://support.google.com/webmasters/answer/7576553

## Before you start

- The store must be public: not in private mode (password page). A store on a free trial must choose a plan before it can launch. Google cannot read the sitemap of a store in private mode (Shopify). On a preview store (A), put this whole file in the plan as "do after launch".
- The primary domain should be the domain the merchant wants in results (Settings > Domains). If it is still the `myshopify.com` address while a custom domain is connected, fix that first (merchant only, G5).
- Never ask for the Google password or a login code. If the merchant shares their screen or pastes a screenshot, that is fine.

## 1. Pick the property type

| Property | Covers | Verification | Who does it |
|---|---|---|---|
| Domain property (`example.com`) | Every subdomain (`www`, `shop`, others) and both http and https | DNS record only | Merchant, where the domain's DNS is managed: Shopify Settings > Domains for a domain bought through Shopify, otherwise the registrar. Never edit DNS for them (G5) |
| URL-prefix property (`https://www.example.com/`) | Only URLs starting with that exact prefix (protocol and subdomain included) | Several methods, including the HTML tag below | Merchant copies the tag; you can add it to the theme after a yes |

Recommend the Domain property when the merchant is comfortable adding a DNS record; it is simpler later. Otherwise the URL-prefix property with the HTML tag is fine. Use the primary domain exactly as the store shows it (with or without `www`).

## 2. Verify with the HTML tag (URL-prefix property)

Shopify's documented steps:

1. In Search Console, Add property, enter the URL prefix, choose the **HTML tag** method and copy the whole tag, including `<` and `>`. It looks like `<meta name="google-site-verification" content="..." />`.
2. Paste it on a blank line **directly below the opening `<head>` tag** in `layout/theme.liquid` of the live theme.
3. Back in Search Console, click Verify.

By surface:

- **B / C:** read `layout/theme.liquid`, show the merchant the exact line you will add and where, get a yes, edit, and (C) push to the live theme only with the merchant's approval to publish. On B, theme edits stay pending until the merchant confirms. Log it (G4).
- **A:** not applicable until the store is saved and public. A password-locked store serves its password page, so Google cannot see the tag (our inference).
- **D / E:** give the merchant the steps: Online Store > Themes > the live theme's "..." menu > Edit code > `layout/theme.liquid`, paste below `<head>`, Save. Or a Sidekick prompt:

```
Add this Google Search Console verification tag on its own line directly below the opening <head> tag in layout/theme.liquid of my live theme: [paste the tag]. Show me the change before saving.
```

Leave the tag (or the DNS record) in place after verification: Search Console checks for it periodically, and permissions expire after a grace period if it is gone (https://support.google.com/webmasters/answer/9008080, checked 2026-12).

If the merchant later switches themes, the tag must be added to the new theme too (it lives in the theme file). Note this in the plan.

## 3. Submit the sitemap

- Shopify generates `sitemap.xml` at the root of each domain automatically. It links to separate sitemaps for products, collections, blogs and pages, and updates itself when content is added. Languages sold in are added automatically.
- In Search Console: Indexing > Sitemaps > Add a new sitemap > enter `sitemap.xml` > Submit.
- With international domains (Basic plan or higher), verify and submit each domain separately. Domains not used for international targeting should redirect to the primary domain.
- Submitting does not force indexing, and Google does not guarantee timing.

## 4. Ask Google to look now (URL Inspection)

- In Search Console, paste the home page URL into the inspection bar at the top, then "Request indexing". Repeat for one or two key collections and products, not the whole catalog: the sitemap covers the rest.
- URL Inspection also shows how Google rendered the page, which is the most reliable way to confirm the title, H1 and structured data Google sees (Shopify SEO FAQ).
- After a big SEO field change on a key page, request indexing for that page. Updates in results can still take days to weeks.

## 5. Bing Webmaster Tools (optional, 5 minutes)

Add the site at https://www.bing.com/webmasters. Per Shopify's troubleshooting page, a site already verified in Search Console can be imported into Bing Webmaster Tools, which avoids a second verification. Submit the same `sitemap.xml` URL.

## 6. What to read on the re-check (about 4 weeks later)

Ask the merchant to open these and paste numbers or screenshots (or read them yourself if a Search Console tool is connected):

- **Pages** (under Indexing): how many pages are indexed and the reasons others are not. Many "not indexed" reasons on Shopify are expected: Shopify's default `robots.txt` blocks the cart, checkout, account pages, and filtered or sorted collection URLs on purpose, because they are private or duplicate content. "Indexed, though blocked by robots.txt" is usually not a problem (Shopify).
- **Sitemaps**: status "Success" and the number of discovered URLs.
- **Performance** (Search results): queries, clicks, impressions, CTR (clicks divided by impressions) and average position for the last 28 days. Look for queries with impressions but few clicks: their page's SEO title and meta description may not match what the searcher wanted. Feed new queries back into the keyword map.

Compare the store only with itself over time. Never quote "a good CTR is X%". Single-digit clicks on a new store are normal and say little.

## 7. Common problems

| Symptom | Likely cause | Fix |
|---|---|---|
| Verification fails | Tag pasted in the wrong theme or not the live one; tag cut short; store still private | Check the live theme's `theme.liquid`; copy the full tag again; launch the store first |
| Sitemap "Couldn't fetch" | Store private, wrong domain property, typo | Use the property for the primary domain; enter only `sitemap.xml` |
| Store not in `site:` results after weeks | Private mode, `noindex`, `Disallow: /` in a custom `robots.txt.liquid`, primary domain still `myshopify.com` | Step 1 of the skill |
| One product missing | `seo.hidden` metafield, product unlisted or not on the Online Store channel | Check the product; remove the metafield only with a yes |
| Google shows a different title than the field | Google rewrote it from page content | Check the page source; if the field is there, nothing is broken |
