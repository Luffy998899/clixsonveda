# Ayurveda Shopify theme: Kapiva reference analysis

Reviewed: 7 December 2026. Reference: https://kapiva.in/

## Confirmed user direction

- Kapiva is an inspiration for this project's custom Ayurveda Shopify theme.
- Build an original store that is more trustworthy and easier to shop.
- Complete reference analysis first; next work is the theme plan, colour palette, typography and page composition.
- Final colours, brand name, target audience and catalogue priorities are not approved yet.
- The earlier House of Suniyara review was a separate jewellery reference, not the Ayurveda brand identity.

## Review scope and limits

Inspected the homepage at desktop and mobile widths, Dia Free Juice product detail, an ingredient-research report panel, and checkout entry after adding the default pack. Read the public sugar-management collection page. No phone number was entered, no OTP requested, no order placed. Removed the test paid item; the site returned to the product page. No analytics, performance benchmark, full accessibility audit or independent validation of medical claims was performed. Observed UX issues are hypotheses for our design, not measured conversion losses.

Sources:
- https://kapiva.in/
- https://kapiva.in/kapiva-dia-free-juice-1-l/
- https://kapiva.in/solution/sugar-management/
- Live checkout reached from the product's Go to Cart control.

## What works and why it matters

1. Concern-led discovery: homepage concern chips and collection subcategories let buyers begin with their need rather than knowing a herb or product name.
2. Prominent search supports both concerns and categories.
3. Consistent olive/sage greens, white surfaces, dark text, clean sans-serif typography and product/ingredient photography communicate modern Ayurveda.
4. Product pages combine benefits, ingredients, usage steps, suitability, FAQs, ratings, pack choices and delivery information.
5. Evidence panels provide a route to ingredient publications. In the inspected panel, users could select Karela, Jamun, Methi and Vijaysar and see a clinical-study control.
6. Multiple duration/pack choices make repeat-use purchasing convenient. Mobile sticky purchase controls keep the next action available.
7. Telephone assistance and expert consultation messaging support hesitant buyers, if an equivalent service genuinely exists for our store.
8. The tested promotional ghee gift appeared automatically at checkout.

## Opportunities to improve in our implementation

### Evidence and trust

- Clearly separate traditional use, ingredient research, finished-product clinical research and batch safety testing. These answer different questions.
- Do not imply ingredient research proves the efficacy of the finished formulation.
- Evidence cards should explain what was tested, who performed it, date, product/batch covered and limitations. Link actual reports when available.
- Kapiva's inspected product text describes an open-label single-arm evaluation and includes limitations. Make limitations readable beside the relevant claim, rather than relying on fine print.
- The inspected proof area paired a Clinical Report title with independent safety-test messaging. Our card labels must accurately describe the report type.
- Use real experts and verifiable qualifications only. No invented reviews, unsupported rankings, certification logos or cure promises.
- Provide full ingredients with amounts where applicable, label photos, allergens, product-specific precautions, usage, storage and manufacturer details. Publish applicable licence details based on the actual product classification.

### Offer and purchase clarity

- The site repeatedly promotes an app and app-only coins. Keep the web purchase complete and understandable without requiring a separate app journey.
- Show pack size, units, total quantity, price and comparable unit cost. Explain a duration only when supported by labelled usage.
- State prepaid-discount conditions next to the price. In the test, the product price was Rs 1,099 while checkout displayed Rs 1,044.05 with a 5% online-payment message.
- Keep consultation promises consistent: the product view displayed three free consultations, while checkout displayed four.
- Use one shipping-threshold source. The checkout initially rendered a 699 threshold and settled to 700; avoid exposing provisional values as settled facts.
- Prefer relevant complementary products. The tested sugar-support checkout suggested skincare; our recommendations should follow actual buyer relevance and should not imply unsupported combined health benefits.
- Avoid preselected promotional-message consent; make assistance available without requiring marketing opt-in.

### Layout and execution

- Use a compact header and one clear primary hero. App banners, rotating campaigns and repeated reassurance strips add visual competition.
- Keep important content in readable HTML rather than relying on text embedded in images.
- Make complete product information easy to find with anchored sections and concise summaries.
- Reserve space for offers/reviews during loading. Initial observations showed provisional zero coins, no offers and no review text before populated states appeared; do not represent those as final failures.
- Provide accessible names for icon controls, large mobile tap targets, visible focus and reduced-motion support.

## Recommended planning direction (proposal, not approved design)

Positioning: modern Ayurveda, clear information, verifiable quality and calm purchasing.

Homepage: compact announcement and header; focused hero; shop by concern; curated bestsellers; quality/evidence explanation; ingredient education; genuine reviews; expert support if offered; delivery/returns reassurance and footer.

Product: gallery; concise intended-use summary; genuine ratings; pack selector and comparable cost; price and offer terms; delivery; primary add-to-cart; ingredients and usage; precautions; evidence; reviews and FAQs. Sticky mobile purchase bar must reflect the selected variant and price.

Collection: concern explanation; relevant filters for format, ingredient, size and price; consistent cards; useful comparison. Keep collections aligned to the actual catalogue.

Provisional colour direction: deep botanical green for primary controls, warm ivory for foundations, pale sage for supporting surfaces, charcoal for text, and a restrained warm accent. Exact values and contrast must be chosen during the next planning stage after reviewing branding and packaging. Avoid treating green itself as proof of safety or efficacy.

## Next planning inputs

Confirm the final brand name/logo, initial product range, priority customer needs, packaging/photos, available evidence and expert services, and delivery/return/payment policies. Then define colour tokens, typography, components and page wireframes. Measure purchase conversion and revenue per session, with margin, refunds and COD/RTO as guardrails. Do not promise an uplift without testing.

## Shopify implementation boundaries

Use the repository's existing Liquid sections, theme blocks, snippets, settings and components. Follow Agents.md. Preserve merchant settings, schema IDs, translations, stylesheet ownership and product-form semantics. Keep evidence and product information in structured product data/metafields/metaobjects where appropriate. Checkout capabilities and app ownership must be verified separately; theme code cannot be assumed to control every checkout screen. Do not copy Kapiva's identity, photography or text.
