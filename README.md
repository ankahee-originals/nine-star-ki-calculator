# Nine Star Ki Calculator — Ankahee Originals

Version 3.2.0 · React 19 + Vite · Proprietary edition

This bilingual, responsive website uses the supplied corrected Ankahee Originals brand kit and all nine profiles in the supplied documentary dataset. It computes the annual number instantly when a complete valid birth date is entered and highlights the corresponding cell in the Lo Shu grid. The initial example is explicitly labelled.

## Update your existing GitHub repository

1. Extract the ZIP file into a local folder. Open the existing repository `ankahee-originals/nine-star-ki-calculator`.
2. In the repository's Code tab, choose **Add file → Upload files**. Upload the extracted contents (not the ZIP or its enclosing folder). Replace matching paths. Make sure `src/profiles.js` and `public/brand/Ankahee_Wordmark_Red_Arc.png` are uploaded. Old unused `src/content.js` and `public/favicon.svg` can be deleted.
3. Preserve the working `.github/workflows/pages.yml` already created in your repository. If missing, create that path with the included YAML. Settings → Pages → Source must be **GitHub Actions**.
4. Commit directly to `main`. The workflow installs dependencies, runs tests, builds `dist`, copies runtime license notices and deploys it. Open Actions to check the result. Run the workflow manually only if it did not start automatically.
5. Open Settings → Pages to confirm the deployment URL, normally `https://ankahee-originals.github.io/nine-star-ki-calculator/`.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm install
npm test
npm run dev
```

For production: `npm run build`, then `npm run preview`. The source `index.html` is not a standalone website. Dependencies are bundled; no runtime CDN, API, external font request, tracking or backend is required. The supplied brand kit includes no font files, so locally installed suggested fonts or system fallbacks are used.

## Content, design and calculation

- `src/profiles.js`: exact supplied nine-profile dataset, including bilingual element, role, gift, daily life, shadow, summary, sample years, five-element association, accent and grid position. Hindi translations for the five-element label are added in the UI. Chapter timestamps are displayed as supplied, not independently verified. Set your own documentary URL in `src/links.js` (see below). Until configured, the documentary button searches your channel and no timestamp link is shown.
- `src/calculate.js`: fixed February 4 rule, digit reduction, 11 minus reduced digit, 10 maps to 1; date validation rejects impossible and future dates. This is the annual number only. Exact solar-term boundaries in other traditions can differ.
- `public/brand/`: original kit assets and web-size derivatives. Header/footer wordmark is cropped from the supplied Profile_1080.png with its original red upper brush arc and gold lettering; the favicon and touch icons are resized versions of the circular channel profile artwork. No A monogram is referenced. Palette and guidelines are preserved. The global theme uses the five exact palette colors with translucent derivatives; result accents use the dataset's colors. Decorative SVG mandala is an original UI motif, not a source artifact.
- Lo Shu orientation comes directly from the dataset: 4–9–2 / 3–5–7 / 8–1–6. Every row, column and diagonal sums to 15.
- Profiles are traditional interpretations for reflection, not scientifically validated personality assessments or predictions.

## Privacy and proprietary ownership

The birth date is processed locally and is not stored or transmitted by the app. Sharing the site shares only the page URL; copying the result includes the number and traditional summary, not the date. Hosting providers may retain ordinary access logs.

Copyright © 2026 Ankahee Originals. All rights reserved. The proprietary LICENSE remains in force for application-specific material owned or controlled by the rights holder. Confirm the legal copyright owner and rights in the supplied brand assets and dataset before publication. No claim is made over traditional concepts, methods or third-party components. GitHub's terms and applicable legal exceptions remain in force. Public source can be viewed/forked under GitHub terms; browser code is inspectable. Licensing is not technical copy protection. The production build collects installed React runtime license notices.

## Validation

Earlier version: nine automated Node tests passed, including all four user-supplied examples, all 72 sample-year entries, the Lo Shu arrangement and sums, all bilingual fields, date validation, cutoff and digit reduction. Chromium interaction checks passed for all nine result/grid combinations, invalid input clearing, Hindi switching, official logo rendering and 390px mobile width. The browser preview used the locally installed React 16 runtime with a preview-only fragment compatibility substitution; the source project targets React 19. npm registry DNS resolution was unavailable here, so the actual React 19 production build and runtime-notice generator are not verified. GitHub Actions will perform that build; no lockfile is bundled. Commit the generated lockfile after the first successful install. No deployment was performed by the assistant.

## Version 3.1 — sharing and video links

- Share calculator immediately attempts to copy the official public URL, opens an inline sharing panel with a selectable URL and Copy again, and shows success only after the browser confirms the copy. Native device sharing is optional. No birth date is shared.
- In `src/links.js`, replace the empty value in `export const documentaryUrl = '';` with the full YouTube watch URL of your own documentary. Do not use the reference channel video. Once set, the full documentary and the calculated number’s timestamp links appear alongside the channel link. Until then, a clearly labeled channel-search link is shown.
- To update an existing v3 installation, upload the four changed files (`src/App.jsx`, `src/style.css`, `src/links.js`, `package.json`) plus the updated README and optional new tests to `dev`; create a pull request to `main`. Keep your existing deployment workflow.

## Version 3.2 — official logo and favicon correction

- Header/footer use the red-arc wordmark extracted from the official channel profile asset (crop/background transparency only; no newly drawn lettering). Browser and Apple touch icons use the circular channel logo, not the A monogram.
- Upload the brand patch to dev on top of v3.1, then PR to main. If v3.1 is not installed, use the full project or the cumulative patch. Keep any configured documentary URL in src/links.js.
- Old public/brand/Monogram_Transparent.png and public/favicon.svg can be deleted from the existing repository; no code references them. The new favicon file names help avoid cached icons.
