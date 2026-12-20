// Renders public/og-image.png (1200×630) from the brand's SVG logo, fonts, colours and og-background.webp.
// Usage: node scripts/build-og-image.mjs
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const root = new URL('../', import.meta.url);
const read = (path, encoding = 'utf8') => readFileSync(new URL(path, root), encoding);
const font = (family, weight) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${read(
    `node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff2`,
    'base64',
  )})}`;
const tokens = read('src/styles/tokens.css');
const logo = read('public/favicon.svg').replace(/<style>.*?<\/style>/, '');

const html = `<style>
${tokens}
${font('sora', 300)}${font('sora', 700)}${font('jetbrains-mono', 400)}
.c{fill:var(--on-deep)}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:80px 80px 120px;background:var(--deep) url(data:image/webp;base64,${read('src/assets/images/og-background.webp', 'base64')}) center/cover;color:var(--on-deep);font-family:sora;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:20px;font-size:48px;font-weight:300}
b{font-weight:700}
svg{width:96px;height:96px}
h1{margin:0;font-size:92px;line-height:1.08;max-width:11ch}
p{margin:0;font:400 26px jetbrains-mono;letter-spacing:.12em;text-transform:uppercase;color:var(--foam)}
</style>
<div class="brand">${logo}<span><b>Atlantic</b> Code</span></div>
<h1>Tu negocio, bien conectado.</h1>
<p>Software hecho en Canarias</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL('public/og-image.png', root).pathname });
await browser.close();
