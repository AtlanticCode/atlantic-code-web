export const SITE = {
  name: 'Atlantic Code',
  owner: 'Mario Monzón Delgado',
  url: 'https://atlanticcode.dev',
  email: 'info@atlanticcode.dev',
  senderEmail: 'web@atlanticcode.dev',
  region: 'Islas Canarias',
  country: 'ES',
  timeZone: 'Atlantic/Canary',
  /** Browser chrome colour; the meta tag cannot read the --deep CSS token. */
  themeColor: '#0b2a4a',
  /** Public token from Cloudflare Web Analytics. The beacon is omitted while empty. */
  webAnalyticsToken: '',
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
