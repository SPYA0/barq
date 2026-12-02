# البرق للحاسبات (Al-Barq Computers) — shop website

Demo shop site Ahmed (GitHub: SPYA0) built for the Facebook page
https://www.facebook.com/profile.php?id=100078281893300
(البرق للحاسبات / عمارة الجادرجي — gaming PCs, monitors, accessories, Mansour, Baghdad).

## Structure
```
public/
  index.html     page markup (Arabic, RTL). Sections: simple hero → facts → products grid (PCs and
                 monitors in the SAME card, filter chips الكل/التجميعات/الشاشات) → installments
                 → services + custom-build form → gallery → visit → footer
  styles.css     all styling. Theme = CSS variables in :root (indigo #120E3A + lightning amber #FFB51C,
                 taken from the page's logo/cover). Re-theme by editing :root only.
  app.js         vanilla JS: product grid + filters, details dialog,
                 cart (localStorage key "barq-cart-v1"), WhatsApp checkout, custom-build form.
  products.js    SHOP (phones, address, hours, links) + PRODUCTS (10 items) + SPEC_LABELS.
  img/           product cut-outs (*.webp), original FB posters (*-poster.webp), work-*.webp
                 (real build photos from the page's reels), cover.webp, logo-full.webp
wrangler.jsonc   Cloudflare Worker, static assets only (`npx wrangler deploy`)
```

## Catalogue (Ahmed asked for 10 products only)
- 5 ready builds, prices from the 29 Nov 2026 post (1,300,000 → 3,000,000 IQD).
- PCs and monitors are listed the same way (Ahmed asked for PCs to be "normal with the monitors";
  an earlier budget-picker hero + comparison table was removed). Grid order: PCs then monitors,
  cheapest first; 5 columns on wide screens = one row of PCs, one row of monitors.
- `chips` on each product = the 3–4 short specs shown on its card; `specs` = full list in the dialog.
- 5 monitors (AOC 24G11ZE, Q27G40E, C27G4Z from the 12 Nov 2026 post; Samsung Odyssey G4 and
  Gigabyte M28U from 21 Nov 2026 posts).
- Each product has `src` = date of the post the price came from (shown in the details dialog).
- The same page also posts RTX 5060–5090 cards, VENOM/MSI/Gigabyte monitors, Redragon/HyperX
  accessories, gaming chairs/tables — not added because of the 10-product limit.

## Contacts used
- WhatsApp orders → 9647877733050 (the page's WhatsApp button).
- Call → 07700736629 (number on all 2026 posts). 07745308724 is the OLD number (2024–25 posts and
  the original cover) — the cover image was cropped so the old number is not shown.
- Hours: daily 10:00–20:30 (from posts). Address: Mansour, Al-Jadirji building, Al-Amirat St
  intersection, ground floor.

## How images were made (repeat for new products)
- Full-size images scraped from the FB photo viewer (built-in browser, ArrowRight through the set).
- PCs: background removed with `rembg` (model `isnet-general-use`) from the left half of the poster.
- Monitors: rembg fails (it cuts the character on the screen), so the monitor area is cropped and
  given a feathered rounded alpha edge so it blends into the dark card.

## To confirm with the shop
- Prices change with the market (footer note says so).
- Delivery fee per province is unknown → checkout says "تتحدد حسب المحافظة".
- Installment terms (Ki Card / Rafidain MasterCard) — the site only says "ask on WhatsApp".
- Warranty wording kept general ("ضمان حقيقي" as on the posters).

## Not done yet
- Admin Orders APK (see SPYA0/ashur ADMIN-APP.md) — not requested for this shop.
- Not deployed; no custom domain.
