import type { es } from './es';

export type Dictionary = typeof es;
export type Locale = 'es' | 'en';

export interface LegalDocument {
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
}
