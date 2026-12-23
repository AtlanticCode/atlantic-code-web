# ADR 0001: Workers, adaptador y correo (2026-12-20)

**Contexto:** sitio estático con un endpoint, solo opciones gratuitas, y el correo del dominio en Google Workspace.

**Decisión:**

- Workers con static assets (no Pages): es lo que genera `@astrojs/cloudflare` 15 y admite la binding `send_email`.
- CLI `cf` con `cloudflare.config.ts`; sin wrangler.
- Cloudflare Email Service hacia un destino verificado (gratuito), tras la interfaz `Mailer`.
- CSP en `public/_headers` sin `unsafe-inline`; el endpoint pone sus propias cabeceras.
- `eslint-plugin-jsx-a11y-x` en lugar de `jsx-a11y`, que no admite ESLint 10.
- TypeScript 6: `astro check` y `typescript-eslint` aún no admiten la 7.

**Consecuencias:** el adaptador y `cf` son versiones recientes; revisar sus notas antes de actualizar.

## Versiones forzadas bajo `svgo` (2026-12-23)

`package.json` fuerza `css-select@7.0.0` y `css-what@8.1.0` (y con ello `domutils@4`) porque `svgo@4.1.0`, que usa Astro, pide versiones con avisos de seguridad. Quitar el `overrides` cuando `svgo` pida `css-select ^7`: Dependabot no lo actualiza.
