import { bindings, defineConfig } from 'cf/config';

// `astro dev` refuses to serve any file imported here, so the values shared with
// src/config/site.ts are repeated; tests/unit/cloudflare-config.test.ts keeps them equal.
export default defineConfig({
  worker: {
    name: 'atlantic-code-web',
    compatibilityDate: '2026-12-15',
    // Serves the site on the custom domain only; this also turns workers.dev off by default.
    domains: ['atlanticcode.dev'],
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        name: 'atlantic-code-audits',
        id: '6057bed2-07f0-49e9-a07b-e06c1e809b82',
      }),
      EMAIL: bindings.sendEmail({
        destinationAddress: 'info@atlanticcode.dev',
        allowedSenderAddresses: ['web@atlanticcode.dev'],
      }),
      TURNSTILE_SECRET_KEY: bindings.secret(),
    },
    observability: { enabled: true },
  },
});
