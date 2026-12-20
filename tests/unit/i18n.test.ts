import { describe, expect, it } from 'vitest';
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

describe('structured data', () => {
  it('cannot close its script element', () => {
    expect(structuredData('</script><script>')).not.toContain('<');
  });
});
