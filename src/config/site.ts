export const SITE = {
  name: 'Atlantic Code',
  owner: 'Atlantic Code',
  url: 'https://atlanticcode.dev',
  email: 'info@atlanticcode.dev',
  senderEmail: 'web@atlanticcode.dev',
  region: 'Islas Canarias',
  country: 'ES',
  timeZone: 'Atlantic/Canary',
  /** Browser chrome colour; the meta tag cannot read the --abyss CSS token. */
  themeColor: '#061729',
  /** Public token from Cloudflare Web Analytics. The beacon is omitted while empty. */
  webAnalyticsToken: '',
  /** Free website audits. `databaseId` is the D1 database created by hand (docs/CLOUDFLARE_SETUP.md). */
  audits: {
    enabled: true as boolean,
    perMonth: 5,
    queueMonths: 6,
    databaseId: '6057bed2-07f0-49e9-a07b-e06c1e809b82' as string,
  },
} as const;

/** Proper names, identical in every language. */
export const TECHNOLOGIES = [
  'Flutter',
  'Dart',
  'Kotlin',
  'Spring Boot',
  'Astro',
  'Next.js',
  'Cloudflare',
] as const;
