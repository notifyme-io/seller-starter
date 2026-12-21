# Reads and writes for one product page

Everything here marked "validated 2026-12-21" was run on a throwaway Shopify preview store (surface A) against one test product: read, written, then read back. "Schema-checked" means the fields were confirmed in the Admin GraphQL schema but the call was not run. On A, load Shopify's `admin-graphql` skill first; if it disagrees with this file, follow Shopify.

Never write the preview store's domain into a file or show it to the merchant. That includes `onlineStorePreviewUrl`, which contains it.

## R1. The product, every field this skill edits (validated 2026-12-21)

```graphql
query ProductPage($id: ID!) {
  product(id: $id) {
    id handle title status descriptionHtml productType vendor tags templateSuffix
    onlineStoreUrl onlineStorePreviewUrl
    category { id fullName }
    seo { title description }
    options { id name position linkedMetafield { namespace key } optionValues { id name hasVariants } }
    variants(first: 50) { nodes { id title sku price compareAtPrice availableForSale selectedOptions { name value } barcodes(first: 5) { nodes { type value } } } }
    mediaCount { count }
    media(first: 20) { nodes { id alt mediaContentType status ... on MediaImage { image { url width height } } } }
    categoryMetafields: metafields(first: 30, namespace: "shopify") { nodes { key type value references(first: 10) { nodes { ... on Metaobject { id type displayName } } } } }
    customMetafields: metafields(first: 30, namespace: "custom") { nodes { key type value } }
  }
}
```

To find the id from a handle: `productByIdentifier(identifier: { handle: "..." }) { id }` (validated 2026-12-21). From a few words of the title: `products(first: 5, query: "title:*words*") { nodes { id title handle } }` (schema-checked).

Field notes:

- `seo.title` and `seo.description` read `null` when not set; Shopify then falls back to the product title and description. Setting `seo.title` to exactly the product title also read back `null` (2026-12-21).
- An option value can exist with `hasVariants: false` (no variant uses it). That is not a shopper-facing value; ask the merchant before adding or removing variants, which is out of scope here.
- `barcode` on variants is deprecated; use `barcodes` (store-audit, 2026-12-20).
- `onlineStoreUrl` is null on a password-locked preview store.
- Best seller or most visited: the preview store refuses order scopes. Ask the merchant, or have them check Analytics in the admin. Do not guess from inventory.

## R2. Category: search and attributes (validated 2026-12-21)

```graphql
query FindCategory($q: String!) {
  taxonomy {
    categories(first: 10, search: $q) {
      nodes {
        id fullName isLeaf
        attributes(first: 25) { nodes { ... on TaxonomyChoiceListAttribute { id name values(first: 50) { nodes { id name } } } } }
      }
    }
  }
}
```

- The output is large (one category's values can fill a page). First run it without `values` and pick the leaf. Once the category is set on the product, read the allowed values for that one category with `product(id: $id) { category { attributes(first: 25) { nodes { ... on TaxonomyChoiceListAttribute { name values(first: 50) { nodes { id name } } } } } } }` (validated 2026-12-21) and keep only the attributes the fact sheet covers.
- The search "t-shirts" returned five leaves named T-Shirts (children's, sports fan, adult clothing tops, maternity, activewear). Choose by `fullName` and who the product is for.
- `attributes` returns the category metafields this category offers (for adult T-Shirts: Color, Pattern, Sleeve length type, Age group, Neckline, Target gender, Top length type, Care instructions, Fabric, Size, Clothing features, Decoration technique, Sleeve style, Stretch level, Size type). `values` lists the allowed taxonomy values with ids.

## R3. What the theme already has (surface A and C)

Run with `theme_bash` (A) or on a pulled copy (C), after loading `editing-themes`:

```bash
grep -rlis 'size.chart\|size_chart\|size.guide\|size_guide' blocks sections snippets templates 2>/dev/null | head
grep -rlis 'faq\|accordion\|collapsible' blocks sections snippets 2>/dev/null | head
grep -rlis 'popup\|dialog\|modal\|drawer' blocks sections snippets 2>/dev/null | head
cat templates/product*.json 2>/dev/null | head -c 4000
```

A theme may have no `sections` folder (the preview store's "Base" theme had only `blocks`); the `2>/dev/null` keeps the grep quiet. Use what the theme already has before adding anything new.

## W1. Title, description, category, SEO, product metafields (validated 2026-12-21)

```graphql
mutation UpdateProduct($p: ProductUpdateInput!) {
  productUpdate(product: $p) {
    product { id title descriptionHtml category { id fullName } seo { title description } }
    userErrors { field message }
  }
}
```

Variables, only the approved fields:

```json
{ "p": { "id": "gid://shopify/Product/...", "title": "...", "descriptionHtml": "<p>...</p>",
         "category": "gid://shopify/TaxonomyCategory/...",
         "seo": { "title": "...", "description": "..." } } }
```

Traps:

- **`seo` replaces both fields.** Sending `seo: { title }` alone cleared an existing meta description to `null` (2026-12-21). Always send both `title` and `description`, using the current value for the one you are not changing.
- If the handle changes, also send `"redirectNewHandle": true` so old links keep working. By default do not change the handle.
- `productUpdate` does not touch variants or prices.

## W2. Option and value names (validated 2026-12-21)

```graphql
mutation RenameOption($productId: ID!, $option: OptionUpdateInput!, $values: [OptionValueUpdateInput!]) {
  productOptionUpdate(productId: $productId, option: $option, optionValuesToUpdate: $values) {
    product { options { name position optionValues { name hasVariants } } }
    userErrors { field message code }
  }
}
```

Variables: `{"productId": "...", "option": {"id": "<option id>", "name": "Size"}, "values": [{"id": "<value id>", "name": "Small"}]}`. Leave `variantStrategy` unset (default `LEAVE_AS_IS`) so no variants are created or deleted. Renaming "Title" to "Size" was run and read back on 2026-12-21; renaming values was schema-checked only.

## W3. Image alt text (validated 2026-12-21)

```graphql
mutation SetAlt($files: [FileUpdateInput!]!) {
  fileUpdate(files: $files) { files { id alt fileStatus } userErrors { field message code } }
}
```

Variables: `{"files": [{"id": "gid://shopify/MediaImage/...", "alt": "..."}]}`. The media id comes from R1 `media.nodes.id`. The file must be ready. `filename` can also be changed (extension must match); not run.

## W4. Category metafields (validated 2026-12-21)

Category metafields are `list.metaobject_reference` fields in the `shopify` namespace (for example `shopify.fabric`), pointing to entries of a Shopify metaobject type (for example `shopify--fabric`). Each entry has a `label` and a `taxonomy_reference` to a taxonomy value from R2. In the admin, picking the category and the values does all of this for the merchant; prefer that on D and E.

Steps on A to C, after the category is set and the merchant approved the value:

1. Make sure the definition exists (it may already, once the category was set in the admin):

   ```graphql
   mutation { standardMetafieldDefinitionEnable(ownerType: PRODUCT, namespace: "shopify", key: "fabric") {
     createdDefinition { id type { name } } userErrors { field message code } } }
   ```

   Do not send `pin: true`: it failed with "Constrained metafield definitions do not support pinning." An "already exists" style error means you can move on.

2. Reuse an existing entry if there is one:

   ```graphql
   { metaobjects(type: "shopify--fabric", first: 50) { nodes { id displayName field(key: "taxonomy_reference") { value } } } }
   ```

3. Otherwise create it:

   ```graphql
   mutation { metaobjectCreate(metaobject: { type: "shopify--fabric", fields: [
     { key: "label", value: "Cotton" }, { key: "taxonomy_reference", value: "gid://shopify/TaxonomyValue/..." } ] }) {
     metaobject { id displayName } userErrors { field message code } } }
   ```

4. Set it on the product (a JSON list, even for one value):

   ```graphql
   mutation SetMeta($m: [MetafieldsSetInput!]!) {
     metafieldsSet(metafields: $m) { metafields { namespace key type value } userErrors { field message code } }
   }
   ```

   `{"m": [{"ownerId": "gid://shopify/Product/...", "namespace": "shopify", "key": "fabric", "type": "list.metaobject_reference", "value": "[\"gid://shopify/Metaobject/...\"]"}]}`

`metafieldsSet` takes up to 25 metafields per call and is atomic. Read back with R1 `categoryMetafields`.

## W5. Size chart or FAQ as a metaobject (validated 2026-12-21, except W5c)

Use only when the theme has no size chart or FAQ block (R3) and the merchant wants one chart shared by several products. Creating a definition changes the store's data model: say so and get a yes.

a. Definition (once per store):

```graphql
mutation { metaobjectDefinitionCreate(definition: {
  type: "size_chart", name: "Size chart", displayNameKey: "name", access: { storefront: PUBLIC_READ },
  fieldDefinitions: [
    { key: "name", name: "Name", type: "single_line_text_field", required: true },
    { key: "unit", name: "Unit", type: "single_line_text_field" },
    { key: "table", name: "Table", type: "rich_text_field" },
    { key: "how_to_measure", name: "How to measure", type: "multi_line_text_field" } ] }) {
  metaobjectDefinition { id type } userErrors { field message code } } }
```

b. Product metafield that points to a chart:

```graphql
mutation { metafieldDefinitionCreate(definition: {
  ownerType: PRODUCT, namespace: "custom", key: "size_chart", name: "Size chart", type: "metaobject_reference",
  validations: [{ name: "metaobject_definition_id", value: "gid://shopify/MetaobjectDefinition/..." }],
  access: { storefront: PUBLIC_READ } }) {
  createdDefinition { id } userErrors { field message code } } }
```

c. The chart entry (`metaobjectCreate` with `type: "size_chart"`) and the link (`metafieldsSet` with `type: "metaobject_reference"`, `value` the entry id): same shapes as W4, schema-checked. A `rich_text_field` value is Shopify's rich text JSON, not HTML; if that is awkward, store the table as `multi_line_text_field` rows instead.

An FAQ works the same way with fields `question` and `answer`, linked as `list.metaobject_reference`.

The storefront still needs a theme block that reads the metafield. Build it with `editing-themes`, check desktop and mobile with `theme_screenshot`, and commit only after a yes. Not built in the test run.

## Not used here

- `productVariantsBulkUpdate` changes prices, SKUs and barcodes; prices belong to `pricing-strategy` (G8) and barcodes only come from the merchant. Its schema notes a default limit of 2048 variants per product (checked 2026-12-21).
- Theme publishing: never without a separate yes.
- Policies: the preview store refuses the policies scope; ask the merchant for the return window and shipping times.
