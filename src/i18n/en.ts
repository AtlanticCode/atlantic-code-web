import { SITE } from '../config/site';
import { legalEn } from './legal/en';
import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Atlantic Code · Custom apps and websites in the Canaries',
    description:
      'Custom mobile apps, websites and backends for small businesses and freelancers in the Canary Islands. You deal with me directly, in plain language.',
  },
  common: {
    skipToContent: 'Skip to content',
    tagline: 'Software made in the Canaries',
    homeLink: 'Atlantic Code, go to the home page',
  },
  nav: {
    label: 'Main',
    services: 'Services',
    process: 'How I work',
    stack: 'Technologies',
    contact: 'Contact',
  },
  languageSwitch: { label: 'Language', names: { es: 'Español', en: 'English' } },
  hero: {
    eyebrow: 'Software made in the Canaries',
    title: 'Your business, well connected.',
    subtitle:
      'Custom apps and websites for small businesses and freelancers in the Canary Islands. You deal with me directly, in plain language.',
    cta: 'Tell me about your project',
    imageAlt: 'Geometric volcano rising from the ocean, with an orange ember above the summit',
  },
  services: {
    title: 'Services',
    items: [
      {
        title: 'Mobile apps',
        text: 'Your app for Android and iPhone, built with Flutter: one project for both.',
        imageAlt: 'Two phones joined by a zigzag line',
      },
      {
        title: 'Custom websites',
        text: 'Fast, secure and easy to update, without leaning on templates.',
        imageAlt: 'Browser windows made of geometric blocks',
      },
      {
        title: 'Backends and APIs',
        text: 'For when your project needs users, data or connections to other systems.',
        imageAlt: 'Network of connected hexagons',
      },
    ],
  },
  process: {
    title: 'How I work',
    steps: [
      { title: 'We talk', text: 'You tell me what you need, no tech talk required.' },
      { title: 'A clear proposal', text: 'Price, timeline and scope in writing before we start.' },
      { title: 'Weekly progress', text: 'You see what I have built and we adjust it together.' },
      {
        title: 'Delivery and upkeep',
        text: 'I leave it up and running, and I stick around in case you need me.',
      },
    ],
  },
  stack: { title: 'Technologies' },
  auditBanner: {
    title: 'Free website audit',
    text: 'Every month I review 5 websites for free: speed and mobile, local SEO, accessibility and security. You get a PDF report.',
    cta: 'Request my audit',
  },
  contact: {
    title: 'Tell me what you need',
    intro: 'I reply within one working day.',
    emailLead: 'If you prefer, email me at',
    location: 'Canary Islands',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      messageHint: 'Between 10 and 3000 characters.',
      consent: 'I have read and accept the',
      privacySummary: `Data controller: ${SITE.owner}. I use your data to answer your enquiry or carry out your audit, and to send you news only if you tick that box. You can exercise your rights at ${SITE.email}.`,
      consentLink: 'privacy policy',
      honeypot: 'Leave this field empty',
      submit: 'Send message',
      sending: 'Sending…',
      noscript: 'The form needs JavaScript to check that you are not a robot.',
      audit: {
        toggle: 'I want one of the free website audits',
        company: 'Company name',
        siteUrl: 'Your website address',
        owner: 'The website is mine or I am authorised to request its audit.',
        marketing: 'I want to receive Atlantic Code news by email (optional).',
        messageHint: 'Optional for the audit: tell me what worries you.',
        slots: '{free} of {total} audits left this month.',
        slotsFull: 'This month is full: your request will join the queue.',
        success:
          'Request received. Your audit is scheduled for {month}: you will get the report within 72 working hours of your turn starting.',
      },
      errors: {
        company: 'Enter the company name (2 to 80 characters).',
        siteUrl: 'Enter your website address, such as myshop.com.',
        owner: 'Tick the box to confirm you can request the audit.',
        pendingAudit: 'You already have an audit pending with that email.',
        duplicate: 'An audit has already been requested for that website.',
        full: 'The audit queue is full. Please try again in a month.',
        name: 'Enter your name (2 to 80 characters).',
        email: 'Enter a valid email address, such as name@domain.com.',
        message: 'Write a message between 10 and 3000 characters.',
        consent: 'Tick the box to accept the privacy policy.',
        turnstile: `I could not check that you are not a robot. Please try again or email me at ${SITE.email}.`,
        pending: `I am still checking that you are not a robot. Wait a few seconds and send it again, or email me at ${SITE.email}.`,
        timeout: `I could not confirm that your message was sent. If you do not hear back, email me at ${SITE.email}.`,
        server: 'Your message was not sent. Try again or email me instead.',
      },
      success: 'Thanks, I will reply within one working day.',
    },
  },
  footer: { legalNavLabel: 'Legal', legalNotice: 'Legal notice', privacy: 'Privacy policy' },
  notFound: {
    title: 'This page does not exist',
    text: 'The link may be mistyped, or the page may have moved.',
    cta: 'Back to the home page',
  },
  mail: {
    auditSubject: 'Website audit for',
    company: 'Company',
    website: 'Website',
    auditMonth: 'Assigned month',
    marketing: 'Wants news',
    yes: 'yes',
    no: 'no',
    subject: 'Website enquiry from',
    name: 'Name',
    email: 'Email',
    language: 'Page language',
    date: 'Sent',
  },
  legal: legalEn,
};
