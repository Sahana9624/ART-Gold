# ART Gold website

React + Vite site built from the desktop frames of the "ART Gold Website" Figma file. Phones show the same content in the same order, rearranged to fit (the rules under `max-width: 767px`); the Figma mobile frames are not used.

    npm install
    npm run dev      # local development
    npm run build    # production build in dist/

Routes: `/`, `/about`, `/contact`. The home visit request is a popup on every page.

To enable the gold estimator, set `VITE_GOLD_RATE_URL` in `.env` (see `src/rates.js`).

Languages: English text lives in the components; its Tamil is in `src/i18n/ta.js` (English on the left, Tamil on the right). Tamil-only styling is in `src/styles/tamil.css` and the `html:lang(ta)` rules.
