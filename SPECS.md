# SPECS — web de Atlantic Code

Requisitos del sitio `https://atlanticcode.dev`. La marca sale de `docs/Atlantic Code, branding book.html`; si algo choca con la marca, gana la marca.

## 1. Objetivo y alcance
Landing de una página para Atlantic Code (desarrollador freelance en Canarias): portada, servicios, proyectos, cómo trabajo, tecnologías y contacto, más aviso legal, política de privacidad y 404. Sin "Sobre mí". Español en `/` (por defecto) e inglés en `/en/`, con selector de idioma y `hreflang`. Rápida, accesible, segura y mantenible por una persona. Solo opciones **gratuitas** de Cloudflare.

## 2. Plataforma
| Tema | Decisión |
|---|---|
| Framework | Astro estable, TypeScript `strictest`, salida estática; único endpoint de servidor `/api/contact` |
| Estilos | Tailwind CSS 4 con `@tailwindcss/vite`; componentes propios, sin librerías de interfaz. Navegadores: Chrome 111, Safari 16.4, Firefox 128 |
| Hosting | Cloudflare Workers con static assets; `@astrojs/cloudflare` y CLI `cf` (`cloudflare.config.ts`) |
| Adaptador | Sin sesiones (sin KV) y sin binding de Images |
| Correo | Cloudflare Email Service (binding `send_email` con destino fijo), tras la interfaz `Mailer` |
| Anti-spam | Turnstile, honeypot, tiempo mínimo, comprobación de `Origin`, rate limiting de Cloudflare |
| Analítica | Cloudflare Web Analytics (sin cookies). Ningún otro seguimiento |
| Despliegue | Integración de Cloudflare con el repositorio, no GitHub Actions |

## 3. Marca
Idea: el archipiélago nace de volcanes y vive del océano. Lema: "Software hecho en Canarias." Promesa: "Tu negocio, bien conectado." Voz cercana, clara y fiable; de tú, en primera persona, sin jerga; como mucho un guiño canario por pieza.

### Colores (`src/styles/tokens.css`, únicos permitidos)
| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--bg` | `#F6F1E8` | `#0A1E34` | Fondo |
| `--bg-2` | `#EADFCF` | `#12304F` | Paneles |
| `--ink` | `#14181F` | `#F6F1E8` | Texto |
| `--muted` | `#4A5565` | `#B6C2D1` | Texto secundario |
| `--brand` | `#0B2A4A` | `#5CD0CB` | Titulares y enlaces de marca |
| `--ocean` | `#0E5C8C` | `#6DB5E0` | Enlaces y botones secundarios |
| `--foam` | `#3CC4BE` | igual | Detalles sobre fondo oscuro |
| `--lava` | `#F26A2E` | igual | Botones de acción y detalles. Nunca texto sobre fondo claro |
| `--lava-text` | `#A8340A` | `#FF9A68` | Texto de acento |
| `--on-lava` | `#14181F` | igual | Texto sobre lava |

Tonos derivados (superficie elevada, abismo, azul claro, laguna, roca, resplandor) y degradados en [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

Fijos en ambos temas: azul atlántico `#0B2A4A` (portada) y arena `#F6F1E8` sobre él. Proporción orientativa: 40 % arena, 30 % azul, 15 % océano, 10 % espuma, 5 % lava. Modo claro/oscuro por `prefers-color-scheme`, sin botón. Texto con contraste WCAG 2.2 AA (4,5:1) en ambos.

### Tipografía (autoalojada con `@fontsource`)
Sora 300/600/700 (titulares, logotipo), Source Sans 3 400/600/700 (texto), JetBrains Mono 400/600 (etiquetas, lema). Portada de 40 a 64 px, H1 48/52, H2 32/38, H3 22/28, cuerpo 17/26, pequeño 14/20, etiqueta 13 en mayúsculas espaciadas. `text-wrap: balance` en titulares; líneas de unos 65 caracteres.

### Logotipo
Volcán en forma de A, ola en zigzag y brasa hexagonal (SVG propio, `viewBox 0 0 96 96`). Sobre fondo oscuro el volcán va en arena. Completo: símbolo + "Atlantic" (Sora 700) + " Code" (Sora 300) + lema en mono. Respeto: el ancho del hexágono. Mínimo: 24 px símbolo, 120 px logotipo. No estirar, girar ni recolorear.

### Dirección visual
«Amanecer sobre el volcán». La portada es la protagonista: degradado oceánico y escena SVG animada que se detiene en menos de 5 s; no ocupa el 100 % del alto. El titular entra palabra a palabra en menos de 1 s, con «a medida» en naranja claro, y el volcán se hunde un poco al bajar. El resto va sobre superficies tranquilas; las tarjetas suben 16 px al entrar en pantalla y se elevan al pasar el ratón. Todo con CSS. El zigzag de la ola se reserva para la orilla, la línea de los pasos y el dibujo de las apps. Sin degradados morados, texto con degradado, emojis decorativos ni tarjetas idénticas repetidas. Todo aparece ya terminado con `prefers-reduced-motion`.

## 4. Contenido
Los textos viven solo en `src/i18n`. El inglés es una traducción natural, no literal.

- **Cabecera:** logo, anclas (Servicios, Proyectos, Cómo trabajo, Tecnologías, Contacto), selector ES/EN. Por debajo de 58rem las anclas van tras un botón "Menú" (`details`, sin JavaScript). Desde 58rem queda fija y Contacto tiene aspecto de botón.
- **Portada:** etiqueta `SOFTWARE HECHO EN CANARIAS`; titular "Apps y webs a medida para pymes y autónomos"; subtítulo "Hablas directamente conmigo, acordamos precio y plazo antes de empezar y ves los avances cada semana."; botón "Hablemos de tu proyecto" → formulario y botón secundario "Ver servicios".
- **Auditoría gratuita:** es la captación de clientes, así que destaca: panel con el degradado brasa, la única superficie grande en naranja de la web. Titular "¿Tu web te ayuda a vender? Te la reviso gratis", las cinco áreas revisadas, plazas libres reales, ilustración de un informe y botón "Pedir mi auditoría gratis", que abre el formulario ya en modo auditoría.
- **Servicios:** tres tarjetas con ilustración (Apps móviles, Webs a medida y, a todo el ancho, Backends y APIs) y la lista "En todos los proyectos": trato directo, todo por escrito, ayuda tras la entrega.
- **Proyectos:** trabajos reales de clientes, con su permiso. Hoy, La Casita del Dulce: capturas de escritorio y móvil, qué es, qué hice (diseño, desarrollo y publicación, textos y carta, mantenimiento) y botón "Ver la web". Sin cifras ni opiniones que no se puedan demostrar.
- **Cómo trabajo:** cuatro pasos unidos por el zigzag: Entiendo lo que necesitas, Acordamos el plan, Revisamos avances, Entrega y mantenimiento.
- **Tecnologías:** Flutter, Dart, Kotlin, Spring Boot, Astro, Next.js, Cloudflare. Etiquetas pequeñas con su icono de un solo color.
- **Contacto:** "Cuéntame qué quieres mejorar"; selector "¿Qué necesitas?" (contar un proyecto o una auditoría gratuita), que cambia los campos y el botón; el correo en texto y "Islas Canarias".
- **Pie:** logo pequeño, lema, Aviso legal, Política de privacidad, año.
- **Datos** (`src/config/site.ts`): `info@atlanticcode.dev`, `https://atlanticcode.dev`; teléfono no se muestra.
- **Microtextos** claros y amables ("Gracias, te respondo en un día laborable").

## 5. Arquitectura
```
src/components/ui/        Button, Section, ServiceCard, ProjectCard, ChoiceGroup, Alert, FormField…
src/components/sections/  Header, Hero, AuditBanner, Services, Projects, Process, Stack, Contact, Footer;
                          HeroScene y ServiceArt (ilustraciones), ProjectArt (capturas)
src/layouts/              BaseLayout (head, SEO, skip link, landmarks), HomePage, LegalPage
src/i18n/                 es.ts, en.ts, index.ts, types.ts
src/pages/                index, en/index, aviso-legal, politica-privacidad,
                          en/legal-notice, en/privacy-policy, 404, api/{contact,audit-slots}.ts
src/server/contact/       schema, turnstile, mailer, handler (sin depender de Astro)
src/server/audits/        cola de auditorías y D1
src/seo/                  datos estructurados
src/config/site.ts        src/styles/{tokens,theme,global}.css
src/design-system/        página de muestra, fuera de producción
public/                   _headers, robots.txt, favicon.svg, og-image.png
tests/{unit,e2e}/         docs/
```
Componentes sin textos propios. JavaScript en cliente solo para el formulario (mejora progresiva) y Turnstile. Una función, un propósito; sin código muerto ni comentarios redundantes.

## 6. Formulario
`POST /api/contact`: método y `Content-Type` → tamaño del cuerpo → `Origin` → validar (zod) → honeypot y tiempo → Turnstile (`siteverify`) → correo → respuesta.

- Nombre 2–80, correo válido, mensaje 10–3000, aceptación obligatoria. Sin saltos de línea en campos que van a cabeceras.
- Contenido del usuario escapado en el correo. Errores genéricos. Sin datos personales en logs.
- El correo incluye nombre, correo (como `Reply-To`), mensaje, idioma, fecha y hora. Remitente `web@atlanticcode.dev`.
- Claves de prueba oficiales de Turnstile en desarrollo.
- Turnstile lo carga nuestro script cuando el formulario se acerca a la pantalla o recibe el foco.
- Sin nuestro JS no hay Turnstile: el envío normal redirige (303) a `#contacto-error`, que ofrece el correo. Sin JS en absoluto, el aviso `noscript` también lo indica.
- El tiempo mínimo solo se comprueba si el script rellenó la marca de tiempo.
- Etiquetas visibles, errores con `aria-live`, foco gestionado, estados de envío.

### Auditorías web gratuitas
Requisitos en [docs/specs/AC-1-auditorias.md](docs/specs/AC-1-auditorias.md). Usan el mismo endpoint, guardan la cola en D1 y añaden `GET /api/audit-slots`.

## 7. Seguridad
- `public/_headers`: CSP `default-src 'self'`; scripts de `self`, `challenges.cloudflare.com`, `static.cloudflareinsights.com`; `frame-src challenges.cloudflare.com`; `connect-src 'self' cloudflareinsights.com`; `img-src 'self' data:`; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'none'`. Sin `unsafe-inline` ni `unsafe-eval`.
- HSTS `max-age=63072000; includeSubDomains` (sin preload), `nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva, COOP `same-origin`. Caché inmutable para archivos con hash; `no-store` en `/api/*` (en código: `_headers` no afecta al Worker).
- Ningún secreto en el repositorio. `.dev.vars` ignorado, con `.dev.vars.example`.
- Lockfile, `npm ci`, versiones fijadas, `npm audit --audit-level=high`, Dependabot (npm y Actions), `permissions: contents: read`, acciones fijadas.
- **Nunca** activar Email Routing ni tocar los MX (el correo está en Google Workspace). Antes de dar de alta el envío debe existir un DMARC `p=none`.

## 8. Calidad
ESLint flat (`typescript-eslint`, `eslint-plugin-astro`, accesibilidad), Prettier, `.editorconfig`, sin `any`. Vitest: validación, Turnstile, mailer, i18n, paridad ES/EN, contrastes. Playwright: ES y EN, selector, formulario (errores y envío simulado), `axe`, en Chromium, WebKit (escritorio e iPhone) y Firefox. Conventional Commits con commitlint, husky y lint-staged. CI: `npm ci`, formato, lint, `astro check`, unitarios, build, Playwright, audit. Scripts: `dev`, `build`, `preview`, `check`, `lint`, `format`, `test`, `test:e2e`.

## 9. Rendimiento, accesibilidad y SEO
Lighthouse móvil ≥95 en las cuatro. WCAG 2.2 AA: saltar al contenido, jerarquía de títulos, landmarks, anillo de foco de 3 px, objetivos táctiles amplios, `lang`. Fuentes en subconjuntos con `swap` y precarga de las críticas. `title`, `description`, canonical, `hreflang` (es, en, x-default), Open Graph y Twitter Card con `og-image.png` 1200×630, sitemap, `robots.txt`, JSON-LD `ProfessionalService`.

## 10. Legal
Cuatro páginas con los datos del titular que ha facilitado (nombre, NIF, domicilio y correo); no inventar datos. `noindex` (sin valor de búsqueda). Aviso legal: titular, contacto, condiciones, propiedad intelectual, legislación española. Privacidad: responsable, finalidad, base jurídica (consentimiento), conservación (consultas sin encargo: un año desde el último mensaje), encargados (Cloudflare, proveedor de correo), derechos, AEPD, analítica sin cookies. Sin banner mientras no haya cookies no técnicas. Debe revisarlas una persona cualificada.

## 11. Imágenes
Ilustraciones de la interfaz (portada y servicios): SVG propio con los tokens y texto alternativo ES/EN. Mapas de bits: solo con la skill `agy-images`, WebP en `src/assets/images/`, originales en `image-sources/` (ignorada). Hoy solo `og-background`. Ilustración geométrica plana, sin texto ni personas; `alt` ES/EN; ≤150 KB; registradas en `docs/IMAGES.md`. Logo e iconos son SVG propios.

## 12. Aceptación
- [ ] `build`, `lint`, `check` y tests en verde en local y CI.
- [ ] Bien en móvil, tablet y escritorio; claro y oscuro; ES y EN.
- [ ] Textos solo en `src/i18n`, mismas claves.
- [ ] El formulario valida, filtra spam y entrega el correo sin tocar el MX.
- [ ] Cabeceras activas; la CSP no bloquea nada legítimo.
- [ ] Lighthouse ≥95 y sin errores de `axe`.
- [ ] Sin secretos en el repositorio.
- [ ] Imágenes conforme al apartado 11.
- [ ] `README.md`, `docs/CLOUDFLARE_SETUP.md` y `docs/LEGAL_PENDIENTE.md` completos.
