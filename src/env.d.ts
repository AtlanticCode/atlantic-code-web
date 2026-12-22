interface ImportMetaEnv {
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}

declare module 'cloudflare:workers' {
  export const env: {
    EMAIL: import('./server/contact/mailer').EmailSender;
    TURNSTILE_SECRET_KEY: string;
    DB: import('./server/audits/repository').Database;
  };
}
