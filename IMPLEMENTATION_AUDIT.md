# 7 Senses implementation audit

**Review date:** 8 December 2026  
**Repository:** `shiva31rama-cell/7-sense-multi-cusine-restaurant`  
**Branch:** `main`  
**Review type:** source-code and responsive-CSS inspection. A real browser/device rendering pass has not been completed.

## Scope reviewed

Reviewed the current HTML entry points (`index.html`, `menu.html`, `specials.html`, `review.html`), shared stylesheet, page scripts, language handling, menu dataset references, and asset tree. The printed menu data remains the source of truth and was not changed in this implementation.

## Implemented in this pass

- Added four persistent themes: Standard, Dark, Saffron, and Ocean.
- Added a theme picker to the shared headers and the review landing page.
- Theme preference is stored under `7senses-theme` and is restored before the main stylesheet renders to reduce theme flash.
- Added theme-aware colors for page backgrounds, cards, menu controls, category surfaces, review card, and footer.
- Added Telugu labels to the menu's four food filters.
- Corrected two translated headings so the language switch no longer removes their inline line-break/emphasis markup.
- Removed the arbitrary 15-item cap from the dedicated Signature Dishes page; it now renders every row marked as a special in the menu dataset.
- Added list-item semantics to rendered menu dish cards.

## Confirmed pending owner inputs / content

| Item | Current state | Required next input |
|---|---|---|
| Production reports / final production details | Not supplied | Owner-provided report content |
| Special-dish measures / serving measures | Not supplied | Exact owner-provided measures; do not estimate |
| Google review destination | Not configured; review CTA remains disabled | Exact official Google Business Profile review URL |
| Category photography | No category photographs are currently present; 31 filename slots are documented | Approved restaurant/category photographs |
| Individual dish photography | No individual dish photographs are currently present | Approved, correctly named dish photographs |
| WhatsApp registration | Header uses the listed mobile number +91 95425 11117 | Confirm this number is WhatsApp-enabled and official |

No missing owner-supplied facts have been fabricated.

## Code-review findings and remaining risks

### High priority before public launch
1. **Photography is incomplete.** The UI currently falls back to branded placeholders. This is intentional rather than a broken image request, but visual food discovery is not complete until approved photographs are supplied.
2. **Google Reviews is not live.** The review page button is intentionally disabled until the official URL is available.
3. **WhatsApp destination needs owner verification.** The mobile number is already listed as a contact number, but WhatsApp registration has not been confirmed.
4. **Some site copy remains English when Telugu is selected.** The menu filters are now translated, but several static homepage, footer, menu-note, and signature-page labels still need a complete Telugu content pass.

### Responsive layout risks found by stylesheet inspection
- The menu deliberately retains two item columns down to narrow phone widths. At 320–370 px, the CSS reduces type and padding substantially; long English/Telugu dish names may still wrap densely. This needs visual checking on actual narrow screens.
- Header controls become compact at mobile breakpoints. The new theme picker adds one small control; verify the header does not wrap or clip at 320 px, especially with Telugu language enabled.
- The search suggestion panel is capped by viewport height on mobile. Check that it remains usable with the on-screen keyboard open and does not cover the search input.
- Sticky header plus sticky menu tools consume a noticeable portion of phone viewport height. Check scroll offsets and category jumps on iOS Safari and Android Chrome.
- Desktop grids use three signature/special columns and four category-preview columns at wide sizes. Check text lengths and image proportions at 1024, 1280, and 1440 px.

## Browser QA still required

This pass did **not** claim visual QA. Before calling the site production-ready, test the pages in a real browser at:

- **Phone:** 320 × 568, 360 × 800, 390 × 844, and 430 × 932.
- **Tablet:** 768 × 1024 and 1024 × 768.
- **Desktop:** 1280 × 800 and 1440 × 900.

For every viewport, inspect all four themes. On the menu page, also test search suggestions with the keyboard open, Veg / Non-Veg / Spicy filters, category rail tracking while scrolling both directions, deep category links, clear/reset, and dish selection. Verify language and theme preferences remain intact when navigating between pages and after a reload.

## Scope boundary

This repository is a responsive static website, not a native Android/iOS application. The mobile/desktop checks above therefore refer to website views at mobile and desktop viewport sizes. Ordering, payment, billing, an admin backend, and native app screens are outside the current implementation scope.
