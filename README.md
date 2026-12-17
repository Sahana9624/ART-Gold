# ART Gold website

React + Vite site built from the "ART Gold Website" Figma file (desktop and 390px mobile frames).

    npm install
    npm run dev      # local development
    npm run build    # production build in dist/

Routes: `/`, `/about`, `/contact`, `/home-visit` (the mobile page; desktop uses a dialog).

To enable the gold estimator, set `VITE_GOLD_RATE_URL` in `.env` (see `src/rates.js`).

Languages: English text lives in the components; its Tamil is in `src/i18n/ta.js` (English on the left, Tamil on the right). Tamil-only styling is in `src/styles/tamil.css` and the `html:lang(ta)` rules.
