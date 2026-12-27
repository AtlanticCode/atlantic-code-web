// Captures a client's website, on desktop and mobile, for the projects section.
// Usage: node scripts/capture-project.mjs <url> <name>
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const [url, name] = process.argv.slice(2);
if (!url || !name) throw new Error('Usage: node scripts/capture-project.mjs <url> <name>');

const SCREENS = {
  desktop: { width: 1280, height: 800, output: 1280 },
  mobile: { width: 390, height: 780, output: 480 },
};

const browser = await chromium.launch();
for (const [screen, { width, height, output }] of Object.entries(SCREENS)) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const file = fileURLToPath(
    new URL(`../src/assets/images/${name}-${screen}.webp`, import.meta.url),
  );
  await sharp(await page.screenshot())
    .resize({ width: output })
    .webp({ quality: 80 })
    .toFile(file);
}
await browser.close();
