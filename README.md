# SABAN Food Court & Travel Lounge — Website

A calm, editorial, mobile-first, bilingual (**English / தமிழ்**) website for **SABAN Food Court & Travel Lounge** (`4.0 ★`, 34 Google reviews) and sister outlet **SABAN Cafe** (`4.1 ★`, 543 Google reviews / 547 Justdial ratings) on NH-79 in Tamil Nadu.

No build step or framework required — pure HTML, CSS, and vanilla JS driven by a single config file (`saban-config.js`).

## Quick Preview

```bash
python -m http.server 8770 --directory C:\Users\dhoni\.gemini\antigravity\scratch\saban-food-court
```
Then open `http://localhost:8770/`.

## Design System
- **Original v5 warm hospitality aesthetic:** Deep espresso (`#1a1412`), saffron/amber gold (`#d97706` / `#f59e0b`), warm cream (`#fcf8f3` / `#fffaf2`), terracotta accents, signage yellow (`#facc15`), rounded cards with warm soft shadows & hover lift, rounded pill buttons/badges/toggle, hero pills, gold `₹` price tags overlaid on every dish photo, and espresso-and-gold `Menu Card (33)` board.
- **Typography:** `Newsreader` (serif display) + `Plus Jakarta Sans` (tabular `₹` prices) + `Noto Sans Tamil`.
- **Authentic Indian details:** Standard FSSAI green/maroon veg/non-veg square marks, dotted-leader printed menu sheet, clean underline tabs, zero glow/glassmorphism/SaaS bounce clutter.

## Files

| File | Purpose |
|---|---|
| `assets/saban-logo.svg` | Crisp vector recreation of the real circular **SABAN cafe — TASTE IN HIGH WAYS** storefront signage logo. |
| `assets/*.jpg` | **37 unique hospitality & dish photos**: all **33/33** café menu items use authentic real-camera food photography (Pexels & Unsplash, `960×720` `4:3`, verified unique SHA-256) plus 4 architectural/counter showcase images (`hero-lounge.jpg`, `travel-lounge-interior.jpg`, `signature-biryani.jpg`, `south-indian-feast.jpg`). |
| `index.html` | Semantic HTML5 layout, split daylight hero, SEO/Open Graph meta, verified JSON-LD `FoodEstablishment` schema, single-row white navbar, solid opaque mobile drawer, cart drawer & lightbox. |
| `styles.css` | Flat editorial hairline stylesheet with classic light-paper `@media print` menu poster styles. |
| `saban-config.js` | Single-file config with verified details, all 33 exact printed SABAN Café menu items & `₹` prices (including `Reg`/`Lrg` sizes), partner counters, 6 attributed Google reviews, and EN/தமிழ் strings. |
| `app.js` | Instant `EN / தமிழ்` toggle (`localStorage`), category tabs, `Veg only` toggle, `Order View` / `Menu Card (33)` switcher, `Print Menu`, WhatsApp Order Bag, dual contact cards, group inquiry form, gallery lightbox & FAQ accordion. |

## Menu Views & Printing
- **`Order View`** (default): Clean 2-column flat restaurant cards with unobstructed `4:3` real food photo, FSSAI veg/non-veg mark, exact tabular `₹` price, `Reg`/`Lrg` size pills, click-to-lightbox, and `+ Add`.
- **`Menu Card (33)`**: Dark espresso (`#141210`) & signage gold (`#facc15`) printed café menu board with circular `assets/saban-logo.svg` header, bold yellow category banners, unique `4:3` real-life dish photos, overlaid gold `₹` price tags, and quick `+ Add`.
- **`Print Menu`**: Calls `window.print()` with `@media print` styling preserving exact espresso & gold menu board colors.

## Verified Live Data (July 2026)
- **SABAN Food Court & Travel Lounge (Flagship):** `4.0 ★ (34 Google reviews)` · Open 24 Hours Daily (Breakfast `7:30 AM – 11:30 AM`) · Opposite Thalaivasal Taluk Office, NH-79, Deviakurichi, TN `636112` · `HPPQ+5H` (`11.5854913, 78.7389735`) · Outlets: `SABAN Café`, `Nagur Biryani`, `Idli Illam`, Juices & Retail Shop · Amenities: Sleeping Pods, free car & bus parking, self-service (`Order Here → Pay First → Self Service`), veg-labelled, kid-friendly *(wheelchair access currently limited; no unverified EV/Wi-Fi claims)*.
- **SABAN Cafe (Sister Outlet, ~2.30 km away):** `4.1 ★ (543 Google reviews / 547 Justdial ratings)` · `6:00 AM – 10:00 PM` daily · Mettupalayam–Cuddalore Rd, Manivilundhan, TN `636121` *(Maruthi Polytechnic College)* · `HPP9+25` (`11.5850297, 78.717893`) · Phone: `+91 78128 10645` (`078128 10645`) · Justdial forwarding: `07947431120`.
- **Printed Menu Card (`SABAN Café` — 33 Exact Items):** Hot Beverages (8), Special Combo (1), Sandwiches (7), Burgers (6), Fries & Wraps (4), Cutlets & Nuggets (4), Fried Momos (3).

## Photo Attribution
- All 33 menu dish photographs (`assets/dish-*.jpg` + the 9 replaced `menu-*.jpg`, `cafe-coffee.jpg`, `grill-snacks.jpg`) are audited real-life photography sourced locally from **Wikimedia Commons**, **Pexels** (`images.pexels.com`, Pexels License), and **Unsplash** (`images.unsplash.com`, Unsplash License) — 33/33 unique SHA-256 hashes, `960×720` (`4:3`), zero duplicates or watermarks.
- `hero-lounge.jpg`, `travel-lounge-interior.jpg`, `signature-biryani.jpg`, and `south-indian-feast.jpg` remain editorial venue/counter showcase images. Replace any file with real on-site photos whenever available.
