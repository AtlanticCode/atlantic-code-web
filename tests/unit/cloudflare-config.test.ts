import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import config from '../../cloudflare.config';
import { SITE } from '../../src/config/site';

it('repeats the values of the site configuration', () => {
  expect(config).toMatchObject({
    worker: {
      domains: [new URL(SITE.url).hostname],
      env: {
        DB: { id: SITE.audits.databaseId },
        EMAIL: { destinationAddress: SITE.email, allowedSenderAddresses: [SITE.senderEmail] },
      },
    },
  });
});

// A file imported by this configuration answers 403 in `astro dev` and breaks every page.
it('imports nothing from the site', () => {
  const source = readFileSync(new URL('../../cloudflare.config.ts', import.meta.url), 'utf8');
  expect([...source.matchAll(/from '([^']+)'/g)].map((match) => match[1])).toEqual(['cf/config']);
});
