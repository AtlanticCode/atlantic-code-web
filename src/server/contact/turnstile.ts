const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export interface TurnstileCheck {
  token: string;
  secret: string;
  ip: string | null;
}

/** Fails closed: any network or format problem counts as not verified. */
export async function verifyTurnstile(
  { token, secret, ip }: TurnstileCheck,
  fetcher: typeof fetch,
): Promise<boolean> {
  if (!token || token.length > 2048 || !secret) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);

  try {
    const response = await fetcher(SITEVERIFY_URL, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(10_000),
    });
    const result: unknown = await response.json();
    return (
      response.ok &&
      typeof result === 'object' &&
      result !== null &&
      'success' in result &&
      result.success === true
    );
  } catch {
    return false;
  }
}
