import { SITE } from '../../config/site';
import type { LegalDocument } from '../types';

const updated = 'Last updated: December 2026';

export const legalEn: { notice: LegalDocument; privacy: LegalDocument } = {
  notice: {
    title: 'Legal notice',
    description: 'Owner, terms of use and governing law for atlanticcode.dev.',
    updated,
    sections: [
      {
        heading: 'Site owner',
        paragraphs: [
          'Owner: Mario Monzón Delgado, tax ID 42210834S, trading as Atlantic Code.',
          'Address: Calle Diego de Alcalá, 49, Local, 35110 Vecindario, Las Palmas (Gran Canaria).',
          `Contact: ${SITE.email}.`,
        ],
      },
      {
        heading: 'Terms of use',
        paragraphs: [
          'This site describes the software development services of Atlantic Code and lets you send an enquiry. It is free to use and needs no account.',
          'You agree to use it lawfully, without trying to damage it or sending illegal or offensive content or unsolicited advertising.',
          'Nothing published here is a binding offer. Each job is agreed in writing.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The text, design, logo, illustrations and code of this site belong to its owner or are used with permission. You may not reproduce them without authorisation.',
          'Third-party technology names belong to their owners and are only mentioned to describe the services.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: [
          'This notice is governed by Spanish law. Any dispute will be heard by the courts that the law designates.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    description: 'What data atlanticcode.dev processes, why, and how to exercise your rights.',
    updated,
    sections: [
      {
        heading: 'Data controller',
        paragraphs: [
          `Mario Monzón Delgado, tax ID 42210834S, address Calle Diego de Alcalá, 49, Local, 35110 Vecindario, Las Palmas (Gran Canaria). Contact: ${SITE.email}.`,
        ],
      },
      {
        heading: 'What I process and why',
        paragraphs: [
          'If you write to me through the form, I process your name, your email, your message, the page language and the date it was sent. I only use them to answer your enquiry.',
          'To block automated submissions, Cloudflare Turnstile analyses technical data from your browser and your IP address.',
        ],
      },
      {
        heading: 'Legal basis',
        paragraphs: [
          'Your consent, given by ticking the box before sending. You can withdraw it at any time, without affecting what was processed before.',
        ],
      },
      {
        heading: 'How long I keep it',
        paragraphs: [
          'I keep your data while I deal with your enquiry and afterwards only as long as needed to meet legal obligations.',
        ],
      },
      {
        heading: 'Who else has access',
        paragraphs: [
          'I do not sell or share your data. It is processed on my behalf by Cloudflare (hosting, form delivery, bot protection and analytics) and Google Workspace (my email provider).',
          'These providers may process data outside the European Economic Area. In that case the safeguards required by the General Data Protection Regulation apply.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          `You can ask to access, correct, delete, object to, restrict or move your data by writing to ${SITE.email}.`,
          'If you believe I have not respected your rights, you can complain to the Spanish Data Protection Agency (www.aepd.es).',
        ],
      },
      {
        heading: 'Cookies and analytics',
        paragraphs: [
          'To measure visits I use Cloudflare Web Analytics, which sets no cookies and does not follow you across sites. This website installs no advertising or tracking cookies.',
        ],
      },
    ],
  },
};
