import { SITE } from '../config/site';
import { legalEn } from './legal/en';
import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Custom apps and websites in the Canaries · Atlantic Code',
    description:
      'I build custom apps, websites and backends for small businesses and freelancers in the Canary Islands. Work directly with me, with clear pricing and timelines.',
  },
  common: {
    skipToContent: 'Skip to content',
    tagline: 'Software made in the Canaries',
    homeLink: 'Atlantic Code, go to the home page',
  },
  nav: {
    label: 'Main',
    menu: 'Menu',
    services: 'Services',
    projects: 'Projects',
    process: 'How I work',
    stack: 'Technologies',
    contact: 'Contact',
  },
  languageSwitch: { label: 'Language', names: { es: 'Español', en: 'English' } },
  hero: {
    eyebrow: 'Software made in the Canaries',
    title: 'Custom apps and websites for small businesses and freelancers',
    titleAccent: 'Custom',
    subtitle:
      'You work directly with me, we agree on the price and timeline upfront, and you see progress every week.',
    cta: 'Let’s talk about your project',
    secondaryCta: 'See services',
    imageAlt: 'Geometric volcano rising from the ocean, with an orange ember above the summit',
  },
  services: {
    title: 'Services',
    items: [
      {
        title: 'Mobile apps',
        text: 'Reach customers on Android and iPhone with one app, built in Flutter for both platforms.',
        imageAlt: 'Two phones joined by a zigzag line',
      },
      {
        title: 'Custom websites',
        text: 'A fast, secure website designed for your business and easy to update, without templates that hold you back.',
        imageAlt: 'Browser windows made of geometric blocks',
      },
      {
        title: 'Backends and APIs',
        text: 'Connect your website or app to users, data and other systems so your business tools work together.',
        imageAlt: 'Network of connected hexagons',
      },
    ],
    included: {
      title: 'In every project',
      items: [
        { title: 'Direct contact', text: 'You always talk to me, with no go-betweens.' },
        { title: 'All in writing', text: 'Price, timeline and scope, before we start.' },
        { title: 'Help after delivery', text: 'Maintenance when you need it.' },
      ],
    },
  },
  projects: {
    title: 'Projects',
    workTitle: 'What I did',
    cta: 'Visit the website',
    casita: {
      client: 'Bakery and café in Cruce de Arinaga, Gran Canaria',
      text: 'A website where customers can check the menu and prices, search for a product, and find out how to order and how to get to the shop.',
      work: ['Website design', 'Development and launch', 'Copy and menu', 'Maintenance'],
      desktopAlt:
        'Home page on a computer: logo, the headline “Roscones de Reyes” and a photo of a cream-filled Epiphany cake',
      mobileAlt: 'The same home page on a phone, with the menu and buttons centred',
    },
  },
  process: {
    title: 'How I work',
    steps: [
      {
        title: 'I learn what you need',
        text: 'Tell me how your business works and what you want to solve. No tech talk required.',
      },
      {
        title: 'We agree on a plan',
        text: 'You get the price, timeline and scope in writing before we start.',
      },
      {
        title: 'We review progress',
        text: 'Each week, you see what I have built and we agree on the next steps.',
      },
      {
        title: 'Delivery and upkeep',
        text: 'I get your project up and running, and can help with maintenance when you need it.',
      },
    ],
  },
  stack: { title: 'Technologies' },
  auditBanner: {
    title: 'Is your website helping you sell?',
    offer: 'I’ll review it for free',
    text: 'You get a PDF report with what I found in five areas:',
    areas: ['Speed', 'Mobile experience', 'Local SEO', 'Accessibility', 'Security'],
    cta: 'Get my free audit',
    reassurance: 'No strings attached',
    slotsDefault: '{total} free audits a month',
    slots: '{free} of {total} left this month',
    slotsFull: 'Month full: you join the queue',
    imageAlt: 'Report with several reviewed areas under a magnifier',
  },
  contact: {
    title: 'Tell me what you want to improve',
    intro: 'Tell me what your business needs. I will reply within one working day.',
    emailLead: 'If you prefer, email me at',
    location: 'Canary Islands',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      messageHint: 'Briefly tell me what you need (10 to 3000 characters).',
      consent: 'I have read and accept the',
      privacySummary: `Data controller: ${SITE.owner}. I use your data to answer your enquiry or carry out your audit, and to send you news only if you tick that box. You can exercise your rights at ${SITE.email}.`,
      consentLink: 'privacy policy',
      honeypot: 'Leave this field empty',
      submit: 'Send enquiry',
      sending: 'Sending…',
      noscript: 'The form needs JavaScript to check that you are not a robot.',
      choice: {
        legend: 'What do you need?',
        project: 'To tell you about a project',
        audit: 'A free website audit',
      },
      audit: {
        submit: 'Request my audit',
        company: 'Company name',
        siteUrl: 'Your website address',
        owner: 'The website is mine or I am authorised to request its audit.',
        marketing: 'I want to receive Atlantic Code news by email (optional).',
        slots: '{free} of {total} audits left this month.',
        slotsFull: 'This month is full: your request will join the queue.',
        success:
          'Request received. Your audit is scheduled for {month}: you will get the report within 72 working hours of your turn starting.',
      },
      errors: {
        company: 'Enter the company name (2 to 80 characters).',
        siteUrl: 'Enter your website address, such as myshop.com.',
        owner: 'Tick the box to confirm you can request the audit.',
        duplicate: `There is already a request for that website or email. If you think this is a mistake, email me at ${SITE.email}.`,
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
