import { bindings, defineConfig } from 'cf/config';
import { SITE } from './src/config/site.ts';

export default defineConfig({
  worker: {
    name: 'atlantic-code-web',
    compatibilityDate: '2026-12-15',
    // Serves the site on the custom domain only; this also turns workers.dev off by default.
    domains: [new URL(SITE.url).hostname],
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        name: 'atlantic-code-audits',
        ...(SITE.audits.databaseId && { id: SITE.audits.databaseId }),
      }),
      EMAIL: bindings.sendEmail({
        destinationAddress: SITE.email,
        allowedSenderAddresses: [SITE.senderEmail],
      }),
      TURNSTILE_SECRET_KEY: bindings.secret(),
    },
    observability: { enabled: true },
  },
});
