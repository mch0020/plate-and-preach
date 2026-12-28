# Daily Plate

Personal calorie and portion tracker. Static site on GitHub Pages; data in Supabase (`plate_docs`, one row per day plus `foods`, owner-only).

- `index.html` – page markup
- `css/base.css`, `css/late.css` – styles (load order matters)
- `js/01-auth-sync.js` – sign-in and Supabase storage
- `js/03-app.js` – main app: foods, meals, plate, top card, weight, report
- `js/05-edit-logged.js` – editing a logged item
- `js/10-my-foods.js` – My foods / Edit food
- `js/11-icon-picker.js`, `js/07-icon-upload.js` – icons
- `js/12-search-screen.js` – full-screen food search above the keyboard
- `js/13-food-lookup.js` – Open Food Facts name lookup and barcode scan
- `icons/` – food icons (`b/` built-in, `c/` custom)
- `sw.js`, `manifest.json` – installable app
