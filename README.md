# CookBox Daily — Meal-Kit Delivery

A complete, original meal-kit delivery website: weekly recipe menu, plan builder,
checkout with promo and gift-card support, subscription account area, gift cards,
and full front-end accounts. Static HTML/CSS/JS, GitHub Pages compatible,
phone-responsive with a sticky header and sticky mobile call-to-action.

**Design:** fresh editorial meal-kit look — warm cream background, deep herb green
and carrot-orange accents, serif display headlines with a clean sans body, overhead
food photography and rounded cards. Dark/light theme toggle, persisted.

## Pages (15)

- `index.html` — hero ("Dinner decided. Ingredients measured."), 3-step how-it-works,
  featured recipes, live plan selector, dietary collections, reviews, delivery
  postcode checker, FAQ preview, newsletter signup
- `menu.html` — 24 recipes, This week / Next week switch, search, category and
  dietary filters (Meat, Fish, Vegetarian, Vegan, Family, Quick, Calorie Smart,
  High Protein), sort by time/calories/rating/name, favourite hearts, Add to box
  respecting the plan meal count, sticky box summary bar
- `recipe.html?id=…` — photo, time, difficulty, calories and macros, ingredients
  scaled by servings (2/4/6), step-by-step instructions, allergens, chef tip,
  rating and a review form saved locally, related recipes, add to box
- `plans.html` — people (2/4/6) × meals per week (3/4/5/6) with live per-serving,
  per-box, first-box and monthly maths, four priced add-ons (Breakfast Bundle,
  Dessert Duo, Smoothie Pack, Pantry Staples Box), comparison table,
  skip/pause/cancel reassurance
- `how.html` — choosing, delivery days/windows, box contents, cooking, packaging
  and recycling, farm sourcing and sustainability figures
- `checkout.html` — three steps: box review (editable), delivery day/date, time
  window, postcode check and validated address, then promo codes
  (`WELCOME40` = 40% off first box, `FRESH15` = 15%), gift-card balance, card
  formatting and validation (never stored or sent), confirmation with reference
  code, order saved locally
- `dashboard.html` — account area with graceful logged-out state: subscription
  status with skip next week / pause / resume / cancel (confirm modal), upcoming
  box meals, order history with status timeline, favourites, gift cards, profile
  and dietary preferences, CookCoins loyalty points
- `gift.html` — gift-card amounts (preset and custom), recipient, message and
  delivery date; purchase saved locally with a generated code redeemable at checkout
- `about.html`, `contact.html` (validated form, messages saved), `faq.html`
  (accordion with search), `policies.html` (privacy, terms, delivery, allergens)
- `login.html`, `signup.html`, `forgot.html` — front-end accounts; passwords are
  stored only as a per-user salted SHA-256 hash (Web Crypto), never in plain text
  and never sent anywhere; session persists and the header greets the user

## State

Everything persists in `localStorage` under the `cookbox_` prefix: accounts and
session, plan choice and add-ons, box selections, favourites, orders, subscription
status, gift cards, reviews, theme, postcode, newsletter and contact messages.
Every button produces visible feedback (toasts, modals, inline validation).

## Images

34 photographs downloaded from Pexels into `images/` (no hotlinking), each
visually verified on a labelled contact sheet so the subject matches its recipe,
and recorded with source URL and license in `images/SOURCES.md`.

## Local test results (2026-12-20)

- `node --check app.js` — passed
- Internal link/asset scan — every `href`/`src` in the 15 HTML pages and every
  image referenced from JS resolves to an existing file; no dead links
- All 34 images exist, are valid JPEGs, and every one is referenced by the site
- Recipe catalogue count verified: 24 recipes, all with existing photos
- Plan pricing maths cross-checked against the comparison table for all
  people × meals combinations — matches
- Forbidden visible wording scan (case-insensitive) over HTML/JS/CSS — none found
- Password handling inspected — only salted SHA-256 hashes are stored; card
  details are validated in the browser and never persisted
- Served locally over HTTP — all 15 pages, `app.js` and images returned 200
- No headless browser was available in the build environment, so no screenshot
  check was run; layout uses responsive grids with breakpoints at 900px and 560px

Total site size: about 5.1 MB including photography.
