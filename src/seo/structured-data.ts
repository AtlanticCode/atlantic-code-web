import { SITE } from '../config/site';

export function structuredData(description: string): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE.name,
    description,
    url: SITE.url,
    email: SITE.email,
    image: `${SITE.url}/og-image.png`,
    founder: { '@type': 'Person', name: SITE.owner },
    address: { '@type': 'PostalAddress', addressRegion: SITE.region, addressCountry: SITE.country },
    areaServed: SITE.region,
  };
  // "<" is escaped so no value can close the surrounding script element.
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
