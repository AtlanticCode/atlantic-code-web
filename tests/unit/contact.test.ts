import { describe, expect, it, vi } from 'vitest';
import { handleContact, toResponse } from '../../src/server/contact/handler';
import type { ContactDependencies } from '../../src/server/contact/handler';
import { buildEmail, createCloudflareMailer } from '../../src/server/contact/mailer';
import { contactSchema } from '../../src/server/contact/schema';
import { verifyTurnstile } from '../../src/server/contact/turnstile';
import { parseSiteUrl } from '../../src/server/contact/schema';
import { createAuditRepository } from '../../src/server/audits/repository';
import { createTestDatabase } from './audit-database';

const URL_ = 'https://atlanticcode.dev/api/contact';
const VALID = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  message: 'Necesito una web para mi tienda.',
  consent: 'on',
  locale: 'es',
  'cf-turnstile-response': 'token',
};
const SENT_AT = new Date('2026-12-20T12:00:00Z');

function request(fields: Record<string, string> = VALID, headers: Record<string, string> = {}) {
  return new Request(URL_, {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      origin: 'https://atlanticcode.dev',
      accept: 'application/json',
      ...headers,
    },
    body: new URLSearchParams(fields).toString(),
  });
}

function dependencies(success = true) {
  return {
    turnstileSecret: 'secret',
    fetch: vi.fn<typeof fetch>(async () =>
      Response.json({ success, hostname: 'atlanticcode.dev' }),
    ),
    mailer: { send: vi.fn(async () => undefined) },
    now: () => SENT_AT,
  } satisfies ContactDependencies;
}

describe('schema', () => {
  it.each([
    ['name', 'A'],
    ['name', 'Ana\r\nBcc: x@example.com'],
    ['name', 'a'.repeat(81)],
    ['email', 'not-an-email'],
    ['email', 'ana@example.com\nbcc@example.com'],
    ['message', 'short'],
    ['message', 'a'.repeat(3001)],
    ['consent', ''],
  ])('rejects %s = %j', (field, value) => {
    expect(contactSchema.safeParse({ ...VALID, [field]: value }).success).toBe(false);
  });

  it('trims text and normalises line breaks', () => {
    const data = contactSchema.parse({ ...VALID, name: '  Ana  ', message: 'línea uno\r\ndos' });
    expect(data).toMatchObject({ name: 'Ana', message: 'línea uno\ndos' });
  });
});

describe('turnstile', () => {
  const check = { token: 'token', secret: 'secret', ip: '203.0.113.1' };

  it('sends the secret, token and IP', async () => {
    const { fetch } = dependencies();
    await expect(verifyTurnstile(check, fetch)).resolves.toBe(true);
    expect(String(fetch.mock.calls[0]?.[1]?.body)).toBe(
      'secret=secret&response=token&remoteip=203.0.113.1',
    );
  });

  it('checks the hostname only when one is expected', async () => {
    const other = vi.fn<typeof fetch>(async () =>
      Response.json({ success: true, hostname: 'evil.example' }),
    );
    await expect(verifyTurnstile(check, other)).resolves.toBe(true);
    await expect(verifyTurnstile({ ...check, hostname: 'atlanticcode.dev' }, other)).resolves.toBe(
      false,
    );
    await expect(
      verifyTurnstile({ ...check, hostname: 'atlanticcode.dev' }, dependencies().fetch),
    ).resolves.toBe(true);
  });

  it('fails closed', async () => {
    await expect(verifyTurnstile(check, dependencies(false).fetch)).resolves.toBe(false);
    await expect(verifyTurnstile(check, () => Promise.reject(new Error('offline')))).resolves.toBe(
      false,
    );
    await expect(verifyTurnstile({ ...check, token: '' }, dependencies().fetch)).resolves.toBe(
      false,
    );
  });
});

describe('mailer', () => {
  const message = {
    name: 'Ana',
    email: 'ana@example.com',
    message: '<img src=x>\nhola',
    locale: 'en' as const,
    sentAt: SENT_AT,
  };

  it('escapes user content and replies to the sender', () => {
    const email = buildEmail(message);
    expect(email).toMatchObject({ replyTo: 'ana@example.com', from: 'web@atlanticcode.dev' });
    expect(email.html).toContain('&lt;img src=x&gt;<br>hola');
    expect(email.text).toContain('Idioma de la página: en');
    expect(email.text).toContain('20 de diciembre de 2026');
  });

  it('delivers through the injected sender', async () => {
    const sender = { send: vi.fn(async () => undefined) };
    await createCloudflareMailer(sender).send(message);
    expect(sender.send).toHaveBeenCalledWith(buildEmail(message));
  });
});

describe('handler', () => {
  it('sends a valid message', async () => {
    const deps = dependencies();
    await expect(handleContact(request(), deps)).resolves.toMatchObject({ ok: true });
    expect(deps.mailer.send).toHaveBeenCalledOnce();
  });

  it.each<[string, Request, number]>([
    ['another method', new Request(URL_), 405],
    ['another content type', request(VALID, { 'content-type': 'application/json' }), 415],
    ['a foreign origin', request(VALID, { origin: 'https://example.com' }), 403],
    ['a huge body', request({ ...VALID, message: 'a'.repeat(50_000) }), 413],
    ['invalid fields', request({ ...VALID, email: 'x' }), 400],
    ['a form sent too fast', request({ ...VALID, elapsedMs: '500' }), 400],
  ])('rejects %s without sending', async (_, incoming, status) => {
    const deps = dependencies();
    await expect(handleContact(incoming, deps)).resolves.toMatchObject({ ok: false, status });
    expect(deps.mailer.send).not.toHaveBeenCalled();
  });

  it('names the invalid fields', async () => {
    const result = await handleContact(request({ ...VALID, name: '' }), dependencies());
    expect(result).toMatchObject({ code: 'invalid', fields: ['name'] });
  });

  it('accepts but drops a filled honeypot', async () => {
    const deps = dependencies();
    const result = await handleContact(request({ ...VALID, reference: 'spam' }), deps);
    expect(result.ok).toBe(true);
    expect(deps.mailer.send).not.toHaveBeenCalled();
  });

  it('rejects a failed Turnstile check', async () => {
    const deps = dependencies(false);
    await expect(handleContact(request(), deps)).resolves.toMatchObject({ code: 'turnstile' });
    expect(deps.mailer.send).not.toHaveBeenCalled();
  });

  it('logs no personal data when delivery fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const deps = dependencies();
    for (const [error, reason] of [
      [new TypeError(`rejected ${VALID.email}`), 'TypeError'],
      [Object.assign(new Error(`rejected ${VALID.email}`), { code: 'E_LIMIT' }), 'E_LIMIT'],
      [`rejected ${VALID.email}`, 'unknown'],
    ] as const) {
      deps.mailer.send.mockRejectedValueOnce(error);
      await expect(handleContact(request(), deps)).resolves.toMatchObject({ status: 502 });
      expect(log).toHaveBeenLastCalledWith(`contact: mail delivery failed (${reason})`);
    }
    log.mockRestore();
  });
});

describe('response', () => {
  it('is JSON and never cached for the enhanced form', async () => {
    const response = toResponse(request(), { ok: true, status: 200, locale: 'es' });
    expect(response.headers.get('cache-control')).toBe('no-store');
    await expect(response.json()).resolves.toEqual({ ok: true });
  });

  it('redirects a plain submit back to the page', () => {
    const plain = request(VALID, { accept: 'text/html' });
    const response = toResponse(plain, {
      ok: false,
      status: 400,
      code: 'invalid',
      locale: 'en',
    });
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/en/#contacto-error');
  });
});

describe('audit requests', () => {
  const fields = {
    ...VALID,
    name: '',
    message: '',
    audit: 'on',
    company: 'Tienda Ana',
    siteUrl: 'www.tienda.es/inicio',
    owner: 'on',
  };
  const withAudits = () => ({
    ...dependencies(),
    audits: createAuditRepository(createTestDatabase()),
  });

  it.each(['javascript:alert(1)', 'mailto:a@b.es', 'localhost', '192.168.1.1', 'sin punto'])(
    'rejects %s as a website',
    (value) => {
      expect(parseSiteUrl(value)).toBeNull();
    },
  );

  it('normalises the domain', () => {
    expect(parseSiteUrl('HTTPS://WWW.Tienda.es/a')?.host).toBe('tienda.es');
  });

  it('reserves a month, sends the notice and rejects the same website', async () => {
    const deps = withAudits();
    await expect(handleContact(request(fields), deps)).resolves.toMatchObject({
      ok: true,
      month: '2026-12',
    });
    expect(deps.mailer.send).toHaveBeenCalledWith(
      expect.objectContaining({
        audit: {
          company: 'Tienda Ana',
          siteUrl: 'https://tienda.es',
          month: '2026-12',
          marketing: false,
        },
      }),
    );
    await expect(handleContact(request(fields), deps)).resolves.toMatchObject({
      status: 409,
      code: 'duplicate',
    });
  });

  it('requires the authorisation box and the website', async () => {
    const result = await handleContact(
      request({ ...fields, owner: '', siteUrl: '' }),
      withAudits(),
    );
    expect(result).toMatchObject({ code: 'invalid', fields: ['siteUrl', 'owner'] });
  });

  it('frees the slot when the mail fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const deps = withAudits();
    deps.mailer.send.mockRejectedValueOnce(new Error('down'));
    await expect(handleContact(request(fields), deps)).resolves.toMatchObject({ status: 502 });
    await expect(handleContact(request(fields), deps)).resolves.toMatchObject({ ok: true });
  });

  it('is refused while the campaign is off', async () => {
    await expect(handleContact(request(fields), dependencies())).resolves.toMatchObject({
      code: 'invalid',
    });
  });
});
