// Progressive enhancement: without this script the form posts normally.
export {};

declare global {
  interface Window {
    turnstile?: {
      render(container: HTMLElement, options: Record<string, string>): unknown;
      reset(): void;
    };
  }
}

// Longer than the server's own limit for the robot check, plus the mail delivery.
const SEND_TIMEOUT_MS = 20_000;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

type Field = HTMLInputElement | HTMLTextAreaElement;

const FIELD_NAMES = ['name', 'email', 'message', 'consent'];

function fieldsOf(form: HTMLFormElement): Field[] {
  return FIELD_NAMES.map((name) => form.elements.namedItem(name) as Field);
}

function isValid(field: Field): boolean {
  if (field instanceof HTMLInputElement && field.type === 'checkbox') return field.checked;
  const { length } = field.value.trim();
  return field.validity.valid && length >= field.minLength && length <= field.maxLength;
}

function showError(form: HTMLFormElement, field: Field, invalid: boolean): void {
  const error = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
  if (error) error.textContent = invalid ? (error.dataset['message'] ?? '') : '';
  field.setAttribute('aria-invalid', String(invalid));
}

function markInvalid(form: HTMLFormElement, isInvalid: (field: Field) => boolean): boolean {
  const invalid = fieldsOf(form).filter((field) => {
    const bad = isInvalid(field);
    showError(form, field, bad);
    return bad;
  });
  invalid[0]?.focus();
  return invalid.length > 0;
}

interface Reply {
  ok: boolean;
  code?: string;
  fields?: string[];
}

async function post(form: HTMLFormElement): Promise<Reply> {
  const data = new URLSearchParams();
  new FormData(form).forEach((value, key) => {
    if (typeof value === 'string') data.set(key, value);
  });
  data.set('elapsedMs', String(Math.round(performance.now())));
  const controller = new AbortController();
  const timer = window.setTimeout(() => {
    controller.abort();
  }, SEND_TIMEOUT_MS);
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: controller.signal,
    });
    return (await response.json()) as Reply;
  } finally {
    window.clearTimeout(timer);
  }
}

function handleReply(form: HTMLFormElement, reply: Reply, status: HTMLElement): void {
  if (reply.ok) {
    form.reset();
    status.textContent = form.dataset['success'] ?? '';
    status.focus();
    return;
  }
  if (reply.code === 'invalid') {
    status.textContent = '';
    markInvalid(form, (field) => reply.fields?.includes(field.name) ?? false);
    return;
  }
  const keys: Record<string, string> = { turnstile: 'turnstileError', timeout: 'timeoutError' };
  status.textContent = form.dataset[keys[reply.code ?? ''] ?? 'serverError'] ?? '';
  status.focus();
}

async function submit(form: HTMLFormElement): Promise<void> {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const button = form.querySelector('button');
  if (!status || !button || markInvalid(form, (field) => !isValid(field))) return;
  // Sending without a token would only be rejected, and resetting would restart the check.
  if (!new FormData(form).get('cf-turnstile-response')) {
    status.textContent = form.dataset['pending'] ?? '';
    status.focus();
    return;
  }

  button.disabled = true;
  status.textContent = form.dataset['sending'] ?? '';
  try {
    handleReply(form, await post(form), status);
  } catch (error) {
    // After a timeout the message may still have gone out.
    const timedOut = error instanceof DOMException && error.name === 'AbortError';
    handleReply(form, { ok: false, code: timedOut ? 'timeout' : 'server' }, status);
  } finally {
    button.disabled = false;
    // A Turnstile token is single use.
    window.turnstile?.reset();
  }
}

/** The widget weighs more than the rest of the page, so it waits until the form is close. */
function loadTurnstileWhenNeeded(form: HTMLFormElement): void {
  const container = form.querySelector<HTMLElement>('.cf-turnstile');
  if (!container) return;
  let requested = false;

  const load = (): void => {
    if (requested) return;
    requested = true;
    const script = document.createElement('script');
    script.src = TURNSTILE_SRC;
    script.async = true;
    script.addEventListener('load', () => {
      const { sitekey = '', language = 'auto', theme = 'auto' } = container.dataset;
      window.turnstile?.render(container, { sitekey, language, theme });
    });
    // The next focus on the form tries again.
    script.addEventListener('error', () => {
      script.remove();
      requested = false;
    });
    document.head.append(script);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    },
    { rootMargin: '600px' },
  );
  observer.observe(form);
  form.addEventListener('focusin', load);
}

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) {
  form.noValidate = true;
  loadTurnstileWhenNeeded(form);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void submit(form);
  });
}
