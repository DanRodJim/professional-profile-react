import { test as base, expect } from '@playwright/test';

// Every test fails if the page throws or logs a console error.
const test = base.extend({
  page: async ({ page }, use) => {
    // Vercel Analytics' script only exists on Vercel; serve an empty one locally
    await page.route('**/_vercel/insights/**', (route) =>
      route.fulfill({ contentType: 'text/javascript', body: '' })
    );

    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await use(page);
    expect(errors, 'errors in the browser console').toEqual([]);
  }
});

const SITE = 'Daniel Rodríguez';

const PAGES = [
  {
    path: '/',
    en: { nav: 'Home', heading: 'Daniel Gustavo Rodríguez Jiménez', title: `${SITE} | Full-Stack Software Engineer` },
    es: { nav: 'Inicio', heading: 'Daniel Gustavo Rodríguez Jiménez', title: `${SITE} | Ingeniero de Software Full-Stack` }
  },
  {
    path: '/studies',
    en: { nav: 'Studies', heading: 'Education' },
    es: { nav: 'Estudios', heading: 'Educación' }
  },
  {
    path: '/skills',
    en: { nav: 'Skills', heading: 'Technical skills by area' },
    es: { nav: 'Habilidades', heading: 'Habilidades técnicas por área' }
  },
  {
    path: '/experience',
    en: { nav: 'Experience', heading: 'Senior Software Engineer - Wind River' },
    es: { nav: 'Experiencia', heading: 'Ingeniero de Software Senior - Wind River' }
  },
  {
    path: '/projects',
    en: { nav: 'Projects', heading: 'Travel Planning Platform' },
    es: { nav: 'Proyectos', heading: 'Plataforma de Planificación de Viajes' }
  },
  {
    path: '/hobbies',
    en: { nav: 'Hobbies', heading: 'My Hobbies & Interests' },
    es: { nav: 'Pasatiempos', heading: 'Mis Pasatiempos e Intereses' }
  },
  {
    path: '/contact',
    en: { nav: 'Contact', heading: "Let's talk" },
    es: { nav: 'Contacto', heading: 'Hablemos' }
  }
];

const firstHeading = (page) => page.locator('#content :is(h1, h2)').first();

// On mobile the nav links live in a collapsed menu
async function clickNavLink(page, name) {
  const toggle = page.getByRole('button', { name: 'Toggle menu' });
  if (await toggle.isVisible()) await toggle.click();
  await page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
}

for (const lang of ['en', 'es']) {
  test.describe(`pages (${lang})`, () => {
    test.use({ locale: lang === 'en' ? 'en-US' : 'es-CR' });

    for (const { path, ...texts } of PAGES) {
      const { nav, heading, title = `${nav} | ${SITE}` } = texts[lang];

      test(`${path} renders`, async ({ page }) => {
        await page.goto(path);

        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(firstHeading(page)).toHaveText(heading);
        await expect(page).toHaveTitle(title);
        await expect(page.locator('nav a[aria-current="page"]')).toHaveText(nav);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow, 'horizontal scroll').toBeLessThanOrEqual(0);
      });
    }
  });
}

test.describe('navigation', () => {
  test('menu links navigate and update the tab title', async ({ page }) => {
    await page.goto('/');
    await clickNavLink(page, 'Skills');
    await expect(page).toHaveURL('/skills');
    await expect(page).toHaveTitle(`Skills | ${SITE}`);

    await clickNavLink(page, 'Home');
    await expect(page).toHaveURL('/');
    await expect(page).toHaveTitle(`${SITE} | Full-Stack Software Engineer`);
  });

  test('old /about URL redirects to /contact', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveURL('/contact');
    await expect(firstHeading(page)).toHaveText("Let's talk");
  });

  test('unknown URLs show the 404 page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(firstHeading(page)).toHaveText('Page not found');
    await expect(page).toHaveTitle(`Page not found | ${SITE}`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('nav a[aria-current="page"]')).toHaveCount(0);
  });
});

test.describe('language', () => {
  test('selector switches language and remembers the choice', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('combobox', { name: 'Language' }).selectOption('es');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('nav a[aria-current="page"]')).toHaveText('Inicio');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page).toHaveTitle(`${SITE} | Ingeniero de Software Full-Stack`);
  });
});

test.describe('content', () => {
  test('skills: categories, levels and keyboard tabs', async ({ page }) => {
    await page.goto('/skills');
    await expect(page.locator('.skill-group')).toHaveCount(9);
    await expect(page.locator('#panel-hard .skill-chip')).toHaveCount(37);

    const hardTab = page.getByRole('tab', { name: 'Hard Skills' });
    await hardTab.focus();
    await page.keyboard.press('ArrowRight');

    const softTab = page.getByRole('tab', { name: 'Soft Skills' });
    await expect(softTab).toBeFocused();
    await expect(softTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#panel-soft')).toBeVisible();
    await expect(page.locator('#panel-soft .chip')).toHaveCount(12);
  });

  test('studies: certification cards link to their credentials', async ({ page }) => {
    await page.goto('/studies');
    const cards = page.locator('.cert-card');
    await expect(cards).toHaveCount(10);
    for (const card of await cards.all()) {
      await expect(card).toHaveAttribute('href', /^https:\/\//);
      await expect(card).toHaveAttribute('target', '_blank');
    }
  });

  test('projects: screenshots, site and code links', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.locator('.project')).toHaveCount(2);

    const images = page.locator('.project-image');
    await expect(images).toHaveCount(2);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded(); // the second one is lazy-loaded
      await expect(image).toHaveJSProperty('complete', true);
      expect(await image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
    }

    const site = page.getByRole('link', { name: 'Visit site' });
    await expect(site).toHaveAttribute('href', 'https://www.tabibitotravel.com');
    await expect(site).toHaveAttribute('target', '_blank');

    const code = page.getByRole('link', { name: 'View code' });
    await expect(code).toHaveAttribute('href', 'https://github.com/DanRodJim/professional-profile-react');
    await expect(code).toHaveAttribute('target', '_blank');
  });

  test('contact: channels and a downloadable CV', async ({ page, request }) => {
    await page.goto('/contact');
    await expect(page.locator('a[href="mailto:dgrj.tec@gmail.com"]')).toBeVisible();

    const cv = page.getByRole('link', { name: 'Download CV' });
    await expect(cv).toHaveAttribute('download', 'Daniel-Rodriguez-CV.pdf');
    const response = await request.get(await cv.getAttribute('href'));
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/pdf');
  });
});

test.describe('hobbies carousel', () => {
  const activeSlide = (page) => page.locator('.slide.active img');

  test('autoplays every 5 seconds', async ({ page }) => {
    await page.clock.install();
    await page.goto('/hobbies');
    const first = await activeSlide(page).getAttribute('alt');

    await page.clock.runFor(5100);
    await expect(activeSlide(page)).not.toHaveAttribute('alt', first);
  });

  test('does not autoplay with reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.clock.install();
    await page.goto('/hobbies');
    const first = await activeSlide(page).getAttribute('alt');

    await page.clock.runFor(15_000);
    await expect(activeSlide(page)).toHaveAttribute('alt', first);
  });
});
