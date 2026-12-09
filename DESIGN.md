# Clixsonveda Ayurveda storefront design system

## Reference observations

House of Suniyara’s public homepage was inspected using computed browser styles at the six widths below. Values are rounded CSS pixels. Swiper retained some dimensions across viewport changes. A settled 1440 px capture showed a 576 px tall image with a separate pagination strip, while the 375 px capture showed a 469 px image with its own pagination strip.

| Width | Announcement | Navigation | Hero section | Second ticker | Category tile | Featured tile | First product image | Showcase content width |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 375 | 34 | 165 | 493 | 47 | 110 | 161 × 168 | 170 × 170 | 345 |
| 430 | 34 | 165 | 493 | 47 | 128 | 188 × 197 | 170 × 170 | 400 |
| 768 | 34 | 165 | 816 | 47 | 241 | 357 × 373 | 349 × 349 | 738 |
| 1024 | 34 | 73 | 434 | 47 | 123 | 482 × 271 | 310 × 310 | 994 |
| 1440 | 34 | 73 | 434 | 47 | 170 | 478 × 269 | 310 × 310 | 1346 |
| 1920 | 36 | 73 | 792 | 52 | 170 | 470 × 265 | 305 × 305 | 1344 |

Nunito Sans is the reference’s computed storefront family. Desktop navigation is 500 weight at 12.6, 15 and 15.8 px across the desktop samples, with 12.75, 26.25 and 27.64 px menu gaps. Showcase headings are 22/26 px on mobile and 26/31 px on desktop at weight 600. Product titles are 12/18 px, weight 400. Footer body is 13 px. Reference showcase media has 12 px upper corners while many other surfaces have square edges. The two headline marquees run 40-second cycles. The hero offers arrows and pagination on desktop, swipe-based presentation and pagination on mobile. Desktop menu groups have wide dropdowns. Enter opened the Women menu and Escape dismissed it. The measured desktop header was static. The mobile header presents menu and wishlist at left, centered logo, search and cart at right, and a horizontal category row. A floating back-to-top control appears after scrolling. Homepage order includes campaign, ticker, categories, promotions, timed offer, product rails, editorial collections, trending and category rails, occasions, creator content, benefits, brand information and footer. Source: https://www.houseofsuniyara.com/

## 1. Brand direction

Clixsonveda is an Ayurveda storefront. Use a black-and-white interface with full-colour Clixsonveda campaign artwork, botanical photography and actual merchant product photography. Warm amber packaging, green botanicals and natural ingredient colours belong in the images. Use a spaced uppercase wordmark, short campaign copy, and compact shopping controls. Homepage collection banners place their titles over the images. Avoid unverified health or ingredient claims.

## 2. Colour

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#000000` | Text, icons, primary actions, announcement and footer |
| Paper | `#FFFFFF` | Main canvas, reverse text, secondary controls |
| Muted | black at 64% | Secondary text and previous prices |
| Line | black at 18% | Dividers and controls |
| Wash | black at 5% | Media backgrounds and hover |
| Reverse line | white at 28% | Borders on black |

Preserve original colour across brand, campaign, botanical, discovery and Shopify product media. Apply the monochrome palette to navigation, controls and content surfaces. Use the same interface palette across templates and Dawn schemes.

## 3. Typography

Use Shopify’s Nunito Sans when available, with a system sans-serif fallback. Body is 15/23 px at 400. Navigation is 13–15 px at 600. Wordmark is 18–23 px at 800 with 0.11em tracking. Section titles are 22/26 px on phones and 28/33 px on desktop at 700. Display copy is 34–76 px at 800 with tight tracking and line-height of 0.98. Product names and prices are 13–14 px with 1.4 line-height. Actions and utility labels are 12–13 px at 700. Footer copy is 13/20 px.

## 4. Header and navigation

At 990 px and above, the header is 72 px with wordmark left, centered navigation, and search, account when enabled, wishlist and bag at right. At 990–1149 px, header gutters are 20 px and menu gaps are 8 px with 12 px labels. Wider desktop widths use the shared gutter and up to 24 px menu gaps. Shopify menus govern links and nested disclosure. The editable fallback navigation supplies catalog search routes while collections are being assigned. The announcement strip and navigation stick together at the top on desktop and mobile. Anchor scrolling and sticky product details clear the measured height of the stack.

## 5. Announcement

Black with white 12 px type. The top strip is 34 px and the campaign strip is 46 px. Editable message blocks, bullet separators, 40-second default loop, leftward direction by default. Duplicate groups are hidden from assistive technology. Pause on hover or through a text control that appears on keyboard focus and takes no space. Under reduced motion the strip becomes a static, keyboard-scrollable line.

## 6. Campaign hero

Four slots, each with separate desktop and mobile images, optional heading and CTA, and a linked shopping path. Full-bleed desktop campaigns use a height of `clamp(420px, 40vw, 768px)`. Wide artwork with intentional negative space can use a left overlay. Detail-led campaigns use 60/40 media/copy columns. Smartphone photography uses a 5:4 crop and tablet media uses 16:9. Mobile copy flows below the photograph. Preserve the artwork’s original colours and crop around the focal point. Keep indicators and previous/next in a separate 44 px control row. Five-second rotation and 320 ms transition with hover/focus suspension, swipe and keyboard arrows. Manual slide navigation stops rotation. A text control appears only on keyboard focus. Expose current slide and keep inactive links out of the focus order.

## 7. Spacing

Gutters 16 px below 750 px, 24 px through 989 px, 32 px from 990 px, and 40 px from 1440 px. Content maximum 1440 px including gutters. Base section top/bottom spacing 28 px mobile and 48 px desktop. Section titles have 16–24 px of space before their content. Use 12 px mobile and 20 px desktop grid gaps. Full-bleed bands meet the hero and each other without a gap.

## 8. Product card

Square Shopify product media with square edges, a fine card border and a cover crop. Swap to the first alternate product photo on hover-capable devices and on keyboard focus of the product link. Use a round wishlist control at top right, a compact ribbon at top left and a rating chip at bottom right when genuine rating and count data exists. Show current and compare-at prices above the title, with the black quick-add button aligned to the price row. The `bestseller` Shopify product tag controls the Best Seller ribbon, while sold-out status takes priority. Single default variants use native add; variant options, quantity rules and selling plans use Dawn’s quick view or the full product form as required. Missing catalog images can show a plain text state.

## 9. Collection rails

Use scroll snap with a partial next card on phones, about three cards on tablet and configurable four/five on desktop. Desktop and mobile controls advance by one visible group. Hide unavailable controls when there is no overflow. Use collection-backed View All links, and collapse unassigned or empty rails. Homepage collection banners form a two-column grid with centered white titles and optional Explore pills over the photos. The grid stands on its own below the campaign ticker. Category and editorial discovery scroll horizontally where needed.

## 10. Controls and icons

Use thin monochrome icons with 44 px interaction targets. Primary buttons are rectangular with black fill and white text. Secondary buttons use a one-pixel stroke. Use underlined text links for navigation in editorial blocks and collection headings. Allow enough room for full labels at narrow viewports. Show visible focus rings on light and dark surfaces.

## 11. Media

Square product cards, 16:9 homepage collection banners, 4:3 editorial tiles and 4:5 customer story media. Wide campaign artwork has a separate mobile crop. Use `object-fit: cover` with focal point control for campaign and editorial artwork, and uncropped media in the native product gallery. Bundled Clixsonveda campaign and ingredient artwork is editorial. Product cards exclusively use actual Shopify product media. Approved customer and creator content is supplied by the merchant.

## 12. Responsive breakpoints

| Width | Behavior |
| --- | --- |
| 0–749 px | Mobile drawer and category row, stacked campaign, two-column discovery and catalog grid |
| 750–989 px | Mobile header, wider mobile campaign crop, three-column catalog grid |
| 990–1439 px | Desktop navigation, split campaign, two-column homepage collection banners, desktop rails |
| 1440 px and above | 40 px outer gutters at full width, shared maximum content width, full-bleed campaign |

## 13. Mobile navigation

Centered wordmark, menu and wishlist at left, search and bag at right. Horizontally scrollable text category row under the controls. Native Dawn mobile drawer supports nested links, close, Escape and focus restoration. Search opens the same predictive search surface on both layouts.

## 14. Footer

Black footer with newsletter band and a multi-column brand, navigation, support and policy area. Use two columns on phones, with brand spanning the panel. Render published policies and configured social accounts. Payment marks come from active Shopify methods. Footer copyright and privacy controls stay compact. Provide back-to-top from the footer.

## 15. Motion

160–320 ms ease-out for transitions. Marquee direction and duration are editable. Touch swipe is native to scrollable rails. Campaign autoplay is user controllable and suspends while the pointer/focus is within the carousel, during editor block selection, and in a hidden tab. Under reduced motion remove continuous movement, smooth scrolling and cosmetic transitions.

## 16. Accessibility

Preserve Dawn’s skip link, landmarks, keyboard interactions, native form labels and shopper-facing error feedback. Use unique IDs, accessible control names, and descriptive alternative text when photos convey information. Carousel clones and inactive slides are hidden from assistive technology. Keyboard users can operate menus, filters, forms, rails, drawers and campaign controls. Cart and wishlist updates provide announcements. Honour reduced-motion preferences.

## 17. Reusable implementation tokens

The shared stylesheet owns `--cv-ink`, `--cv-paper`, `--cv-muted`, `--cv-line`, `--cv-wash`, `--cv-gutter`, `--cv-width`, `--cv-section`, `--cv-gap`, `--cv-target` and `--cv-motion`. Dawn’s color schemes, font pickers, forms and spacing settings supply theme-level defaults. Reuse shared section header, rail, discovery and icon styles across all rendered sections.

## 18. Page rules

- Home: announcement, compact navigation, four-slide hero, editorial ticker, four collection banners, optional dated offer, product rails, everyday rituals, trending, hand-picked ingredients, routines, creator content and verified benefits, then footer. Offer visibility requires an enabled section and a valid future expiry entered with a time zone. Omit empty merchant-driven sections.
- Product: native gallery with thumbnails, desktop two-column layout, selectable variants, quantity, current price, native cart and eligible dynamic checkout, product details and configured policies, recommendations, and a mobile sticky purchase action tied to the live variant form.
- Customer stories: use the same approved photo, video and quote cards on the homepage and optional page template. The homepage uses a swipeable portrait rail and the page uses a responsive grid. Use 4:5 media with rounded corners. Load video controls only after someone chooses to play a clip. Hide blocks without merchant content.
- Collection: full title and description, optional collection banner, Shopify filters and sorting, product grid, and pagination.
- Cart: Dawn bag drawer with live quantities, remove, discounts, subtotal, checkout and empty state. The cart page remains a complete shopping fallback.
- Search: overlay with native predictive search and a full results page. Present useful empty states.
- Wishlist: persisted device-local list with remove and native cart access. Products requiring a choice go to variant selection. Avoid exposing stale saved prices as quotes.
