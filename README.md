# Atlantic Code — web

Landing en español (`/`) e inglés (`/en/`) de [atlanticcode.dev](https://atlanticcode.dev): Astro + Cloudflare Workers. Requisitos en [SPECS.md](SPECS.md).

## Instalar y ejecutar

Necesitas Node 22.19 o superior (CI usa Node 24).

```sh
npm ci
cp .dev.vars.example .dev.vars   # claves de prueba de Turnstile
npm run dev
```

En local el correo se simula: no se envía nada.

## Probar

```sh
npm run format:check
npm run lint
npm run check
npm test
npx playwright install chromium webkit firefox   # la primera vez y al actualizar Playwright
npm run test:e2e                  # compila, arranca y prueba
npm audit --audit-level=high
```

## Desplegar

Lo hace la integración de Cloudflare con el repositorio. La configuración inicial y los pasos de DNS están en [docs/CLOUDFLARE_SETUP.md](docs/CLOUDFLARE_SETUP.md). **Léelo antes del primer despliegue.**

## Cambiar cosas habituales

| Qué                                              | Dónde                                                                            |
| ------------------------------------------------ | -------------------------------------------------------------------------------- |
| Textos                                           | `src/i18n/es.ts`, `en.ts` y `src/i18n/legal/`                                    |
| Correo, dominio, token de analítica, tecnologías | `src/config/site.ts`                                                             |
| Colores y escala                                 | `src/styles/tokens.css`                                                          |
| Imagen para redes                                | `node scripts/build-og-image.mjs`                                                |
| Ilustraciones de la interfaz                     | SVG propios: `HeroScene`, `ServiceArt` y `AuditArt` en `src/components/sections` |
| Imágenes de mapa de bits                         | skill `agy-images`; registro en `docs/IMAGES.md`                                 |
