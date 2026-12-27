# Plan de mejora (2026-12-23)

Revisión de código, UX, UI, diseño, accesibilidad, SEO, seguridad y legal. **Hecho en código:** fase 1 (puntos 1 y 3), fase 2 (puntos 5 a 8 y los P3 de interfaz), fase 3 (punto 12 y conservación), fase 4 (punto 9 y el título del punto 11) y fase 5 (resto de P3; varios los resolvió el rediseño). **Pendiente de contenido propio:** una página por servicio (punto 11). La migración `0002` se aplicó en D1 el 2026-12-27; queda anotar cada entrega (`CLOUDFLARE_SETUP.md`, apartado 10). **Pendiente en el panel:** desactivar la inyección automática de Web Analytics antes de publicar en `main`, o las visitas se contarán dos veces.

**Veredicto:** la base es buena y no hay ningún fallo que impida usar la web. Lo urgente está en la configuración de Cloudflare y en los textos legales, no en el código. Nota técnica (escala de `impeccable`): **18/20**.

## Medidas en producción

Lighthouse 13.9.1 repetido el 2026-12-27, tres pasadas por portada (ES y EN), con el rediseño publicado y Bot Fight Mode desactivado. El resto de filas son del 2026-12-23.

| Prueba                        | Resultado                                                                         |
| ----------------------------- | --------------------------------------------------------------------------------- |
| Lighthouse móvil, rendimiento | 100 en las 6 pasadas, TBT de 0 ms (el 23: 100 en 7 de 8 y una con 84)             |
| Lighthouse, resto             | Accesibilidad, buenas prácticas y SEO, 100 (el 23: buenas prácticas 92, por P1-2) |
| LCP / CLS                     | 1,2 s / 0 (el 23: 1,0 s en 7 de 8 pasadas / 0)                                    |
| axe                           | 0 fallos en portada ES/EN, legales, 404, menú abierto y formulario con errores    |
| Cookies                       | Ninguna, tampoco con el Turnstile real                                            |
| `npm audit`                   | 0 vulnerabilidades                                                                |

## Qué está bien (no tocar)

- **Diseño:** marca propia y reconocible, tokens únicos, claro y oscuro con contraste probado por tests.
- **Código:** capas claras, lógica del formulario sin depender de Astro, tipos estrictos y tests.
- **Seguridad:** CSP sin `unsafe-inline`, también en la 404; Turnstile falla cerrado; SQL parametrizado; correo escapado.
- **SEO técnico:** canonical, `hreflang`, sitemap, Open Graph y JSON-LD.
- **Formulario:** foco en el primer error, tiempos límite y mensajes que dicen qué hacer.

## Qué está mal

### P1: resolver primero

| #   | Problema                                                                       | Evidencia                                                                                                                                                            | Cómo se arregla                                                                                                                                        | Quién               |
| --- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| 1   | **Analítica activa sin declararla.** La política de privacidad no la menciona. | El HTML publicado lleva el script de Web Analytics, pero `webAnalyticsToken` está vacío en `src/config/site.ts`: lo inyecta Cloudflare.                              | Desactivar la inyección automática en el panel y poner el token en `site.ts`; el párrafo legal aparece solo. Si no la quieres, basta con desactivarla. | Tú (panel) + código |
| 2   | **Script en línea de Cloudflare bloqueado por la CSP** en cada visita.         | Error de consola con `__CF$cv$params`; baja buenas prácticas a 92. Probablemente es la detección de bots de Bot Fight Mode.                                          | Hecho el 2026-12-27: Bot Fight Mode y su detección, desactivados (no se pueden separar). Sin errores de consola ni cookies.                            | Tú (panel)          |
| 3   | **El titular legal puede estar incompleto.**                                   | `src/i18n/legal/es.ts`: «Titular: Atlantic Code, con NIF 42210834S». Ese formato de NIF es de persona física y el art. 10 LSSI pide el nombre o denominación social. | Añadir nombre y apellidos en ES y EN, tras confirmarlo en la revisión profesional pendiente.                                                           | Tú (dato) + código  |
| 4   | **La cola de auditorías se puede llenar o bloquear.**                          | `src/server/audits/queue.ts`: 30 solicitudes con correos inventados ocupan 6 meses, y cualquiera puede pedir la web de otro. Exige resolver Turnstile cada vez.      | Que la solicitud quede «pendiente» y solo ocupe plaza cuando la apruebes. Alternativa: confirmar por correo (hoy fuera de alcance en AC-1).            | Decisión + código   |

### P2: siguiente tanda

| #   | Área          | Problema                                                                                                                                                                    | Cómo se arregla                                                                                                              |
| --- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 5   | Accesibilidad | En escritorio el tabulador va ES > EN > Servicios…, al revés de lo que se ve (WCAG 2.4.3). `Header.astro`                                                                   | Poner la navegación antes del idioma en el HTML y quitar `order` en escritorio.                                              |
| 6   | UX            | «Menú» no parece un botón ni indica si está abierto; queda desplegado tras elegir un enlace. `Header.astro`                                                                 | Añadir icono que cambie al abrir y borde sutil, solo con CSS. Cerrarlo al elegir requiere JS: hoy no está permitido.         |
| 7   | UX            | Los errores del formulario siguen visibles mientras corriges, hasta volver a enviar. `contact-form.ts`                                                                      | Revalidar al escribir solo los campos marcados como erróneos y limpiar el estado anterior.                                   |
| 8   | UX            | El campo trampa se llama `website`: si el autocompletado lo rellena, el mensaje se descarta y la persona ve «enviado». Riesgo no reproducido. `Contact.astro`, `handler.ts` | Darle un nombre neutro y actualizar los tests.                                                                               |
| 9   | Textos        | El subtítulo empieza por «También sistemas a medida», que es secundario; en inglés dice otra cosa («back-end systems»).                                                     | ES: «Acordamos precio y plazo antes de empezar, y ves los avances cada semana. Hablas directamente conmigo.» EN equivalente. |
| 10  | Confianza     | Nada demuestra experiencia: ni quién eres, ni trabajos, ni opiniones.                                                                                                       | Primer proyecto publicado en la sección Proyectos (2026-12-27). Faltan opiniones reales. No inventar nada.                   |
| 11  | SEO           | Solo hay una página indexable por idioma, con títulos que empiezan por la marca.                                                                                            | Título: «Apps y webs a medida en Canarias · Atlantic Code». Después, una página por servicio si hay contenido propio.        |
| 12  | Privacidad    | «Duplicada» y «pendiente» revelan si una web o un correo ya pidió auditoría. `queue.ts`, `es.ts`                                                                            | Un único mensaje para los dos casos.                                                                                         |
| 13  | Proceso       | `main` publica en producción y nada en el repositorio obliga a esperar a la CI.                                                                                             | Hecho el 2026-12-27: `main` exige el trabajo `verify`. Se publica con un PR desde `develop`.                                 |

### P3: pulido

- **Espaciado:** el resumen de privacidad y el contador de plazas quedan pegados al campo siguiente.
- **Imágenes:** añadir `widths` y `sizes` en `Hero.astro` y `Services.astro`. El ahorro medido es de solo 4–17 KB.
- **Listas:** `role="list"` en `Process.astro` por VoiceOver con Safari (sin comprobar).
- **Enlace «Saltar al contenido»:** su anillo de foco se confunde con la cabecera en modo claro; usar `--foam`.
- **Código:** quitar el soporte de marcadores `[[…]]` de `LegalPage.astro` y el `padding` repetido de `Hero.astro`.
- **Inglés legal:** `src/i18n/legal/en.ts:77`, «send them» → «send it».
- **Registros:** añadir `error.name` en `handler.ts` para no ver solo «unknown».
- **Conservación:** el borrado mensual cuenta desde el mes asignado, no desde la entrega que promete la política. Guardar la fecha de entrega.
- **Dependencias:** Astro 7.5.3, `cf` 1.4.0 y otras menores, hechas. En espera: TypeScript 7 (ADR 0001) y Fontsource 6, recién publicada.
- **Tests:** solo Chromium; añadir WebKit y Firefox, sobre todo por el menú.
- **Documentos:** `SPECS.md` no coincide con los textos ni con los iconos de tecnologías; `CLOUDFLARE_SETUP.md` dice «Nada de esto se ha hecho todavía».

## Cómo aplicarlo

Cada fase es una rama desde `develop`, con commits pequeños y las comprobaciones en verde antes de mergear.

| Fase | Rama                           | Puntos                          | Cómo se comprueba                                                      |
| ---- | ------------------------------ | ------------------------------- | ---------------------------------------------------------------------- |
| 0    | (panel de Cloudflare y GitHub) | 1, 2, 13                        | Consola sin errores; un solo script de analítica; buenas prácticas ≥95 |
| 1    | `fix/legal-analitica`          | 1, 3                            | La política menciona la analítica en ES y EN                           |
| 2    | `fix/accesibilidad-formulario` | 5, 6, 7, 8 y los P3 de interfaz | Test del orden de tabulación, axe y teclado; `quality-reviewer`        |
| 3    | `fix/auditorias`               | 12, conservación                | Tests de cola y migración D1; `security-reviewer`                      |
| 4    | `feat/textos-seo`              | 9, 11                           | Tests de i18n; skill `copywriting`                                     |
| 5    | `chore/mantenimiento`          | Resto de P3                     | CI completa y tests en WebKit y Firefox                                |
| 6    | `feat/confianza`               | 10                              | Proyecto hecho en `feat/proyectos`; opiniones, cuando las haya         |

La migración de la fase 3 está aplicada en D1 desde el 2026-12-27: ya se pueden anotar entregas y usar la limpieza nueva.

## Decisiones tomadas (2026-12-23)

1. **Analítica:** se mantiene, declarada en la política.
2. **Titular:** nombre completo solo en el aviso legal y la política de privacidad.
3. **Auditorías (punto 4):** se queda como está; las solicitudes se revisan a mano. Las falsas se borran como indica `CLOUDFLARE_SETUP.md`, apartado 10.
4. **Confianza (punto 10):** no había proyectos ni opiniones publicables. Desde el 2026-12-27 se muestra La Casita del Dulce, con permiso del cliente; las opiniones siguen pendientes.

## Herramientas del proyecto

| Herramienta                                                                              | Estado                                                                                                                         | Mejora                                                                                                        |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `quality-reviewer`, `security-reviewer`, `docs-researcher`                               | Usados. Informes útiles y concretos.                                                                                           | Solo leen código: no ven producción. Los P1-1 y P1-2 salieron de medir la web. Añadir esa medición al cierre. |
| `copywriting`                                                                            | Usada para los puntos 9 a 11.                                                                                                  | Crear `.claude/product-marketing.md` para no repetir contexto.                                                |
| `web-legal-audit`                                                                        | Usada en parte: titular, cookies, red y formulario. Sin informe docx.                                                          | Repetir completa tras la fase 1.                                                                              |
| `unslop`, `unslop-anything`                                                              | Usadas en la revisión anterior. Los revisores no vieron código malicioso; la causa de la alerta de Socket sigue sin conocerse. | Dejar solo una: se solapan. No ejecutar `npx unslop-anything hook`.                                           |
| `astro`, `agy-images`                                                                    | No hicieron falta: la documentación la consultó `docs-researcher` y no hay imágenes nuevas.                                    | Mantener.                                                                                                     |
| Globales: `impeccable`, `web-design-guidelines`, `web-perf`, `typescript-best-practices` | Usadas como listas de control. El detector de `impeccable` no se ejecutó porque descarga un binario.                           | Ninguna.                                                                                                      |
| MCP                                                                                      | El proyecto no define ninguno. El de Cloudflare no se usó: lo prohíbe `CLAUDE.md`.                                             | Mantener así.                                                                                                 |
| Comandos                                                                                 | No hay propios.                                                                                                                | Crear `/revisar`: comprobaciones, axe y Lighthouse contra la web publicada.                                   |

## Sin comprobar

Lector de pantalla real, Safari en un iPhone real (los tests usan su motor, WebKit), envío real del formulario, regla de límite de peticiones y ajustes del panel de Cloudflare. La jurisdicción UE de la base D1 se comprobó el 2026-12-27.
