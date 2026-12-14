# Nine Star Ki Calculator · Ankahee Originals

Version 2.0.1 — React and Vite. Responsive spiritual glassmorphism, midnight teal and antique gold, geometric number dial, bilingual English/Hindi interface, nine symbols, calculation breakdown, copy and share, FAQ and privacy information. The brand mark is text-based and the mandala is original decorative SVG, not a historical diagram.

## Proprietary license

Copyright © 2026 Ankahee Originals. All rights reserved. This is not an open-source project. Visitors may use the official calculator for personal, non-commercial purposes and share the official link and their results. Unauthorized reproduction, rehosting, redistribution, rebranding and commercial exploitation of protected application-specific material require written permission. See [LICENSE](LICENSE). Do not add an MIT, Apache or GPL license for the proprietary project. Third-party components retain their respective licenses; the build copies installed runtime notices into the deployed website. The public license text is also available from the website footer.

The brand name is used as the proposed rights holder; confirm the correct legal owner before publishing. Public GitHub repositories can be viewed and forked under GitHub's terms, and deployed browser code remains inspectable. The license is a legal notice, not technical copy protection. For stronger source confidentiality, use a private repository if your hosting plan supports it. See [GitHub licensing documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).

## Publish to GitHub Pages

1. Create a public GitHub repository (for example `nine-star-ki-calculator`).
2. Extract this archive. Upload all files and folders to the repository root on the `main` branch, including hidden `.github/workflows/pages.yml`. If the web uploader omits hidden folders, use Git or GitHub Desktop instead. Replace the previous static calculator files if updating an existing repository.
3. Open repository **Settings → Pages → Build and deployment → Source → GitHub Actions**. Do not select Deploy from a branch for this source project.
4. Open the **Actions** tab, choose **Deploy React calculator to GitHub Pages**, and run the workflow manually if the initial push did not start it. It installs dependencies, runs tests, builds Vite, and deploys `dist`.
5. Once the workflow succeeds, use the actual URL shown in Settings → Pages, normally `https://YOUR-USERNAME.github.io/nine-star-ki-calculator/`. Add it to your YouTube description and pinned comment.

## Local development (Node.js 22.12+)

```sh
npm install
npm test
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```sh
npm run build
npm run preview
```

The generated `dist/` contains the deployable website. `index.html` in the source root is not a standalone site. No backend or API is required. Dependencies are bundled by Vite rather than fetched from a CDN at runtime. A lockfile is not bundled because npm registry access was blocked in the creation environment; commit the generated `package-lock.json` after your first successful install. The workflow currently uses `npm install` rather than `npm ci` for that reason.

## Calculation convention

Uses the documentary's simplified fixed February 4 boundary: January 1–February 3 uses the previous year. Add year digits repeatedly until a single digit remains, subtract from 11, convert 10 to 1. Examples: June 15, 1975 → 7; January 15, 1990 → 2; February 4, 1990 → 1. The tool calculates an annual number only; exact solar-term boundaries may differ. Traditional cultural symbolism is not scientifically validated personality prediction.

## Privacy and customization

No birth dates are stored, transmitted or included in shared links. No analytics, cookies, account or server. GitHub hosting may retain ordinary access logs. Copy result shares only the annual number and traditional association. The YouTube channel URL is defined at the top of `src/App.jsx`. All styling is in `src/style.css`; the language strings and traditional number associations are in `src/content.js`.

## Validation performed

Five Node test cases passed: documentary examples, February boundary, 10-to-1 conversion, all nine numbers, date validation, repeated reductions. Chromium smoke tests used a locally available React 16 compatibility preview of the same component (fragment compatibility shim used only for preview), including language switching, calculation, invalid input, reset and example, and 390px layout overflow. The actual React 19/Vite production build could not be run locally because npm registry access is blocked; GitHub Actions is configured to perform it. The archive does not contain the legacy preview runtime. Deployment has not been performed.

Version 2.0.1 adds the proprietary license, footer links and build-time runtime license notices. The calculator algorithm is unchanged. The production build and new notice generator require installed dependencies and have not been end-to-end verified in this environment.
