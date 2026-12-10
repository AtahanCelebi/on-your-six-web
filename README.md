# Pointman Tactics website

Official site for the game **Pointman Tactics** (final name since 2026-12-11; earlier working title Project Tactics). Static Astro + TypeScript, no client framework, deployed to
GitHub Pages by `.github/workflows/deploy-website.yml`. Everything the site needs lives in this folder; the Godot project
ignores it (`.gdignore`).

## Commands

Run from `website/`. Node 22.23.4 or newer (Astro 7's minimum; CI uses Node 24).

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (once). |
| `npm run dev` | Dev server at http://localhost:4321/ |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serve `dist/` with Astro's preview server |
| `npm run check` | Type-check `.astro` and `.ts` files (`astro check`) |
| `npm run check:links` | Check every internal link, image, `srcset`, `#fragment`, title, description, `h1` and `alt` in `dist/` |
| `npm run qa` | `check` + `build` + `check:links`; the deploy workflow runs exactly this |
| `npm run serve:pages` | Serve `dist/` the way GitHub Pages does: under the base path, 301 to a trailing slash, `404.html` for misses |
| `npm run check:store` | Store readiness of the privacy and support pages; fails until a developer name and contact email are set |

### Base path (GitHub Pages project sites)

A project site is served from `https://<owner>.github.io/<repo>/`, so every URL needs the `/<repo>/` prefix. The site reads
two environment variables at build time:

- `SITE_URL`: origin, e.g. `https://owner.github.io` (canonical, Open Graph, sitemap, robots)
- `BASE_PATH`: path prefix, e.g. `tacticalGame` or `/tacticalGame`; empty or `/` for a user site or custom domain

In CI both come from `actions/configure-pages`, so nothing is hard-coded. To test a project-site build locally:

```bash
SITE_URL=https://owner.github.io BASE_PATH=tacticalGame npm run qa
BASE_PATH=tacticalGame npm run serve:pages     # then open http://localhost:4400/tacticalGame/
```

On Windows Git Bash, write `BASE_PATH=tacticalGame` **without** the leading slash: MSYS rewrites `/tacticalGame` into
`C:/Program Files/Git/tacticalGame`. The config adds the slash itself. In PowerShell:
`$env:BASE_PATH='tacticalGame'; $env:SITE_URL='https://owner.github.io'; npm run qa`.

Rules that keep the base path working: internal links and files in `public/` go through `href()` from `src/lib/url.ts`;
images go through `astro:assets`; never write a bare `"/something"` URL. `npm run check:links` fails on any URL that escapes
the base.

## Deploying to GitHub Pages

The workflow builds on every push to `main` that touches `website/**` (or the workflow itself), and can be started by hand
(`workflow_dispatch`). Only `main` deploys. One-time setup in the repository:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Push to `main`. The run's summary shows the URL; for a project site it is `https://<owner>.github.io/<repo>/`.

Notes:

- GitHub Pages on a **private** repository needs a paid GitHub plan. The game repository must stay private
  (`docs/ASSET_LICENSES.md`), so on a free plan put the site in a separate public repository that holds only `website/` and
  the workflow. Nothing in `website/` is licence-restricted: it contains no game audio, models or raw asset files, only
  screenshots and code written for the site.
- No `gh-pages` branch and no `CNAME` are used. For a custom domain later, set it in Settings → Pages; `configure-pages`
  then passes the new origin and an empty base path to the build automatically.
- `dist/`, `node_modules/` and `.astro/` are ignored (`website/.gitignore`).

## App store requirements

Apple App Store Connect needs a **Privacy Policy URL** and a **Support URL**; Google Play needs a **privacy policy URL** and
a developer contact email. The site provides `/privacy/` and `/support/` (plus `/credits/`). Before a store submission:

1. Check `developer` and `contact.email` in `src/config/site.ts` (both set by the developer in 2026-12). Google Play
   shows the contact email publicly on the store listing.
2. Re-check every statement on `/privacy/` against the build being submitted (the comment at the top of
   `src/pages/privacy.astro` lists what was verified and how). Adding ads, analytics, accounts, cloud saves, crash SDKs or
   online features means updating the policy **first**.
3. Run `npm run build && npm run check:store`; it must pass.
4. Deploy, then use the live URLs in the store forms.

The full store checklist, with sources (privacy labels, age ratings, screenshot sizes, listing text), is in
`docs/STORE_LISTING_REQUIREMENTS.md` and the other `docs/STORE_LISTING_*.md` files.

### Support form

`/support/` shows a support request form when the build has `SUPPORT_FORM_ENDPOINT` set. In CI this comes from the
repository variable of the same name. Without it, the page shows the email contact instead.

- The form posts to a backend that emails the request. The recipient address lives only in that backend's settings,
  never in this repository or the built site.
- The backend in `form-backend/apps-script/` is a Google Apps Script web app. Setup and the request/response contract
  are in [`form-backend/README.md`](form-backend/README.md).
- Spam protection is a honeypot field plus an hourly cap in the backend. There is no CAPTCHA.
- Every form field is listed in the privacy policy ("Support requests"). If you add a field, add it there too. If you
  change the form service, update `site.supportForm.processor`.
- Local test: run `node scripts/mock-form-backend.mjs` and build with `SUPPORT_FORM_ENDPOINT=http://localhost:4401/submit`.

## Structure

```
website/
  astro.config.mjs        site/base from env, static output, sitemap
  public/                 favicons, app icons, og-default.jpg (copied as-is)
  scripts/
    check-links.mjs       link and asset checker (no dependencies)
    check-store-readiness.mjs
    serve-pages.mjs       local GitHub Pages emulator
    capture/              how the screenshots were made (see ASSET_MANIFEST.md)
  src/
    config/site.ts        title, contact, developer, build version: the configurable unknowns
    data/                 game facts (game.ts), screenshots (media.ts), features (features.ts)
    content/updates/      development log entries (Markdown, content collection)
    i18n/                 UI strings (English); Turkish is planned
    components/ layouts/ pages/ styles/ lib/
```

Game facts on the site come from `src/data/game.ts`, which names its sources in the repository (`rules.tres`, level JSON,
campaign resources, decisions). When the game changes, update that file first; pages read from it.

## Content rules

- Describe only what is in the current build, and mark everything else as planned or in development.
- No release dates, prices, store badges, download buttons, social accounts or reviews until they are real.
- Screenshots are in-engine captures only; nothing painted over, no stock images.
- No game audio or music on the site: the ElevenLabs sound effects may not be distributed on their own, and the music licence
  is limited (see `docs/ASSET_LICENSES.md`).

## Languages

English only for now. The UI strings live in `src/i18n/en.ts`; a Turkish version would add `tr.ts` with the same shape (the
`UiStrings` type enforces it), Astro's `i18n` routing (`/tr/`), translated pages and `hreflang` links. Update entries already
carry a `lang` field. No language switcher is shown until a second language exists.

## Further reading

- `CONTENT_INVENTORY.md`: every page, its sections and where each fact comes from
- `ASSET_MANIFEST.md`: every image, how it was captured, and its licence
- `DESIGN_SYSTEM.md`: tokens, type, components, accessibility
- `../docs/WEBSITE_DESIGN_BRIEF.md` and `../docs/WEBSITE_QA_REPORT.md`
