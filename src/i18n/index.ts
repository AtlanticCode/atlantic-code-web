import { en } from './en';
import { es } from './es';
import type { Dictionary, Locale } from './types';

export type { Dictionary, Locale } from './types';

export const LOCALES: readonly Locale[] = ['es', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

export const PAGE_PATHS = {
  home: { es: '/', en: '/en/' },
  legalNotice: { es: '/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/politica-privacidad/', en: '/en/privacy-policy/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageId = keyof typeof PAGE_PATHS;

export const SECTION_IDS = {
  services: 'servicios',
  projects: 'proyectos',
  process: 'como-trabajo',
  stack: 'tecnologias',
  contact: 'contacto',
  sent: 'contacto-enviado',
  failed: 'contacto-error',
} as const;

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
