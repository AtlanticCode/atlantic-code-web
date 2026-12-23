import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import type { AstroIntegration } from 'astro';
import { defineConfig } from 'astro/config';
import { SITE } from './src/config/site';

// Without its site key a deployed build would ship the test widget and reject every message.
if (process.env['WORKERS_CI'] && !process.env['PUBLIC_TURNSTILE_SITE_KEY']) {
  throw new Error('Set the PUBLIC_TURNSTILE_SITE_KEY build variable (docs/CLOUDFLARE_SETUP.md).');
}

// Deploying without the ID would create a database outside the EU jurisdiction.
if (process.env['WORKERS_CI'] && SITE.audits.enabled && !SITE.audits.databaseId) {
  throw new Error('Set SITE.audits.databaseId (docs/CLOUDFLARE_SETUP.md).');
}

// The design system sample page never reaches production: only `astro dev` and the tests serve it.
const designSystem: AstroIntegration = {
  name: 'design-system',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev' && process.env['DESIGN_SYSTEM'] !== '1') return;
      injectRoute({
        pattern: '/design-system',
        entrypoint: './src/design-system/DesignSystem.astro',
      });
    },
  },
};

export default defineConfig({
  site: SITE.url,
  output: 'static',
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    designSystem,
    sitemap({
      filter: (page) => !/legal|privacidad|privacy|404|design-system/.test(page),
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
    }),
  ],
  // The CSP forbids inline code, so nothing may be inlined into the HTML.
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
