# Accessibility basics

**Not legal advice.** **Checked 2026-12** (sources read 2026-12-21). Re-check due **2027-06**. The check list follows [Shopify Help: accessibility best practices for themes](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/accessibility) (checked 2026-12). Shopify itself says accessibility laws vary by place and merchants should ask a lawyer about their obligations.

The full technical standard most laws point to is WCAG (Web Content Accessibility Guidelines) 2.2 at https://www.w3.org/TR/WCAG22/ (W3C blocked our reader; not loaded). This file covers the basics a small store can check and fix itself, not a full WCAG audit.

## Check list

| # | Check | Shopify's guideline | How to check | Who fixes it |
|---|---|---|---|---|
| A1 | Product and theme images have alt text | Alt text describes each image the way you would to someone with eyes closed, in the context of the page | Read product media alt text (surfaces A to C) or page HTML (D) | Product alt text: product data (G2, list and get a yes). Theme images: theme editor |
| A2 | Body and button text contrast | At least 4.5:1 against the background | Contrast checker on the theme colours | Theme colours (pending edit, screenshots, yes) |
| A3 | Large text and non-text contrast | Headings and text 24 px and up at least 3:1; input borders and icons at least 3:1; text over images meets the same ratios | Same | Same; some themes offer a colour overlay behind text on images |
| A4 | Heading order | Headings in order (1 to 6), no skipped levels | Page HTML outline | Page content or theme sections |
| A5 | Text size and alignment | Body text at least the equivalent of 16 px; no justified text | Theme typography settings | Theme settings |
| A6 | Links look like links | Underlined or another visual difference that is not colour alone; open in the same tab | Click through the storefront | Theme or content |
| A7 | No autoplay | Slideshows and videos do not play automatically; if they do, slideshows have pause and next controls and videos are muted | Visit home and product pages | Theme section settings |
| A8 | Video access | Captions for videos with audio, not covered by other elements; transcripts for videos with dialogue | Watch each video | Content |
| A9 | Keyboard focus visible | Links, buttons and form fields show a clear focus indicator; never remove the theme's focus style | Tab through home, product, cart | Theme code |
| A10 | Forms labelled | Each field has a visible label (our addition from common practice) | Tab through signup and contact forms | Theme or form app |

Free testers Shopify names: WAVE and axe DevTools. Suggest the merchant runs one on the home page, a product page and the cart, and shares the result.

## Overlays and "instant compliance" widgets

Shopify's guidance: an accessibility overlay (a toolbar or widget) does not change theme code or content, so it does not fix issues such as low contrast, missing alt text or skipped headings, and overlays can interfere with assistive technology customers already use. Best practice is to fix the theme and content directly. Do not recommend an overlay as a fix, and never tell a merchant an app makes their store "compliant".

## Fixing safely

- **Alt text**: draft per image from the real product (what it is, colour, material, what the photo shows). Show the list, say how many products it touches, get a yes, write one product at a time, read back, log (G2, G4). Never stuff keywords into alt text.
- **Theme changes** (contrast, font size, autoplay, focus): edits stay pending or go to an unpublished copy, with before and after screenshots on desktop and mobile, and need a yes before anything goes live (G1). On a preview store a commit is live at once, so ask first.
- **Content** (headings, captions, transcripts): draft and show; the merchant approves.

## Laws to mention (and not over-claim)

- **EU**: the European Accessibility Act (Directive (EU) 2019/882) covers e-commerce among other services ([European Commission](https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/european-accessibility-act-eaa_en), checked 2026-12). Not confirmed in this check: that it applies from 28 June 2025, and that microenterprises providing services are exempt. Verify before relying on this, and check the national law of each EU country sold to.
- **US**: the Department of Justice publishes web accessibility guidance under the ADA at https://www.ada.gov/resources/web-guidance/ (page loaded, content not read: verify before relying on it).
- **Everywhere**: say "not legal advice" and recommend a qualified review for stores with legal exposure.

Never write "this store is accessible" or "WCAG compliant" on the storefront or in a report because a basic check passed. Say which checks passed and when.
