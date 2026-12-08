# 7 Senses — DVR Enterprises Digital Menu

Static, mobile-first English/Telugu menu for 7 Senses Multi Cuisine Restaurant, Bhimavaram.

## Run
Open index.html directly in a browser, or run: python -m http.server 8000

## Files
- index.html — landing page, featured specials, menu, Google review CTA, terms and contact.
- style.css — responsive styles.
- menu-data.js — menu data in the uploaded printed-menu order.
- app.js — bilingual UI, search, category navigation and filters.
- assets/dvr-7-senses-logo.webp — supplied primary logo; white canvas removed, artwork not redrawn.

## Accuracy notes
- Item sequence and prices were transcribed from the supplied printed menu images.
- Printed dashes remain dashes; no missing prices have been invented.
- Telugu labels should be owner-checked against the original artwork before public launch.
- The supplied Swiggy receipt shows delivery-channel prices that differ from some printed menu prices. It was not used to overwrite printed-menu prices.
- Dish photographs have not been invented; the menu uses a clear text-first listing until approved dish photos are supplied.

## Google Reviews
The review button is present but intentionally waits for the exact official Google Business Profile review URL from the owner. Do not guess the listing URL. A direct review link does not require Places API.

This project is a static website and can be hosted on GitHub Pages, Cloudflare Pages, Netlify or another static host.
