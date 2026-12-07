# Ayurveda theme foundation

User-approved colour placement: black navbar, white content, pastel-green components, white footer.

## Tokens

| Role | Value |
| --- | --- |
| Navbar background | `#000000` |
| Navbar foreground | `#FFFFFF` |
| Content and footer | `#FFFFFF` |
| Component surfaces and primary buttons | `#DCEBD5` |
| Content and button text | `#111111` |

Colours are implemented through existing theme settings and scoped contrast helpers. Keep complete-colour and RGB tokens paired through those helpers. No global CSS override is needed.

## Homepage layout

- Existing announcement region with a pastel-green surface.
- Existing sticky black header, white navigation text, native search/cart/mobile navigation.
- White introductory section: editable heading, body and collection link next to a pastel-green typographic panel. Stack groups on mobile using existing section layout controls.
- Existing product grid: four columns on desktop, two on mobile; pastel-green cards with square media, actual catalogue titles and prices. Theme placeholders remain until products are configured.
- White section containing an editable pastel-green ingredient-information panel.
- Existing white newsletter/footer and policy utilities. Generic social URLs are cleared until real profiles are supplied.

## Implementation

Reuse existing `section`, `group`, `text`, `button`, `product-list`, header and footer components. Copy is merchant-editable. No invented certifications, reviews, clinical claims, product imagery or offers. Shop name/logo and navigation continue to come from store configuration.

Kapiva remains the information-architecture reference; see docs/kapiva-reference-analysis.md. This foundation does not reproduce Kapiva's identity or claims.

## Verification

Validate configured sections and nested blocks against their current embedded schemas; preserve static block IDs and ordered children. Run `shopify theme check --path D:\shopify` and `shopify theme dev --path D:\shopify --store <store>.myshopify.com` when Shopify CLI and store authentication are available. Check desktop/mobile layout, black-header contrast, search, menu, cart and newsletter in the actual Shopify renderer before publishing.
