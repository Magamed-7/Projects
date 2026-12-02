# ZarByte — portfolio

A lightweight, dependency-free portfolio site: projects, stack, process and team, in three languages (Русский · English · Тоҷикӣ).

Plain HTML, CSS and JavaScript. No build step, no frameworks, no external requests.

## Run locally
Open `index.html` in a browser. Or serve the folder:
```
npx serve .
```
Language can be forced with `?lang=ru`, `?lang=en` or `?lang=tg`.

## Publish on GitHub Pages
Repository → **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
The site will be available at `https://<username>.github.io/<repo>/`.

## Edit content
Everything lives in `js/i18n.js`:
- **`PROJECTS`**: list of projects (cover image, stack chips, links). Add an object and add its texts to every language under `items.<id>.*`.
- **`STACK`**: stack groups. Edit this to match your real stack.
- **`I18N.<lang>`**: all texts for `en`, `ru`, `tg`.

Project covers are in `assets/` (1200×750). Replace them with your own screenshots.

## Notes
- Tajik texts should be read by a native speaker before publishing.
- Korvon Online is an **unofficial concept**, not affiliated with Korvon Bazaar. All shop names in it are fictional.
- Photos used inside the cover screenshots are CC0 / Public Domain.
