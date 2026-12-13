# Recall Quest — UGC NET Paper 1

A responsive, mobile-friendly active-recall game built with plain HTML, CSS and JavaScript. No database, API keys, framework, build step or paid service is required. It runs locally and can be hosted as a static website.

## Learning worlds

1. **Commissions & Committees** — years, chairpersons, recommendations and chronology (Wave 1 R21).
2. **Policies, Acts & Schemes** — education policy years, provisions and chronology (Wave 1 R25).
3. **Regulators & Apex Bodies** — regulator years, domains, HECI functions and plagiarism levels (Wave 1 R24).
4. **Digital Portals & Initiatives** — SWAYAM, coordinators, channels and quadrants (Wave 1 R17).
5. **Environment & Sustainability** — conventions, acts, SDGs, MDGs and movements (Wave 1 R18).
6. **Mass Media: Timeline & Institutions** — printing, newspapers, telegraph, cinema, radio, television, social media, Indian media bodies and communication committees (Wave 2 R11).
7. **Communication Models & Theories** — Aristotle, Lasswell, Shannon–Weaver, Newcomb, Osgood–Schramm, Gerbner, Westley–MacLean, Berlo, Dance and media-effects theories (Wave 2 R9).
8. **Indian Logic & Pramanas** — pramanas, Nyaya five-member syllogism, vyapti, hetvabhasa and abhava (Wave 2 R13).
9. **Research Ethics & Metrics** — h-index, i10-index, APA reference order, DOI, ORCID, misconduct, predatory journals and UGC research ethics (Wave 2 R8).
10. **Learner & Teaching Theories** — transfer, metacognition, memory, Maslow, Kolb, constructivism, conditioning, Vygotsky and teaching models (Wave 2 R2).
11. **Research Methods & Sampling** — paradigms, validity, reliability, designs, deduction/induction, research steps, sampling and hypothesis-testing terms (Wave 3 R5 + R6).
12. **Pollution, Climate & Health** — GWP, air/water/noise pollution, waste, ozone, sewage treatment and climate feedbacks (Wave 3 R19).

Each world contains matching and/or chronology rounds. Matching uses tap-to-select controls, and ordering supports both drag-and-drop and up/down buttons (important on phones). The study deck also includes the new worlds.

## Local run (Windows)

1. Extract the ZIP.
2. Double-click `start-game.bat` (Python 3 is used only as a tiny local web server).
3. Your browser opens `http://127.0.0.1:8000`.
4. Press Ctrl+C in the command window to stop the server.

You can also open `index.html` directly, but using the local server enables the offline service worker. No npm install is needed.

## Themes, mobile and offline

- Use the **Light / Dark** control in the top bar. Your preference is saved in this browser.
- Responsive layout supports desktop, tablets and narrow smartphone screens.
- On touch devices, use the arrow controls to reorder timeline items; drag-and-drop is an additional desktop option.
- A service worker caches the static app after the first visit on HTTPS or localhost. This enables offline revisits after the initial successful load.
- XP, completion, daily count and wrong-answer review are stored in local browser storage on each device. There is no account or cloud sync.

## Production deployment (GitHub-connected)

This is a static website. You do **not** need a backend, Render web service, database, Node runtime or environment variables. Upload the contents of this folder to a GitHub repository; do not upload the outer ZIP as the only repository file.

### 1. Create the GitHub repository

1. Sign in to GitHub and choose **New repository**.
2. Name it `recall-quest-ugc-net` (Public is easiest for a public learning site).
3. Create the repository.
4. Extract this ZIP on your PC. Open the `recall-quest` folder.
5. Use GitHub **Add file → Upload files** to upload all files and folders from inside `recall-quest`, including `index.html`, `app.js`, `styles.css`, `theme.js`, `sw.js`, `manifest.webmanifest`, deployment config files and `.github/workflows`.
6. Commit to the `main` branch.

### 2. Deploy with Netlify (recommended beginner path)

1. Sign in at [Netlify](https://app.netlify.com/).
2. Choose **Add new site → Import an existing project**.
3. Connect GitHub and authorize Netlify.
4. Select `recall-quest-ugc-net`.
5. Build settings: **Build command: leave blank**; **Publish directory: `.`**.
6. Deploy. Netlify gives you a public `*.netlify.app` URL.
7. Open the URL on a phone and test both themes, rounds and offline revisit. Every push to `main` triggers a redeploy.

The included `netlify.toml` already sets the publish directory to the repository root, so Netlify may detect the settings automatically.

### 3. Alternative: Vercel

1. Sign in at [Vercel](https://vercel.com/).
2. Select **Add New → Project**, connect GitHub and import the repository.
3. Framework preset: **Other**. Build command: blank. Output directory: `.` (root). Install command: leave blank.
4. Deploy. Vercel creates a public `*.vercel.app` URL and redeploys after GitHub commits.

The included `vercel.json` contains basic static-site headers.

### 4. Alternative: Render Static Site

1. Sign in at [Render](https://dashboard.render.com/).
2. Select **New → Static Site**, connect GitHub and select the repository.
3. Branch: `main`; Build command: blank; Publish directory: `.`.
4. Create Static Site. Render provides a public `*.onrender.com` URL and can auto-deploy on commits.

### 5. Optional: GitHub Pages

The included `.github/workflows/pages.yml` can publish the site from GitHub Actions. In the repository go to **Settings → Pages → Build and deployment → Source: GitHub Actions**. Push to `main`; the workflow publishes the site. A custom domain can be added later.

### Custom domain (optional)

Buy or use a domain, add it in your hosting provider's **Domain management** area, then copy the DNS records the provider displays into your domain registrar. Wait for DNS and HTTPS provisioning. Do not guess DNS values; use the exact records shown by the provider.

## Important production notes

- **Public website, private progress:** anyone can visit and play, but progress is stored locally on each browser/device. It is not synced between a phone and laptop. Cross-device accounts and leaderboards would require a backend and authentication, which this static edition intentionally does not include.
- **No live exam database:** the content is adapted from the three supplied memory-table documents. The source itself marks some items “verify” or “derived”; those caveats are retained in labels or explanations. GWP values explicitly use IPCC AR5. Confirm source-sensitive facts against authoritative references before treating them as final exam answers.
- **Content scope:** the memory tables are high-yield recall notes, not a complete UGC NET Paper 1 textbook or official NTA answer key.
- **Service-worker updates:** if a browser appears to show an older version after deployment, refresh once online; close and reopen the site if needed. The cache name changes with future releases.

## Project files

- `index.html` — application shell
- `styles.css` — dark/light themes and responsive styling
- `app.js` — content, worlds, game logic and local progress
- `theme.js` — saved theme selector
- `sw.js` — offline static asset cache
- `manifest.webmanifest` — installable web-app metadata
- `start-game.bat` — Windows local launcher
- `netlify.toml`, `vercel.json`, `render.yaml`, `_redirects` — static hosting configuration
- `.github/workflows/pages.yml` — optional GitHub Pages deployment workflow
