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
