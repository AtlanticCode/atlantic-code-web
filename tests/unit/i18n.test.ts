import { describe, expect, it } from 'vitest';
import { SITE } from '../../src/config/site';
import { getDictionary, LOCALES, PAGE_PATHS } from '../../src/i18n';
import { en } from '../../src/i18n/en';
import { es } from '../../src/i18n/es';
import { structuredData } from '../../src/seo/structured-data';

function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) => keyPaths(child, `${prefix}.${key}`));
}

function texts(value: unknown): unknown[] {
  if (typeof value !== 'object' || value === null) return [value];
  return Object.values(value).flatMap(texts);
}

describe('dictionaries', () => {
  it('have exactly the same keys in Spanish and English', () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(es).sort());
  });

  it('have no empty text', () => {
    for (const locale of LOCALES) {
      expect(texts(getDictionary(locale))).not.toContain('');
    }
  });

  it('give every page a different path per language', () => {
    const paths = Object.values(PAGE_PATHS).flatMap((page) => Object.values(page));
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe('legal pages', () => {
  const documents = LOCALES.flatMap((locale) => Object.values(getDictionary(locale).legal));

  it('have no unfilled marker', () => {
    expect(JSON.stringify(documents)).not.toMatch(/\[\[[A-Z_]+\]\]/);
  });

  it('give the contact email in both the notice and the privacy policy', () => {
    for (const document of documents) {
      expect(JSON.stringify(document)).toContain(SITE.email);
    }
  });
});

describe('structured data', () => {
  it('cannot close its script element', () => {
    expect(structuredData('</script><script>')).not.toContain('<');
  });
});
