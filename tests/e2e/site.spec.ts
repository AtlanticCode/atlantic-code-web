import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { PROJECTS, SITE } from '../../src/config/site';

async function seriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).exclude('.cf-turnstile').analyze();
  return violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
}

function collectCspErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) errors.push(message.text());
  });
  return errors;
}

for (const [path, lang, heading, title] of [
  [
    '/',
    'es',
    'Apps y webs a medida para pymes y autónomos',
    'Apps y webs a medida en Canarias · Atlantic Code',
  ],
  [
    '/en/',
    'en',
    'Custom apps and websites for small businesses and freelancers',
    'Custom apps and websites in the Canaries · Atlantic Code',
  ],
] as const) {
  test(`${path} loads in ${lang} without CSP errors or overflow`, async ({ page }) => {
    const cspErrors = collectCspErrors(page);
    const response = await page.goto(path);

    expect(response?.headers()['content-security-policy']).toContain("default-src 'self'");
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page).toHaveTitle(title);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    expect(cspErrors).toEqual([]);
  });

  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} has no serious accessibility violations (${colorScheme})`, async ({ page }) => {
      // Checked at rest: half-faded text has no meaningful contrast.
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      expect(await seriousViolations(page)).toEqual([]);
    });
  }
}

for (const [width, collapsed] of [
  [320, true],
  [360, true],
  [390, true],
  [448, true],
  [768, true],
  [927, true],
  [928, false],
  [1024, false],
  [1440, false],
] as const) {
  test(`the landing fits a ${String(width)} px screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/', '/en/']) {
      await page.goto(path);
      const logo = await page.locator('header a').first().boundingBox();
      const language = await page.getByRole('link', { name: 'EN, English' }).boundingBox();
      expect(language?.y).toBeLessThan((logo?.y ?? 0) + (logo?.height ?? 0));
      const menu = page.locator('header summary');
      await expect(menu).toBeVisible({ visible: collapsed });
      if (collapsed) {
        // Same row as the logo, and it does not move when it opens.
        const closed = await menu.boundingBox();
        expect(closed?.y).toBeLessThan((logo?.y ?? 0) + (logo?.height ?? 0));
        await menu.click();
        expect(await menu.boundingBox()).toEqual(closed);
      }
      const nav = page.getByRole('navigation', { name: /^(Principal|Main)$/ });
      await expect(nav.getByRole('link')).toHaveCount(5);
      const tops = await nav
        .getByRole('link')
        .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().top));
      expect(new Set(tops).size).toBe(collapsed ? 5 : 1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    }
  });
}

test('every illustration has a description', async ({ page }) => {
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    const labels = await page
      .getByRole('img')
      .evaluateAll((drawings) =>
        drawings.map(
          (drawing) => drawing.getAttribute('aria-label') ?? drawing.getAttribute('alt'),
        ),
      );
    expect(labels).toHaveLength(7);
    for (const label of labels) expect(label?.length).toBeGreaterThan(10);
  }
});

for (const [path, menu, cta] of [
  ['/', 'Proyectos', 'Ver la web'],
  ['/en/', 'Projects', 'Visit the website'],
] as const) {
  test(`${path} shows the client project and links to it`, async ({ page }) => {
    await page.goto(path);
    const section = page.getByRole('region', { name: menu });
    await expect(section.getByRole('heading', { name: PROJECTS.casita.name })).toBeVisible();
    await expect(section.getByRole('link', { name: cta })).toHaveAttribute(
      'href',
      PROJECTS.casita.url,
    );
    await section.scrollIntoViewIfNeeded();
    for (const image of await section.getByRole('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty('complete', true);
      expect(
        await image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
      ).toBeGreaterThan(0);
    }
  });
}

test('the hero scene has a description and settles in under five seconds', async ({ page }) => {
  const endTimes = () =>
    page.evaluate(() =>
      document
        .getAnimations()
        // Scroll-driven ones only move with the person.
        .filter(({ timeline }) => timeline instanceof DocumentTimeline)
        .map((animation) => Number(animation.effect?.getComputedTiming().endTime)),
    );
  await page.goto('/');
  await expect(page.getByRole('img', { name: /Volcán geométrico/ })).toBeVisible();
  const animated = await endTimes();
  expect(animated.length).toBeGreaterThan(0);
  // Longer automatic motion would need a pause button (WCAG 2.2.2).
  expect(Math.max(...animated)).toBeLessThan(5000);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the design system page is accessible (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/design-system');
    expect(await seriousViolations(page)).toEqual([]);
  });
}

test('legal pages and the 404 are accessible', async ({ page }) => {
  for (const path of ['/aviso-legal/', '/en/privacy-policy/', '/does-not-exist']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(path === '/does-not-exist' ? 404 : 200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  }
});

for (const [path, cta, toggle, site, slots] of [
  [
    '/',
    'Pedir mi auditoría gratis',
    'auditoría web gratuita',
    'Dirección de tu web',
    'este mes: 3 de 5',
  ],
  ['/en/', 'Get my free audit', 'free website audit', 'Your website address', '3 of 5 audits'],
] as const) {
  test(`${path} offers the audit and shows the free slots`, async ({ page }) => {
    await page.route('**/api/audit-slots', (route) =>
      route.fulfill({ json: { free: 3, total: 5 } }),
    );
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    await expect(page.getByLabel(site)).toBeHidden();

    await page.getByRole('link', { name: cta }).click();
    await expect(page.getByRole('radio', { name: new RegExp(toggle) })).toBeChecked();
    await expect(page.getByLabel(site)).toBeVisible();
    await expect(page.locator('[data-contact-form]').getByText(slots)).toBeVisible();
    // The link scrolls smoothly: the cards on the way are still fading in until it arrives.
    await expect(page.locator('#contacto h2')).toBeInViewport();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    expect(await seriousViolations(page)).toEqual([]);
  });
}

for (const [name, reply, text] of [
  ['free slots', { json: { free: 2, total: 5 } }, 'Plazas libres este mes: 2 de 5'],
  ['a full month', { json: { free: 0, total: 5 } }, 'Mes completo: entras en la cola'],
  ['no answer', { status: 503 }, '5 auditorías gratis al mes'],
] as const) {
  test(`the audit banner shows its slots with ${name}`, async ({ page }) => {
    let requests = 0;
    await page.route('**/api/audit-slots', (route) => {
      requests += 1;
      return route.fulfill(reply);
    });
    await page.goto('/');
    await page.locator('[data-audit-banner]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-audit-banner] [data-slots]')).toHaveText(text);
    await page.locator('#contacto').scrollIntoViewIfNeeded();
    await expect(page.locator('.cf-turnstile input').first()).toBeAttached();
    expect(requests).toBe(1);
  });
}

test('an audit request reports the assigned month', async ({ page }) => {
  let body = '';
  await page.route('**/api/contact', (route) => {
    body = route.request().postData() ?? '';
    return route.fulfill({ json: { ok: true, month: '2027-01' } });
  });
  // A click made while the page is still scrolling smoothly to the form gets lost.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Pedir mi auditoría gratis' }).click();
  await page.getByRole('button', { name: 'Pedir auditoría' }).click();
  await expect(page.getByLabel('Nombre de la empresa')).toBeFocused();

  await page.getByLabel('Nombre de la empresa').fill('Tienda Ana');
  await page.getByLabel('Dirección de tu web').fill('tienda.es');
  await expect(page.getByLabel('Nombre', { exact: true })).toBeHidden();
  await expect(page.getByLabel('Mensaje')).toBeHidden();
  await page.getByRole('textbox', { name: 'Correo' }).fill('ana@example.com');
  await page.getByRole('checkbox', { name: /tengo autorización/ }).check();
  await page.getByRole('checkbox', { name: /He leído y acepto/ }).check();
  await expect(page.locator('input[name="cf-turnstile-response"]')).toHaveValue(/.+/);
  await page.getByRole('button', { name: 'Pedir auditoría' }).click();

  await expect(page.getByRole('status')).toContainText('enero de 2027');
  expect(body).toContain('audit=on');
  // The form goes back to the first option.
  await expect(page.getByRole('radio', { name: 'Contarte un proyecto' })).toBeChecked();
  await expect(page.getByLabel('Mensaje')).toBeVisible();
});

for (const [path, option, company, website, email, owner, consent, submit, text] of [
  [
    '/',
    'Una auditoría web gratuita',
    'Nombre de la empresa',
    'Dirección de tu web',
    'Correo',
    /tengo autorización/,
    /He leído y acepto/,
    'Pedir auditoría',
    'Ya hay una solicitud con esa web o ese correo.',
  ],
  [
    '/en/',
    'A free website audit',
    'Company name',
    'Your website address',
    'Email',
    /I am authorised/,
    /I have read/,
    'Request my audit',
    'There is already a request for that website or email.',
  ],
] as const) {
  test(`${path} gives one answer to any repeated audit request`, async ({ page }) => {
    await page.route('**/api/contact', (route) =>
      route.fulfill({ status: 409, json: { ok: false, code: 'duplicate' } }),
    );
    await page.goto(path);
    await page.getByRole('radio', { name: option }).check();
    await page.getByLabel(company).fill('Tienda Ana');
    await page.getByLabel(website).fill('tienda.es');
    await page.getByRole('textbox', { name: email }).fill('ana@example.com');
    await page.getByRole('checkbox', { name: owner }).check();
    await page.getByRole('checkbox', { name: consent }).check();
    await expect(page.locator('input[name="cf-turnstile-response"]')).toHaveValue(/.+/);
    await page.getByRole('button', { name: submit }).click();

    await expect(page.getByRole('status')).toContainText(text);
    await expect(page.getByRole('status')).toContainText(SITE.email);
  });
}

test('the full name of the owner appears only on the legal pages', async ({ request }) => {
  for (const path of [
    '/aviso-legal/',
    '/politica-privacidad/',
    '/en/legal-notice/',
    '/en/privacy-policy/',
  ]) {
    expect(await (await request.get(path)).text()).toContain(SITE.legalName);
  }
  for (const path of ['/', '/en/']) {
    expect(await (await request.get(path)).text()).not.toContain(SITE.legalName);
  }
});

test('the legal pages fit a 320 px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of ['/politica-privacidad/', '/en/privacy-policy/']) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  }
});

test('the language switch keeps the current page', async ({ page }) => {
  await page.goto('/politica-privacidad/');
  await page
    .getByRole('navigation', { name: 'Idioma' })
    .getByRole('link', { name: 'EN, English' })
    .click();
  await expect(page).toHaveURL('/en/privacy-policy/');
});

test('the form reports errors and focuses the first one', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Enviar consulta' }).click();

  await expect(page.getByLabel('Nombre', { exact: true })).toBeFocused();
  await expect(page.getByLabel('Nombre', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  await expect(
    page.getByText('Marca la casilla para aceptar la política de privacidad.'),
  ).toBeVisible();
});

test('an error goes away once the field is corrected', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Enviar consulta' }).click();
  const name = page.getByLabel('Nombre', { exact: true });
  const email = page.getByRole('textbox', { name: 'Correo' });

  await name.pressSequentially('A');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveCSS('border-top-width', '2px');
  await name.pressSequentially('na');
  await expect(name).toHaveAttribute('aria-invalid', 'false');
  await expect(name).toHaveCSS('border-top-width', '1px');
  await expect(page.getByText('Escribe tu nombre')).toBeHidden();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
});

test('the keyboard follows the visual order of the header', async ({ page }) => {
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    if (width === 375) await page.locator('header summary').click();
    const positions = await page
      .locator('header a:visible, header summary:visible')
      .evaluateAll((items) =>
        items.map((item) => {
          const { x, y } = item.getBoundingClientRect();
          return { x, row: Math.round(y / 30) };
        }),
      );
    const sorted = [...positions].sort((a, b) => a.row - b.row || a.x - b.x);
    expect(positions).toEqual(sorted);
  }
});

async function fillForm(page: Page) {
  await page.getByLabel('Nombre', { exact: true }).fill('Ana Pérez');
  await page.getByRole('textbox', { name: 'Correo' }).fill('ana@example.com');
  await page.getByLabel('Mensaje').fill('Necesito una web para mi tienda.');
  await page.getByRole('checkbox', { name: /He leído y acepto/ }).check();
  await expect(page.locator('input[name="cf-turnstile-response"]')).toHaveValue(/.+/);
}

test('the form confirms a sent message', async ({ page }) => {
  // The mail service is simulated: the request never leaves the browser.
  await page.route('**/api/contact', (route) => route.fulfill({ json: { ok: true } }));
  await page.goto('/');
  await fillForm(page);
  await page.getByRole('button', { name: 'Enviar consulta' }).click();

  await expect(page.getByRole('status')).toHaveText('Gracias, te respondo en un día laborable.');
  await expect(page.getByLabel('Nombre', { exact: true })).toHaveValue('');
});

test('the choice swaps the fields with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Contarte un proyecto' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByLabel('Dirección de tu web')).toHaveAttribute('required');
  await expect(page.getByLabel('Mensaje')).toBeHidden();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByLabel('Mensaje')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Enviar consulta' })).toBeVisible();
});

test('without the script the redirect shows its result', async ({ page }) => {
  await page.goto('/#contacto-error');
  await expect(page.locator('#contacto-error')).toBeVisible();
  await expect(page.locator('#contacto-enviado')).toBeHidden();
});

test('without JavaScript an audit request still gets an answer', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  await page.getByRole('radio', { name: 'Una auditoría web gratuita' }).check();
  await page.getByLabel('Nombre de la empresa').fill('Tienda Ana');
  await page.getByLabel('Dirección de tu web').fill('tienda.es');
  await page.getByRole('textbox', { name: 'Correo' }).fill('ana@example.com');
  await page.getByRole('checkbox', { name: /tengo autorización/ }).check();
  await page.getByRole('checkbox', { name: /He leído y acepto/ }).check();
  await page.getByRole('button', { name: 'Pedir auditoría' }).click();
  await expect(page).toHaveURL(/#contacto-error$/);
  await expect(page.locator('#contacto-error')).toBeVisible();
  await context.close();
});

test('a failed robot check offers the email address', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 403, json: { ok: false, code: 'turnstile' } }),
  );
  await page.goto('/');
  await fillForm(page);
  await page.getByRole('button', { name: 'Enviar consulta' }).click();

  await expect(page.getByRole('status')).toContainText('info@atlanticcode.dev');
});

test('the form gives up on a request that never answers', async ({ page }) => {
  await page.clock.install();
  await page.route('**/api/contact', () => undefined);
  await page.goto('/');
  await fillForm(page);
  const button = page.getByRole('button', { name: 'Enviar consulta' });
  await button.click();
  await expect(page.getByRole('status')).toHaveText('Enviando…');

  await page.clock.fastForward(20_000);
  await expect(page.getByRole('status')).toContainText('No he podido confirmar');
  await expect(button).toBeEnabled();
});

test('the form does not send before the robot check is ready', async ({ page }) => {
  let sent = 0;
  await page.route('**/turnstile/v0/api.js*', (route) => route.abort());
  await page.route('**/api/contact', (route) => {
    sent += 1;
    return route.abort();
  });
  await page.goto('/');
  await page.getByLabel('Nombre', { exact: true }).fill('Ana Pérez');
  await page.getByRole('textbox', { name: 'Correo' }).fill('ana@example.com');
  await page.getByLabel('Mensaje').fill('Necesito una web para mi tienda.');
  await page.getByRole('checkbox', { name: /He leído y acepto/ }).check();
  await page.getByRole('button', { name: 'Enviar consulta' }).click();

  await expect(page.getByRole('status')).toContainText('info@atlanticcode.dev');
  expect(sent).toBe(0);
});

test('Turnstile loads only when the form is near', async ({ page }) => {
  const cspErrors = collectCspErrors(page);
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/turnstile/v0/api.js')) requests.push(request.url());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(requests).toEqual([]);

  await page.locator('#contacto').scrollIntoViewIfNeeded();
  await expect(page.locator('.cf-turnstile input[name="cf-turnstile-response"]')).toBeAttached();
  expect(requests).toHaveLength(1);
  expect(cspErrors).toEqual([]);
});

test('the endpoint validates on the server', async ({ request, baseURL }) => {
  const response = await request.post('/api/contact', {
    headers: { origin: baseURL ?? '', accept: 'application/json' },
    form: { name: 'A', locale: 'es' },
  });
  expect(response.status()).toBe(400);
  expect(response.headers()['cache-control']).toBe('no-store');
  expect(await response.json()).toMatchObject({ ok: false, code: 'invalid' });
});

test('the endpoint rejects other methods', async ({ request }) => {
  expect((await request.get('/api/contact')).status()).toBe(405);
});
