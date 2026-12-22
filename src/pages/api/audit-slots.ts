import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { SITE } from '../../config/site';
import { freeSlots } from '../../server/audits/queue';
import { createAuditRepository } from '../../server/audits/repository';
import { SECURITY_HEADERS } from '../../server/contact/handler';

export const prerender = false;

export const GET: APIRoute = async () => {
  const headers = SECURITY_HEADERS;
  if (!SITE.audits.enabled) return new Response(null, { status: 404, headers });
  try {
    const { perMonth } = SITE.audits;
    const free = await freeSlots(createAuditRepository(env.DB), perMonth, new Date());
    return Response.json(
      { free, total: perMonth },
      { headers: { ...headers, 'Cache-Control': 'public, max-age=60' } },
    );
  } catch {
    console.error('audit-slots: database unavailable');
    return new Response(null, { status: 503, headers });
  }
};
