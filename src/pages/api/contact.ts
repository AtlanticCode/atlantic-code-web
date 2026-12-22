import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { SITE } from '../../config/site';
import { createAuditRepository } from '../../server/audits/repository';
import { handleContact, toResponse } from '../../server/contact/handler';
import { createCloudflareMailer } from '../../server/contact/mailer';

export const prerender = false;

export const ALL: APIRoute = async ({ request }) => {
  const result = await handleContact(request, {
    turnstileSecret: env.TURNSTILE_SECRET_KEY,
    fetch: (input, init) => fetch(input, init),
    mailer: createCloudflareMailer(env.EMAIL),
    now: () => new Date(),
    audits: SITE.audits.enabled ? createAuditRepository(env.DB) : undefined,
  });
  return toResponse(request, result);
};
