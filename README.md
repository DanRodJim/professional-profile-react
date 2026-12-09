# Professional Profile

[![CI](https://github.com/DanRodJim/professional-profile-react/actions/workflows/ci.yml/badge.svg)](https://github.com/DanRodJim/professional-profile-react/actions/workflows/ci.yml)

Personal portfolio of **Daniel Gustavo Rodríguez Jiménez**, Full-Stack Software Engineer from Costa Rica.
I'm a versatile and adaptable engineer, always evolving and looking for new challenges. This site shows a bit about me: my studies, skills, experience, projects, hobbies and how to contact me.

**Live site:** https://professional-profile-danrodjim.vercel.app/

## Features

- **Bilingual (English / Spanish).** Picks the visitor's browser language on the first visit, remembers an explicit choice, and keeps `<html lang>` in sync.
- **Pages:** Home (hero, highlights and an about-me section), Studies, Skills, Experience, Projects, Hobbies, Contact and a 404 page for unknown routes.
- **Downloadable CV** from the Home and Contact pages.
- **Accessible components:** keyboard-friendly skill tabs (WAI-ARIA tabs pattern), clickable certification cards, a hobbies carousel with keyboard arrows, swipe, autoplay and accessible dots, and respect for the visitor's "reduce motion" setting (no autoplay or animations).
- **Lightweight:** inline SVG icons (no icon font), WebP images, no UI framework.
- **Ready to share:** a translated title for each page, SEO description, Open Graph and Twitter card tags with a preview image, `robots.txt` and `sitemap.xml`, plus favicons for browsers and iOS.

## Tech stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) (JavaScript/JSX)
- [React Router 7](https://reactrouter.com/) for client-side routing
- [i18next 27](https://www.i18next.com/) + react-i18next 18 for translations
- Hand-written CSS with the [Inter](https://rsms.me/inter/) font, self-hosted via Fontsource
- Deployed on [Vercel](https://vercel.com/) with Vercel Analytics

## Getting started

Requires [Node.js](https://nodejs.org/) (a version supported by Vite). Before the first test run, install the test browser with `npx playwright install chromium`.

```bash
npm install
npm run dev       # development server
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
npm run test:e2e  # Playwright end-to-end tests (builds and serves the site itself)
```

## Project structure

```
public/                 Static files served as-is (favicons, social preview image,
                        robots.txt, sitemap.xml)
src/
  main.jsx              Entry point (React root, i18n, Vercel Analytics)
  App.jsx               Routes and global stylesheet imports
  i18n.js               All English and Spanish translations + language detection
  components/           Layout, Header, Nav, Footer, LanguageSelector, Slider,
                        PageTitle, CvLink, TechChips, Icons
  hooks/                Custom hooks (usePrefersReducedMotion)
  pages/                One component per route
  styles/               Global CSS files
  assets/images/        Images imported by the pages
  assets/cv/            CV PDF offered for download
e2e/                    Playwright end-to-end tests
vercel.json             Rewrites every path to index.html so deep links work
.github/workflows/      CI: lint, build and end-to-end tests on every push to main
                        and on pull requests
```

## Editing content

- **Text:** every visible string goes through `t('...')` and must exist under both `en` and `es` in `src/i18n.js`, with the same key.
- **Experience and projects:** add an entry to the data array at the top of `src/pages/Experience.jsx` or `src/pages/Projects.jsx`. `stack` is a comma-separated list shown as tags. In projects, `url` adds a "Visit site" button, `repo` a "View code" button, and `image`/`srcSet` a screenshot (900px and 640px WebP in `src/assets/images/`).
- **Certifications:** edit the `certifications` array in `src/pages/Studies.jsx` (title, platform, optional date and credential URL).
- **Skills:** edit `skillGroups` (category, name and level: 3 = Advanced, 2 = Intermediate, 1 = Basic) or `softSkills` in `src/pages/Skills.jsx`.
- **CV download:** put the PDF in `src/assets/cv/` as `cv.pdf` (or `cv-en.pdf` / `cv-es.pdf` per language). The "Download CV" buttons on Home and Contact only appear when a file is there.
- **New page:** create it in `src/pages/`, add a `<Route>` in `src/App.jsx` before the catch-all `*` route, add it to the `LINKS` list in `src/components/Nav.jsx`, render `<PageTitle page="..." />` in it, and add its URL to `public/sitemap.xml`.
- **Icons:** add a component to `src/components/Icons.jsx`; icons are sized with `font-size`.

## Credits

Icons from [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT License).
