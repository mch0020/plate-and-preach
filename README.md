# RegulATE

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

## Icons
Every icon is a hand-drawn SVG in `icons/d` (foods) and `icons/s` (topic seals). They are cached on the phone once by `sw.js`.
To add one: draw it in `tools/icons/*.py`, run `python3 tools/icons/build.py`, and add `name:label` to `DL` in `js/03-app.js`. If you change an existing drawing, bump `IC` in `sw.js`.
Foods without a chosen icon get one from their name (`DR` in `js/03-app.js`).

Look: `css/label.css` loads last and sets the printed-label style. Single-piece food drawings are in `tools/icons/d.py`; the plate repeats them by the count eaten (`pieces()` in `js/03-app.js`).

The plate, fork and spoon come from `tools/icons/table.py`.

Add food: `.qpin` bar pinned above the tabs. `qFilter()` lists recent foods or matches, `data-q1` logs the last amount in one tap (`qLog()` in `js/03-app.js`).
