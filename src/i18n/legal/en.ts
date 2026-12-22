import { SITE } from '../../config/site';
import type { LegalDocument } from '../types';

// The analytics paragraph only appears once the beacon is actually installed.
const analytics =
  String(SITE.webAnalyticsToken) === ''
    ? []
    : [
        'To measure visits I use Cloudflare Web Analytics, which sets no cookies and does not follow you across sites. The basis is my legitimate interest in knowing how the site is used.',
      ];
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
        heading: 'Free website audits',
        paragraphs: [
          'There are at most 5 free audits a month, first come, first served. Requests beyond that move to the following months, within 6 months including the current one.',
          'You can only have one pending request per email address. Each website can request it once, and the request must come from its owner or someone authorised. Only public pages are reviewed, with no intrusive testing.',
          'You get a PDF report within 72 working hours of your turn starting. It does not commit you to buying anything.',
          'I may refuse requests that do not come from a business or whose website has unlawful content.',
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
          `If you write to me through the form, I process your name, your email, your message, the page language and the date it was sent. If you write straight to ${SITE.email}, I process whatever you include in your email. In both cases I only use it to answer your enquiry.`,
          'Your name, email and message are needed to reply: without them I cannot deal with your enquiry. An audit needs your name, email, company and website; the message is optional.',
          'To block automated submissions, Cloudflare Turnstile loads when you get close to the form and processes your IP address and technical data about your browser and connection. Cloudflare does this on my behalf to protect this site, and as a controller in its own right when it uses those signals to improve its bot detection. More at cloudflare.com/turnstile-privacy-policy.',
          'The server keeps technical logs of requests to the form, including your IP address, to detect errors and abuse.',
          'If you request a free audit, I also process your company name and website address. The request is stored in a database to order the monthly queue. If you ask for news, I use your email to send them.',
        ],
      },
      {
        heading: 'Legal basis',
        paragraphs: [
          'Enquiries sent through the form: your consent, given by ticking the box. You can withdraw it at any time, without affecting what was processed before.',
          'Enquiries sent by email: steps you ask me to take before entering into a contract or, where no job is involved, my legitimate interest in replying to you.',
          'Bot protection and technical logs: my legitimate interest in keeping the site secure and working.',
          'If we end up working together: performance of the contract and compliance with legal obligations.',
          'Free audits: steps you ask me to take before a possible contract. News by email: your consent, which you can withdraw at any time by writing to me.',
        ],
      },
      {
        heading: 'How long I keep it',
        paragraphs: [
          'I delete enquiries that do not lead to a job one year after the last message.',
          'If we work together, I keep the data for as long as the relationship lasts and then for the periods the law requires.',
          'Technical logs of the form are deleted after 7 days at most.',
          'I delete audit data one year after delivering the report. If you agreed to receive news, I keep your name, email and audited website until you withdraw your consent.',
        ],
      },
      {
        heading: 'Who else has access',
        paragraphs: [
          'I do not sell or share your data. It is processed on my behalf by Cloudflare (hosting, database, form delivery and bot protection) and Google Workspace (my email provider).',
          `Cloudflare, Inc. and Google LLC are based in the United States and rely on the EU-US Data Privacy Framework. Their data processing terms also provide for the European Commission's standard contractual clauses. You can ask me about these safeguards at ${SITE.email}.`,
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
        paragraphs: ['This website installs no advertising or tracking cookies.', ...analytics],
      },
    ],
  },
};
