import { SITE } from '../../config/site';
import { getDictionary, DEFAULT_LOCALE } from '../../i18n';
import type { ContactInput } from './schema';

export type ContactMessage = Omit<ContactInput, 'consent'> & {
  sentAt: Date;
  audit?: { company: string; siteUrl: string; month: string; marketing: boolean };
};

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

export function buildEmail(contact: ContactMessage): Email {
  const { name, email, message, locale, sentAt, audit } = contact;
  const labels = getDictionary(DEFAULT_LOCALE).mail;
  const date = new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: SITE.timeZone,
  }).format(sentAt);
  const details = [
    ...(audit ? [] : [`${labels.name}: ${name}`]),
    `${labels.email}: ${email}`,
    `${labels.language}: ${locale}`,
    `${labels.date}: ${date}`,
    ...(audit
      ? [
          `${labels.company}: ${audit.company}`,
          `${labels.website}: ${audit.siteUrl}`,
          `${labels.auditMonth}: ${audit.month}`,
          `${labels.marketing}: ${audit.marketing ? labels.yes : labels.no}`,
        ]
      : []),
  ];

  return {
    from: SITE.senderEmail,
    to: SITE.email,
    replyTo: email,
    subject: `${audit ? labels.auditSubject : labels.subject} ${name}`,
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
