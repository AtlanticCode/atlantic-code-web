import type { z } from 'zod';
import { SITE } from '../../config/site';
import { reserveSlot } from '../audits/queue';
import type { AuditRepository } from '../audits/queue';
import { PAGE_PATHS, SECTION_IDS } from '../../i18n';
import type { Locale } from '../../i18n';
import type { ContactMessage, Mailer } from './mailer';
import { auditSchema, contactSchema } from './schema';
import { verifyTurnstile } from './turnstile';

const MAX_BODY_BYTES = 40_000;
const MIN_FILL_TIME_MS = 3_000;

export interface ContactDependencies {
  turnstileSecret: string;
  fetch: typeof fetch;
  mailer: Mailer;
  now: () => Date;
  /** Absent while the campaign is off. */
  audits?: AuditRepository | undefined;
}

export type ContactResult =
  | { ok: true; status: 200; locale: Locale; month?: string }
  | {
      ok: false;
      status: 400 | 403 | 405 | 409 | 413 | 415 | 502;
      code: 'invalid' | 'turnstile' | 'server' | 'duplicate' | 'full';
      locale: Locale;
      fields?: string[];
    };

type Failure = Extract<ContactResult, { ok: false }>;

function failure(
  status: Failure['status'],
  code: Failure['code'] = 'server',
  locale: Locale = 'es',
): Failure {
  return { ok: false, status, code, locale };
}

// "localhost" can only be the request host during local development and tests.
function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const url = new URL(request.url);
  return origin === SITE.url || (url.hostname === 'localhost' && origin === url.origin);
}

// Turnstile's test keys answer with a made-up host, so local runs skip the host check.
function expectedTurnstileHostname(request: Request): string | undefined {
  return new URL(request.url).hostname === 'localhost' ? undefined : new URL(SITE.url).hostname;
}

function rejectRequest(request: Request): Failure | null {
  if (request.method !== 'POST') return failure(405);
  const type = request.headers.get('content-type') ?? '';
  if (!type.startsWith('application/x-www-form-urlencoded')) return failure(415);
  if (!isAllowedOrigin(request)) return failure(403);
  return null;
}

/** Stops reading as soon as the limit is passed, whatever Content-Length claims. */
async function readBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
    size += chunk.value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(chunk.value, { stream: true });
  }
  return body + decoder.decode();
}

function isTooFast(elapsed: string | undefined): boolean {
  return Boolean(elapsed) && !(Number(elapsed) >= MIN_FILL_TIME_MS);
}

export async function handleContact(
  request: Request,
  dependencies: ContactDependencies,
): Promise<ContactResult> {
  const rejected = rejectRequest(request);
  if (rejected) return rejected;

  const body = await readBody(request);
  if (body === null) return failure(413);
  const fields = Object.fromEntries(new URLSearchParams(body));
  const locale: Locale = fields['locale'] === 'en' ? 'en' : 'es';

  const isAudit = fields['audit'] === 'on';
  const audits = isAudit ? dependencies.audits : undefined;
  if (isAudit && !audits) return { ...failure(400, 'invalid', locale), fields: ['audit'] };

  const parsed = (isAudit ? auditSchema : contactSchema).safeParse(fields);
  if (!parsed.success) {
    const invalid = parsed.error.issues.map((issue) => String(issue.path[0]));
    return { ...failure(400, 'invalid', locale), fields: [...new Set(invalid)] };
  }

  // Bots that fill the hidden field are told it worked, so they do not adapt.
  if (fields['reference']) return { ok: true, status: 200, locale };
  if (isTooFast(fields['elapsedMs'])) return failure(400, 'server', locale);

  const human = await verifyTurnstile(
    {
      token: fields['cf-turnstile-response'] ?? '',
      secret: dependencies.turnstileSecret,
      ip: request.headers.get('cf-connecting-ip'),
      hostname: expectedTurnstileHostname(request),
    },
    dependencies.fetch,
  );
  if (!human) return failure(403, 'turnstile', locale);

  const sentAt = dependencies.now();
  if (audits) {
    return requestAudit(auditSchema.parse(fields), sentAt, audits, dependencies.mailer);
  }
  const { name, email, message } = contactSchema.parse(fields);
  return (await deliver(dependencies.mailer, { name, email, message, locale, sentAt }))
    ? { ok: true, status: 200, locale }
    : failure(502, 'server', locale);
}

async function deliver(mailer: Mailer, message: ContactMessage): Promise<boolean> {
  try {
    await mailer.send(message);
    return true;
  } catch (error) {
    logFailure('mail delivery', error);
    return false;
  }
}

// Only the provider's error code or the error type: the message itself holds personal data.
function logFailure(step: string, error: unknown): void {
  const type = error instanceof Error ? error.name : 'unknown';
  const reason = error instanceof Error && 'code' in error ? String(error.code) : type;
  console.error(`contact: ${step} failed (${reason})`);
}

async function requestAudit(
  data: z.infer<typeof auditSchema>,
  sentAt: Date,
  audits: AuditRepository,
  mailer: Mailer,
): Promise<ContactResult> {
  const { company, email, locale, siteUrl } = data;
  const marketing = data.marketing === 'on';
  try {
    const reservation = await reserveSlot(
      audits,
      { host: siteUrl.host, company, email, locale, marketing },
      SITE.audits,
      sentAt,
    );
    if (reservation.status !== 'reserved') return failure(409, reservation.status, locale);

    const { month } = reservation;
    const audit = { company, siteUrl: `https://${siteUrl.host}`, month, marketing };
    // The company stands in for the sender's name; an audit carries no message.
    if (await deliver(mailer, { name: company, email, message: '', locale, sentAt, audit })) {
      return { ok: true, status: 200, locale, month };
    }
    // Without the notice nobody would know about the request, so the slot is released.
    // A failure here leaves the website taken: it has to be deleted by hand.
    await audits.remove(siteUrl.host).catch((error: unknown) => {
      logFailure('audit slot release', error);
    });
  } catch (error) {
    logFailure('audit request', error);
  }
  return failure(502, 'server', locale);
}

// public/_headers does not apply to Worker responses, so they are set here.
export const SECURITY_HEADERS = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
};

/** JSON for the enhanced form, a redirect back to the page for a plain submit. */
export function toResponse(request: Request, result: ContactResult): Response {
  const headers = new Headers(SECURITY_HEADERS);
  if (result.status === 405) headers.set('Allow', 'POST');

  const wantsJson = request.headers.get('accept')?.includes('application/json');
  if (wantsJson || result.status === 405) {
    const { ok } = result;
    const body = ok
      ? { ok, month: result.month }
      : { ok, code: result.code, fields: result.fields };
    return Response.json(body, { status: result.status, headers });
  }

  const anchor = result.ok ? SECTION_IDS.sent : SECTION_IDS.failed;
  headers.set('Location', `${PAGE_PATHS.home[result.locale]}#${anchor}`);
  return new Response(null, { status: 303, headers });
}
