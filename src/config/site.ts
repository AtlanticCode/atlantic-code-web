export const SITE = {
  name: 'Atlantic Code',
  owner: 'Atlantic Code',
  /** Only for the legal notice and the privacy policy, never for the landing. */
  legalName: 'Mario Alberto Monzón Delgado',
  url: 'https://atlanticcode.dev',
  email: 'info@atlanticcode.dev',
  senderEmail: 'web@atlanticcode.dev',
  region: 'Islas Canarias',
  country: 'ES',
  timeZone: 'Atlantic/Canary',
  /** Browser chrome colour; the meta tag cannot read the --abyss CSS token. */
  themeColor: '#061729',
  /** Public token from Cloudflare Web Analytics. The beacon is omitted while empty. */
  webAnalyticsToken: 'ef57cb19cb554d70be54c9e24aca7dcd',
  /** Free website audits. `databaseId` is the D1 database created by hand (docs/CLOUDFLARE_SETUP.md). */
  audits: {
    enabled: true as boolean,
    perMonth: 5,
    queueMonths: 6,
    databaseId: '6057bed2-07f0-49e9-a07b-e06c1e809b82' as string,
  },
} as const;

/** Client work shown on the landing, with the client's permission. */
export const PROJECTS = {
  casita: { name: 'La Casita del Dulce', url: 'https://www.lacasitadeldulce.app/' },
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
