# 7 Senses — DVR Enterprises Digital Menu

Static, mobile-first English/Telugu digital menu for 7 Senses Multi Cuisine Restaurant, Bhimavaram.

## Pages

- `index.html` — welcome page, signature-dish preview, category gallery and restaurant contact details.
- `menu.html` — full bilingual menu with search, Veg / Non-Veg / Spicy filters and sticky category navigation.
- `specials.html` — separate signature-dishes page, listing every dish marked as special in the supplied printed menu.
- `review.html` — bilingual Google review landing page. The official Google review destination is not activated until the restaurant supplies the exact link.

All internal navigation uses normal same-tab page links. The menu and signature-dishes experiences are separate pages, not scroll sections on the homepage.

## Run locally (Windows PowerShell)

From the repository root:

```powershell
python -m http.server 5500
```

Open `http://localhost:5500`. Python's `py` launcher is not required; use `python` when that is the command available on your Windows installation. The site is static HTML, CSS and JavaScript, so npm is not required.

## Menu content and preservation

- `menu-data.js` — source of truth for every category, English/Telugu name, printed price, food type and special/spicy marker.
- The currently supplied printed-menu photos yield 246 separately listed menu rows across 31 categories.
- The original printed category sequence is preserved, including the two separate Non-Veg Curries sections.
- Prices are displayed as transcribed. A dash (—) remains unpriced; no estimate is inserted.
- Dish/category names and prices should be confirmed by the restaurant before production use.

## Design and behaviour

- The welcome page follows a hospitality-focused welcome → signature dishes → category discovery → visit/contact flow inspired by the supplied Suprabhath reference repository.
- The 7 Senses logo, name, content and forest-green / warm-gold identity remain specific to 7 Senses.
- `menu.html` has a sticky header and sticky search/filter/category toolbar. The active category chip tracks vertical scrolling and horizontally recentres within the category strip.
- Menu entries are displayed in two columns on phones and larger screens. Each category fills its left item column top-to-bottom, then continues in the right column.
- Search matches English and Telugu dish names and category labels.
- The full signature page reads special markers directly from `menu-data.js`; it does not maintain a separate duplicate menu list.
- Category photos are expected in `assets/categories/`, named as documented in `assets/categories/README.md`. Missing images show branded placeholders until approved photos are supplied.

## Source files

- `index.html` / `app.js` — welcome page.
- `menu.html` / `menu.js` — menu browser.
- `specials.html` / `specials.js` — signature dishes.
- `review.html` / `review.js` — review landing page.
- `style.css` — shared visual system and responsive layouts.
- `menu-data.js` — menu source data.

## Google Reviews and social

- Instagram: [@dvr7senses](https://www.instagram.com/dvr7senses/)
- The Google review button remains inactive until the official Google Business Profile review link is supplied and verified.
- No Google Places API or invented review URL is used.

## Scope

This is a standalone static digital menu. It does not modify the earlier restaurant website and does not include ordering, payment, billing or an admin backend.


## Interactive search, language and contact

- Predictive search suggests matching menu items and categories while the customer types. Selecting a dish filters the menu and scrolls directly to that item.
- Suggestions try an individual file under `assets/dishes/`, then the corresponding category photograph, and finally a branded 7S placeholder. See `assets/dishes/README.md`.
- The header language toggle persists English/Telugu preference across the homepage, menu and signature page. Dish names and categories remain visible in both languages.
- Header controls include Instagram, WhatsApp and phone actions.
- WhatsApp is configured to use the existing mobile contact +91 95425 11117. Confirm that this is the restaurant's WhatsApp-enabled number before wider publication.


## Four selectable colour themes

The site now includes four coordinated themes: **Standard** (forest green and warm gold), **Dark**, **Saffron**, and **Ocean**. The theme selector is available from the main page headers and the review page. The selected theme is stored in browser local storage and follows the visitor across the site's pages.

## Current implementation audit

See [IMPLEMENTATION_AUDIT.md](IMPLEMENTATION_AUDIT.md) for the code-review findings, pending owner-supplied content, and the mobile/desktop verification checklist. The audit distinguishes static code checks from browser-based visual QA; it does not claim that unperformed device testing has passed.



## Official restaurant logo

- The active brand image is the owner-uploaded original at `assets/senses-official-logo.png`. The website references this exact file; it is not redrawn or recoloured. CSS crops the square image into a circular display.
- The same transparent asset is used for the favicon, headers, homepage, footer, review page and dish-detail sheet. No alternate invented wordmark or monogram is used.
- The unwanted homepage tagline and its divider have been permanently removed from the page markup and shared styles.


## Site-wide brand lockup correction

- The official transparent utensil emblem is now a separate image element, followed by a separate HTML wordmark: `7 SENSES` and `MULTI CUISINE RESTAURANT`.
- Applied consistently to the homepage, menu page, signature dishes page, footer invitation, footer identity and review landing page.
- The homepage hero now uses a medium circular emblem beside the full brand name; the main welcome heading and its existing bilingual welcome copy and buttons remain in place.
- The menu page's own `THE 7 SENSES COLLECTIONS` and `Explore Our Menu` layout remains separate from the homepage identity.
- Added narrow-screen sizing rules for 370px and 340px widths and explicit theme overrides so the emblem stays transparent and the HTML wordmark stays readable in Standard, Dark, Saffron and Ocean themes.
- Verification performed: all eight JavaScript files pass syntax parsing; CSS braces balance; all four HTML pages reference the official emblem and the intended wordmark markup; obsolete logo asset references are absent from page HTML.
- A live browser screenshot pass was not available during this repository update, so final visual verification on actual mobile and desktop browsers remains outstanding.


## Owner-uploaded logo mapping

- Official crest file: `assets/senses-official-logo.png`.
- This exact uploaded PNG is referenced by the header, homepage hero, menu heading, signature dishes page, review page, footer and dish-detail popup.
- The favicon now references the PNG file.
- The uploaded artwork itself is not edited. CSS applies a circular crop for emblem placements; the separate `7 SENSES` wordmark and `MULTI CUISINE RESTAURANT` descriptor remain HTML text.
