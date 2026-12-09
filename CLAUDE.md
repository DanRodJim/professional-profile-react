# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio/profile site built with React 19 + Vite (plain JavaScript/JSX, no TypeScript) and hand-written CSS. Deployed on Vercel at https://professional-profile-danrodjim.vercel.app/ (Vercel Analytics is mounted in `src/main.jsx`).

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # production build to dist/
npm run preview   # serve the built dist/
npm run lint      # ESLint (flat config in eslint.config.js)
npm run test:e2e  # Playwright tests in e2e/ (builds, serves on :4173, desktop + mobile Chromium)
npx playwright test -g "skills" --project desktop   # run a subset
```

The e2e tests (`e2e/site.spec.js`) check every page in English and Spanish (heading, tab title, active nav link, no horizontal scroll) and fail on any browser console error; Vercel Analytics' `/_vercel/insights/*` script is stubbed since it only exists on Vercel. They assert visible text, so update them when page content or translations change. CI (`.github/workflows/ci.yml`) runs lint, build and these tests on every push to `main` and on pull requests.

## Architecture

- **Routing**: `vercel.json` rewrites all paths to `index.html` so deep links work with `BrowserRouter`. `src/App.jsx` defines all routes with `react-router-dom` (`BrowserRouter`). Every page is a child of `components/Layout.jsx`, which renders `Header` (one sticky bar: brand link, `Nav` with the links, `LanguageSelector` and the mobile toggle; the menu collapses at <=1120px because the Spanish labels need ~1100px), the page via `<Outlet />` inside `main#content`, and `Footer`. Adding a page means: create it in `src/pages/`, add a `<Route>` in `App.jsx` (before the catch-all `path="*"` route, which renders `pages/NotFound.jsx`), add an entry to the `LINKS` array in `components/Nav.jsx`, render `<PageTitle page="<i18n key>" />` in the page (sets the translated tab title via React 19 `<title>` hoisting), and add the URL to `public/sitemap.xml`. `/about` redirects to `/contact` (old URL).
- **i18n**: All translations (English `en` and Spanish `es`) live inline in `src/i18n.js` as a single `resources` object. Initial language: the choice saved in `localStorage` (key `language`, written only by `LanguageSelector`), else the browser language if supported, else `en` (also the fallback). A `languageChanged` listener keeps `<html lang>` in sync. Keys are mostly the full English sentence itself (e.g. `t('Some of my responsibilities and achievements:')`), with a few short keys for long paragraphs (`main_intro`, `university_description`). Any user-visible text added to a page must be added under **both** `en` and `es`, using the identical key. `LanguageSelector` switches language via `i18n.changeLanguage`.
- **Styles**: Global stylesheets in `src/styles/` are all imported once in `App.jsx` (not per component). Icons are inline SVG components in `components/Icons.jsx` (paths from Bootstrap Icons, MIT); add new ones there and size them with `font-size` (the `.icon` class is `1em` square).
- **Images**: Imported as modules from `src/assets/images/` so Vite fingerprints them. `components/Slider.jsx` is a reusable carousel (autoplay, keyboard arrows, swipe) that takes `slides: [{ image, title, description }]` where `title`/`description` are i18n keys translated inside the slider (see `pages/Hobbies.jsx`). `components/CvLink.jsx` finds a CV PDF in `src/assets/cv/` at build time via `import.meta.glob` (`cv-<lang>.pdf`, else `cv.pdf`) and renders nothing when there is none.

## Lint notes

`no-unused-vars` ignores identifiers matching `^[A-Z_]` (so unused capitalized imports/components won't be flagged). `react-refresh` and `react-hooks` recommended rules are enabled.
