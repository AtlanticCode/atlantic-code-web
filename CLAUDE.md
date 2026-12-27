# Atlantic Code — web

Landing ES/EN de `atlanticcode.dev`. Requisitos completos en [SPECS.md](SPECS.md); marca en `docs/Atlantic Code, branding book.html`.

## Stack
Astro (estático) + TypeScript `strictest` · Tailwind CSS 4 (`@tailwindcss/vite`) · Cloudflare Workers con static assets (`@astrojs/cloudflare`, CLI `cf`, `cloudflare.config.ts`) · Email Service · Turnstile · zod · Vitest · Playwright.

## Comandos
| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor local |
| `npm run build` / `preview` | Compilar / servir la compilación |
| `npm run check` | Tipos (`astro check`) |
| `npm run lint` / `format` | ESLint / Prettier |
| `npm test` / `npm run test:e2e` | Vitest / Playwright |

## Capas
- `src/components/ui`: piezas reutilizables, sin textos.
- `src/components/sections`: bloques de la landing; reciben el diccionario.
- `src/design-system`: página de muestra `/design-system`, solo en desarrollo y pruebas (sus textos no van a `src/i18n`).
- `src/layouts`, `src/pages`: composición y rutas.
- `src/i18n`: todos los textos. `src/config/site.ts`: datos del sitio.
- `src/server/contact`: lógica pura del formulario, dependencias inyectadas, sin Astro.

## Ramas
- `develop` es la rama de pruebas. Cada tarea empieza en una rama nueva creada a partir de `develop`.
- Al terminar la tarea, mergear esa rama a `develop`.
- `main` publica la web y está protegida: exige la CI (`verify`) también al administrador. Se publica solo cuando se pida, con un PR de `develop` a `main` (`gh pr create --base main --head develop`) y, con la CI en verde, `gh pr merge --merge`. Nunca push directo.

## Reglas que se cumplen siempre
- Colores solo desde `src/styles/tokens.css`, usados con las clases de Tailwind que define `src/styles/theme.css`. Sin colores sueltos en componentes. Guía: `docs/DESIGN_SYSTEM.md`.
- Usar las piezas de `src/components/ui` antes de crear otras; si cambia una, actualizar la página de muestra.
- Animar solo `transform` y `opacity`, con `motion-safe:`; lo automático dura menos de 5 s y no se repite.
- Textos solo en `src/i18n`; `es.ts` y `en.ts` con las mismas claves.
- **Nunca** tocar MX ni DNS, ni activar Email Routing (el correo está en Google Workspace).
- No modificar nada en la cuenta de Cloudflare ni en servicios externos; no usar MCP que den acceso a ella. Los pasos manuales van a `docs/CLOUDFLARE_SETUP.md`.
- Sin secretos en el repositorio (`.dev.vars` ignorado).
- No inventar datos personales, legales ni de contacto.
- Sin scripts ni estilos en línea (la CSP no permite `unsafe-inline`).
- Sin JS de cliente salvo formulario y Turnstile.
- Dependencias, skills, plugins o MCP nuevos: preguntar antes.
- Ilustraciones de la interfaz: SVG propios con los tokens. Imágenes de mapa de bits solo con la skill `agy-images`; nunca `--dangerously-skip-permissions`. Excepción: las capturas reales de proyectos, con `scripts/capture-project.mjs` y permiso del cliente.
- Commits pequeños en Conventional Commits, con las comprobaciones en verde.

## Subagentes (`.claude/agents/`)
El hilo principal escribe todo el código; los subagentes son de solo lectura, no se encadenan y entregan ≤300 palabras ordenadas por gravedad, con ruta y corrección propuesta.
- `docs-researcher`: antes de decisiones que dependan de funciones cambiantes.
- `security-reviewer`: tras el formulario y antes de cerrar.
- `quality-reviewer`: tras cada fase de interfaz y al final.

Lanzarlos en paralelo si son independientes; no usarlos para tareas de dos lecturas.
