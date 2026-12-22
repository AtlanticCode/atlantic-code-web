import { z } from 'zod';

const SINGLE_LINE = /^[^\p{Cc}\u2028\u2029]*$/u;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80).regex(SINGLE_LINE),
  email: z.string().trim().max(254).regex(SINGLE_LINE).pipe(z.email()),
  message: z
    .string()
    .transform((value) => value.replace(/\r\n?/g, '\n').trim())
    .pipe(z.string().min(10).max(3000)),
  consent: z.literal('on'),
  locale: z.enum(['es', 'en']).catch('es'),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** The public domain of a web address, without "www.", or null if it is not one. */
export function parseSiteUrl(value: string): { host: string; href: string } | null {
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    const host = url.hostname.replace(/\.$/, '').replace(/^www\./, '');
    const isDomain = /^(?:[a-z\d-]+\.)+(?:[a-z]{2,}|xn--[a-z\d-]+)$/.test(host);
    return isDomain ? { host, href: url.href } : null;
  } catch {
    return null;
  }
}

export const auditSchema = contactSchema.extend({
  message: z
    .string()
    .default('')
    .transform((value) => value.replace(/\r\n?/g, '\n').trim())
    .pipe(z.string().max(3000)),
  company: z.string().trim().min(2).max(80).regex(SINGLE_LINE),
  siteUrl: z
    .string()
    .trim()
    .max(200)
    .transform((value, context) => {
      const site = parseSiteUrl(value);
      if (site) return site;
      context.addIssue({ code: 'custom' });
      return z.NEVER;
    }),
  owner: z.literal('on'),
  marketing: z.literal('on').optional(),
});
