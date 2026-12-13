# NETVerse — UGC NET Paper 1

**Learn. Play. Remember.**

NETVerse is a responsive, mobile-friendly active-recall learning game for UGC NET Paper 1. It turns high-yield memory tables into interactive matching, chronology, and revision activities so learners can practise recalling important years, people, institutions, concepts, and sequences.

- **Live website:** `https://YOUR-NETLIFY-SITE-NAME.netlify.app` *(placeholder — replace this with the actual Netlify URL after the first successful deployment)*
- **GitHub repository:** [Manas22-creator/UGC-NET-Paper-1-Game](https://github.com/Manas22-creator/UGC-NET-Paper-1-Game)
- **App type:** Static website (HTML, CSS, and vanilla JavaScript)

> The live URL above is intentionally a placeholder. Do not share it as the working website address until Netlify has deployed the project and you have replaced it with the real URL.

## Learning worlds

NETVerse currently organises the supplied Wave 1, Wave 2, and Wave 3 memory-table content into 12 learning worlds:

1. **Commissions & Committees** — years, chairpersons, recommendations, and chronology (Wave 1 R21).
2. **Policies, Acts & Schemes** — education policy years, provisions, schemes, and chronology (Wave 1 R25).
3. **Regulators & Apex Bodies** — establishment years, regulatory domains, HECI functions, and UGC plagiarism levels (Wave 1 R24).
4. **Digital Portals & Initiatives** — SWAYAM, national coordinators, SWAYAM Prabha channels, and quadrants (Wave 1 R17).
5. **Environment & Sustainability** — conventions, environmental laws, SDGs, MDGs, and movements (Wave 1 R18).
6. **Mass Media: Timeline & Institutions** — printing, newspapers, communication technologies, cinema, Indian radio and television, media organisations, communication committees, and new-media milestones (Wave 2 R11).
7. **Communication Models & Theories** — major communication models, theorists, media-effects theories, and their key concepts (Wave 2 R9).
8. **Indian Logic & Pramanas** — pramanas, the Nyaya five-member syllogism, vyapti, hetvabhasa, abhava, and schools of Indian philosophy (Wave 2 R13).
9. **Research Ethics & Metrics** — h-index, i10-index, citation metrics, research tools, APA reference order, research misconduct, predatory journals, and UGC research ethics (Wave 2 R8).
10. **Learner & Teaching Theories** — transfer of learning, memory, metacognition, motivation, Maslow, Kolb, constructivism, conditioning, Vygotsky, and teaching models (Wave 2 R2).
11. **Research Methods & Sampling** — quantitative and qualitative approaches, paradigms, validity, reliability, research designs, deduction and induction, sampling, hypothesis testing, and research tools (Wave 3 R5 + R6).
12. **Pollution, Climate & Health** — greenhouse-gas global warming potential, air, water and noise pollution, waste, ozone depletion, sewage treatment, and climate feedbacks (Wave 3 R19).

The game uses the supplied memory tables as its content basis. The tables focus on patterns identified in the papers reviewed by their authors; they are not a complete Paper 1 textbook or an official NTA question bank.

## Game activities

- **Matching rounds:** tap a year or prompt and select its corresponding commission, policy, institution, concept, or answer.
- **Chronology rounds:** arrange events in the correct sequence. Use drag-and-drop where available or the on-screen up/down controls, especially on touch devices.
- **Study deck:** review the included facts across the learning worlds.
- **Wrong-answer review:** revisit items answered incorrectly.
- **Progress and XP:** track activity and progress locally in the current browser.

The exact activity types available can differ by learning world and round.

## Themes, responsive layout, and offline use

- Choose **Light** or **Dark** mode using the theme control. The selected preference is saved in the current browser.
- The interface is designed for desktop, tablet, and smartphone screen sizes.
- Matching uses tap-friendly controls. Timeline ordering includes on-screen arrow controls for touch devices; drag-and-drop is an additional interaction where supported.
- The service worker can cache the static application after the first successful visit over HTTPS or `localhost`, allowing later offline revisits.
- XP, completion, daily activity, theme preference, and wrong-answer review are stored in browser-local storage on that device.
- There is currently **no account system, server-side database, cloud backup, cross-device synchronisation, or shared leaderboard**. Browser data on one device does not automatically appear on another device.

## Run locally on Windows

### Option 1: Use the included launcher

1. Download or clone this repository, or extract the project ZIP.
2. Open the project folder containing `index.html` and `start-game.bat`.
3. Double-click `start-game.bat`.
4. The launcher starts a small local web server and opens `http://127.0.0.1:8000` in your browser.
5. To stop the server, return to the command window and press **Ctrl+C**.

Python 3 is used by the launcher only as a lightweight local web server. No `npm install`, Node.js runtime, build step, API key, or database is required.

### Option 2: Use VS Code terminal

Open the project folder in VS Code, then run:

```powershell
python -m http.server 8000
```

Open `http://127.0.0.1:8000` in your browser. Press **Ctrl+C** in the terminal to stop the server.

You may also open `index.html` directly, but using `localhost` or the deployed HTTPS site is recommended for service-worker and offline functionality.

## Production deployment with GitHub and Netlify

NETVerse is a static frontend. Netlify can publish it directly from this GitHub repository; no backend service, database, environment variables, Node.js build, or paid server is required for the current edition.

### Repository details

- **GitHub owner:** `Manas22-creator`
- **Repository:** `UGC-NET-Paper-1-Game`
- **Repository URL:** https://github.com/Manas22-creator/UGC-NET-Paper-1-Game
- **Production branch:** `main`
- **Site files:** repository root (the folder containing `index.html`)

Upload and commit the contents of the project folder to the repository root. Do not commit only the ZIP file, and do not place the actual website inside an extra nested folder unless you also change Netlify's base/publish settings.

### Deploy from GitHub to Netlify

1. Make sure the latest project files are committed and pushed to the repository's `main` branch.
2. Sign in to [Netlify](https://app.netlify.com/).
3. From the team dashboard, select **Add new project** (or the equivalent **Add new site** option) and choose **Import an existing project** / **Import from Git**.
4. Choose **GitHub** and authorize Netlify to access the GitHub account or the selected repository. Grant access to `Manas22-creator/UGC-NET-Paper-1-Game` if Netlify asks you to select repositories.
5. Select the repository `UGC-NET-Paper-1-Game`.
6. Configure the deployment:

   | Netlify setting | Value |
   |---|---|
   | Production branch | `main` |
   | Base directory | Leave blank (repository root) |
   | Build command | Leave blank |
   | Publish directory | `.` |

7. Start the deployment using **Publish** / **Deploy site**.
8. Wait for the first production deploy to finish, then open the generated `*.netlify.app` address.
9. Copy the actual public URL and replace the placeholder at the top of this README. Commit and push that README change to GitHub.

The repository includes a root-level `netlify.toml` with the publish directory set to `.` and security-related response headers. Netlify's configuration file takes precedence over conflicting settings entered in the dashboard, so keep the file and the settings consistent.

### After the first deployment

Test the live site on desktop and on at least one smartphone:

- The home/dashboard loads without missing files or console errors.
- All 12 learning worlds appear and open.
- Matching, chronology, study deck, and wrong-answer review interactions work.
- Light and Dark theme selection works and remains selected after refresh.
- Progress remains after refresh in the same browser.
- The site can be revisited offline after it has first loaded successfully online.
- The browser console and Netlify deploy log show no missing asset or service-worker errors.

Every new commit pushed to the connected production branch (`main`) can trigger a new Netlify production deployment automatically. Check the latest deploy status in the Netlify dashboard after pushing changes.

### Optional Netlify site name and custom domain

Netlify assigns a default `*.netlify.app` subdomain. You can choose or change the site name in the site's domain/site settings, subject to availability. For a custom domain, add the domain in Netlify's domain management area and follow the exact DNS records Netlify displays. Do not copy generic DNS values from another project; use the records shown for this site.

## Other hosting options

The repository also includes configuration for alternative static hosting providers:

- **Vercel:** import the GitHub repository, choose the **Other** framework preset if prompted, leave the build command blank, and set the output directory to `.`.
- **Render Static Site:** create a Static Site connected to the GitHub repository, use branch `main`, leave the build command blank, and set the publish directory to `.`.
- **GitHub Pages:** the repository contains a GitHub Actions workflow under `.github/workflows/`. To use it, check **Settings → Pages** and choose **GitHub Actions** as the deployment source if the workflow is intended to be used.

Use one primary hosting provider for the production URL unless you intentionally want separate deployments.

## Source notes and accuracy

The learning content is adapted from the three supplied UGC NET Paper 1 Wave 1, Wave 2, and Wave 3 memory-table documents. Those documents include lower-bound question counts, approximate question references, and some entries explicitly marked **verify** or **derived**. Such entries should not be treated as independently confirmed official facts merely because they appear in the game.

- Check source-sensitive or uncertain facts against authoritative references before relying on them for an exam answer.
- The greenhouse-gas GWP values in Wave 3 are reported using IPCC AR5 in the supplied notes; values can differ between assessment reports.
- The memory tables summarise recurring question patterns and do not replace the official UGC NET syllabus, standard textbooks, or the current NTA information bulletin.
- See [`CONTENT-SOURCES.md`](CONTENT-SOURCES.md) for the source summary and caveats included with this project.

## Project structure

```text
UGC-NET-Paper-1-Game/
├── .github/
│   └── workflows/
│       └── pages.yml             # Optional GitHub Pages workflow
├── .gitignore                    # Files excluded from Git
├── .nojekyll                     # GitHub Pages support file
├── index.html                    # Application shell and page metadata
├── styles.css                    # Layout, responsive styling, light/dark themes
├── app.js                        # Learning content, game logic, and progress
├── theme.js                      # Theme selection and persistence
├── sw.js                         # Offline service-worker cache
├── manifest.webmanifest           # Installable web-app metadata
├── start-game.bat                 # Windows local launcher
├── netlify.toml                   # Netlify static publishing and headers
├── vercel.json                    # Vercel configuration
├── render.yaml                    # Render Static Site configuration
├── _redirects                     # Static-host redirects, if required
├── CONTENT-SOURCES.md             # Content provenance and caveats
└── README.md                      # Project documentation
```

## Credits

**Developed and designed by Manas Pandey.**

Made for active recall, better revision, and more engaging UGC NET Paper 1 preparation.
