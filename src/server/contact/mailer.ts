import { SITE } from '../../config/site';
import { getDictionary, DEFAULT_LOCALE } from '../../i18n';
import type { ContactInput } from './schema';

export type ContactMessage = Omit<ContactInput, 'consent'> & { sentAt: Date };

export interface Mailer {
  send(message: ContactMessage): Promise<void>;
}

export interface Email {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

export interface EmailSender {
  send(email: Email): Promise<unknown>;
}

const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ENTITIES[character] ?? character);
}

export function buildEmail({ name, email, message, locale, sentAt }: ContactMessage): Email {
  const labels = getDictionary(DEFAULT_LOCALE).mail;
  const date = new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: SITE.timeZone,
  }).format(sentAt);
  const details = [
    `${labels.name}: ${name}`,
    `${labels.email}: ${email}`,
    `${labels.language}: ${locale}`,
    `${labels.date}: ${date}`,
  ];

  return {
    from: SITE.senderEmail,
    to: SITE.email,
    replyTo: email,
    subject: `${labels.subject} ${name}`,
    text: `${details.join('\n')}\n\n${message}\n`,
    html: `<p>${details.map(escapeHtml).join('<br>')}</p><p>${escapeHtml(message).replaceAll('\n', '<br>')}</p>`,
  };
}

export function createCloudflareMailer(sender: EmailSender): Mailer {
  return {
    async send(message) {
      await sender.send(buildEmail(message));
    },
  };
}
