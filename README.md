# 7 Senses — DVR Enterprises Digital Menu

Static, mobile-first English/Telugu digital menu for 7 Senses Multi Cuisine Restaurant, Bhimavaram.

## Run
Open `index.html` directly in a browser, or run:
```bash
python -m http.server 8000
```

## Files
- `index.html` — landing page, featured dishes, full menu, Google review CTA, terms and contact.
- `review.html` and `review.js` — dedicated bilingual review landing page, ready for the official Google review URL and later QR generation.
- `style.css` — responsive layout and typography.
- `menu-data.js` — line-by-line menu transcribed in the original printed-page order.
- `app.js` — bilingual interface, bilingual dish names and categories, search and filters.
- `assets/dvr-7-senses-logo.webp` — exact supplied primary logo artwork with its white canvas removed; no SVG recreation.

## Language and typography
- English and Telugu item/category names are displayed together with equal visual priority.
- The interface language toggle changes supporting UI copy; it does not hide either menu language.
- Noto Sans Telugu is used for readable Telugu body text; Noto Serif Telugu is used for display headings.
- Telugu names were transcribed from the supplied menu artwork and should be proofread by the restaurant before launch.

## Menu data notes
- The current supplied menu images yield 246 separately listed menu rows across 31 sections (including separately printed duplicate-heading sections). Multi-option rows can represent more than one selectable variant, so this row count is not a claim that the restaurant's complete product catalogue has exactly 246 variants.
- Item names, category sequence and printed prices are taken from the supplied menu-page images.
- The printed menu contains two separate "Non-Veg Curries" sections on different pages. Both are preserved separately at their respective positions.
- The Red Bull / Energy Drinks section is included between Fresh Drinks and Mocktails, matching the supplied page sequence.
- Three special biryani options have a dash in the printed price column; no price is invented.
- The Swiggy receipt was reference-only and was not used to alter menu prices or add billing features.
- Dish photographs are not invented. The text-first menu can be enriched with owner-approved dish photography later.

## Google Reviews
The review button is prepared but does not redirect until the owner provides the exact Google Business Profile "Get more reviews" link. A dedicated bilingual `review.html` QR landing page is prepared; its final QR code should be generated after the site has a public URL and the official review link is configured. A direct review link and a static QR image do not require Places API.

## Social account
- Instagram: [@dvr7senses](https://www.instagram.com/dvr7senses/). The profile link is included in the site footer and review landing page.

## Scope
This is a standalone static website. It does not modify the restaurant's existing website and does not include ordering, payments, billing, or an administration backend unless later requested.


## Category photographs
- The homepage has one image placeholder per menu category, in printed-menu order.
- Add category images to `assets/categories/` using the exact filenames in `assets/categories/README.md`. Use a landscape 16:10 crop, ideally 1200 × 750 px.
- Missing photographs remain as labelled placeholder cards; the layout does not depend on images being available.

## Chef Specials page
- `specials.html` is a separate page linked from the homepage navigation and the featured-specials section.
- `specials.js` reads all rows marked as special directly from `menu-data.js`, preserving their original order and prices.
- Items whose printed price is a dash remain unpriced; the page does not invent a price.
