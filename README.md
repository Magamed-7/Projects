# ZarByte — portfolio

A lightweight, dependency-free portfolio site: eight projects with case studies and architecture diagrams, stack, process and team. Three languages: Русский · English · Тоҷикӣ.

Plain HTML, CSS and JavaScript. No build step, no frameworks, no external requests, no analytics.

## Run locally
Open `index.html` in a browser, or serve the folder (`npx serve .`).
Force a language with `?lang=ru`, `?lang=en` or `?lang=tg`. Case pages: `case.html?p=glossa|bonappetit|ometus|zarinpay`.

## Publish on GitHub Pages
Repository → **Settings → Pages → Deploy from a branch → `main` / root**.

## Edit content
- `js/i18n.js`: all texts (ru / en / tg), `PROJECTS` (stack, metrics, screenshots), `STACK`.
- `js/diagrams.js`: architecture diagrams as data (nodes and edges, inline SVG).
- `js/common.js`: `CONTACT_EMAIL` (empty = no e-mail button) and `IG_HANDLE`.
- `assets/shots/`: screenshots of local builds. Replace them with your own.

## Notes
- The projects are the team's own and study projects. Their code is private and their servers are off; demos are shown on request.
- Numbers on the site were counted from the sources on 02.12.2026 and rounded down. Re-run the counts before changing them.
- Screenshots use demo data. Check that images inside screenshots (photos, illustrations) are yours or freely licensed.
- Tajik texts should be reviewed by a native speaker.
