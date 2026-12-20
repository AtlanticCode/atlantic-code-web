import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { handleContact, toResponse } from '../../server/contact/handler';
import { createCloudflareMailer } from '../../server/contact/mailer';

export const prerender = false;

export const ALL: APIRoute = async ({ request }) => {
  const result = await handleContact(request, {
    turnstileSecret: env.TURNSTILE_SECRET_KEY,
    fetch: (input, init) => fetch(input, init),
    mailer: createCloudflareMailer(env.EMAIL),
    now: () => new Date(),
  });
  return toResponse(request, result);
};
