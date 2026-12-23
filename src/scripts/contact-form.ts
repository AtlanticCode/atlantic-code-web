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
const AUDIT_FIELD_NAMES = ['company', 'siteUrl', 'email', 'consent', 'owner'];

function auditOption(form: HTMLFormElement): HTMLInputElement | null {
  return form.querySelector<HTMLInputElement>('[name="audit"][value="on"]');
}

function isAudit(form: HTMLFormElement): boolean {
  return auditOption(form)?.checked ?? false;
}

/** Keeps what screen readers announce as required in step with the chosen option. */
function syncAuditFields(form: HTMLFormElement): void {
  const audit = isAudit(form);
  for (const name of ['company', 'siteUrl', 'owner', 'name', 'message']) {
    const field = form.elements.namedItem(name) as Field | null;
    if (field) field.required = name === 'name' || name === 'message' ? !audit : audit;
  }
  for (const field of form.querySelectorAll('[aria-invalid]'))
    field.removeAttribute('aria-invalid');
  for (const error of form.querySelectorAll('[data-error-for]')) error.textContent = '';
}

function fieldsOf(form: HTMLFormElement): Field[] {
  const names = isAudit(form) ? AUDIT_FIELD_NAMES : FIELD_NAMES;
  return names.map((name) => form.elements.namedItem(name) as Field);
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

/** While correcting, an error goes away as soon as the value is right; none appears early. */
function clearFixedError(form: HTMLFormElement, target: EventTarget | null): void {
  const field = fieldsOf(form).find((candidate) => candidate === target);
  if (field?.getAttribute('aria-invalid') === 'true' && isValid(field)) {
    showError(form, field, false);
  }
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

type Tone = 'sending' | 'success' | 'error';

function clearStatus(status: HTMLElement): void {
  for (const box of status.querySelectorAll<HTMLElement>('[data-tone]')) {
    box.hidden = true;
    const text = box.querySelector('[data-text]');
    if (text) text.textContent = '';
  }
}

function showStatus(status: HTMLElement, tone: Tone, message = ''): void {
  clearStatus(status);
  const box = status.querySelector<HTMLElement>(`[data-tone="${tone}"]`);
  const text = box?.querySelector('[data-text]');
  if (!box || !text) return;
  text.textContent = message;
  box.hidden = false;
  if (tone !== 'sending') status.focus();
}

interface Reply {
  ok: boolean;
  code?: string;
  fields?: string[];
  month?: string;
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

/** "2027-01" as "enero de 2027", in the page language. */
function monthName(month: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01T00:00:00Z`));
}

function successText(form: HTMLFormElement, { month }: Reply): string {
  if (!month) return form.dataset['success'] ?? '';
  const template = form.dataset['auditSuccess'] ?? '';
  return template.replace('{month}', monthName(month, form.dataset['locale'] ?? 'es'));
}

function handleReply(form: HTMLFormElement, reply: Reply, status: HTMLElement): void {
  if (reply.ok) {
    form.reset();
    syncAuditFields(form);
    void showSlots();
    showStatus(status, 'success', successText(form, reply));
    return;
  }
  if (reply.code === 'invalid') {
    clearStatus(status);
    if (markInvalid(form, (field) => reply.fields?.includes(field.name) ?? false)) return;
  }
  const keys: Record<string, string> = {
    turnstile: 'turnstileError',
    timeout: 'timeoutError',
    duplicate: 'duplicateError',
    full: 'fullError',
    pending: 'pendingAuditError',
  };
  showStatus(status, 'error', form.dataset[keys[reply.code ?? ''] ?? 'serverError']);
}

async function submit(form: HTMLFormElement): Promise<void> {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const button = form.querySelector('button');
  if (!status || !button) return;
  clearStatus(status);
  if (markInvalid(form, (field) => !isValid(field))) return;
  // Sending without a token would only be rejected, and resetting would restart the check.
  if (!new FormData(form).get('cf-turnstile-response')) {
    showStatus(status, 'error', form.dataset['pending']);
    return;
  }

  button.disabled = true;
  showStatus(status, 'sending', form.dataset['sending']);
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

/** Fills every counter of the page: the banner and the form. */
async function showSlots(): Promise<void> {
  const targets = document.querySelectorAll<HTMLElement>('[data-slots]');
  if (targets.length === 0) return;
  try {
    const response = await fetch('/api/audit-slots');
    if (!response.ok) return;
    const { free, total } = (await response.json()) as { free: number; total: number };
    for (const target of targets) {
      const template = target.dataset[free > 0 ? 'message' : 'full'] ?? '';
      target.textContent = template
        .replace('{free}', String(free))
        .replace('{total}', String(total));
    }
  } catch {
    // The counter is extra information: without it the page works the same.
  }
}

/** One request, when the banner or the form is close, whichever comes first. */
function showSlotsWhenNeeded(form: HTMLFormElement): void {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      void showSlots();
    },
    { rootMargin: '600px' },
  );
  observer.observe(form);
  const banner = document.querySelector('[data-audit-banner]');
  if (banner) observer.observe(banner);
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
  showSlotsWhenNeeded(form);
  syncAuditFields(form);
  form.addEventListener('change', ({ target }) => {
    if (target instanceof HTMLInputElement && target.name === 'audit') syncAuditFields(form);
  });
  document.querySelector('[data-audit-link]')?.addEventListener('click', () => {
    const option = auditOption(form);
    if (!option) return;
    option.checked = true;
    syncAuditFields(form);
  });
  form.addEventListener('input', (event) => {
    clearFixedError(form, event.target);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void submit(form);
  });
}
