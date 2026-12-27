# AC-1: captación con auditorías web gratuitas

## Context

Sección para darte a conocer y crear una lista de contactos: 5 auditorías web gratuitas al mes, hechas por ti con ayuda de IA. Requisitos recogidos en 13 preguntas.

## Requisitos

**Oferta**

- R1. 5 auditorías por mes natural (hora de Canarias), por orden de llegada; las siguientes pasan en cola a los meses posteriores.
- R2. Abierta a cualquier zona, en ES y EN; una vez por web y una solicitud pendiente por correo.
- R3. Contenido: velocidad y móvil; SEO y presencia local; accesibilidad y seguridad.
- R4. Informe PDF en el idioma del solicitante, en 72 horas como máximo desde que empieza su turno.

**Web**

- R5. Banda en la portada que lleva al formulario actual con la opción de auditoría marcada.
- R6. Con la opción marcada se piden solo el nombre de la empresa, su correo y la dirección de la web; no hay nombre de persona ni mensaje.
- R7. Casillas: privacidad (obligatoria), «soy titular de la web o tengo autorización» (obligatoria) y «quiero recibir novedades» (opcional, sin premarcar).
- R8. Se muestran las plazas libres del mes y, al enviar, el mes asignado. Confirmación solo en pantalla.

**Datos**

- R9. Cola y consentimiento en Cloudflare D1; cada solicitud llega además a `info@`.

**Fuera de alcance:** IA automática, correos automáticos al solicitante, panel de administración, envío de boletines, análisis de textos y conversión.

## Especificación

- **Formulario:** se amplía `POST /api/contact` (mismo Turnstile, honeypot y `Origin`). `schema.ts` valida según el tipo; URL solo `http(s)`, guardando el dominio normalizado. El servidor no visita esa URL.
- **Cola:** lógica pura en `src/server/audits/`, con el repositorio inyectado. Tabla `audit_requests` (mes, plaza 1–5, dominio único, empresa, correo, idioma, fecha, consentimiento comercial, fecha de entrega anotada a mano). Unicidad de mes y plaza para que dos envíos simultáneos no ocupen la misma.
- **Solicitud repetida:** un único mensaje para web y correo, para no revelar cuál de los dos ya consta.
- **Fallo del correo:** se libera la plaza y se muestra el error actual.
- **Plazas libres:** `GET /api/audit-slots` devuelve solo un número; lo pide `contact-form.ts` una vez, al acercarse a la banda o al formulario, y lo muestra en los dos. Si falla, la banda dice cuántas auditorías hay al mes y el formulario no muestra contador.
- **Configuración:** `src/config/site.ts` con campaña activa y cupo mensual.
- **Archivos:** nueva sección `AuditBanner.astro`; `Contact.astro`, `contact-form.ts`, `src/server/contact/{schema,handler,mailer}.ts`, `src/i18n/*`, `cloudflare.config.ts` (binding D1), migración SQL, tests.
- **Legal:** política de privacidad (finalidad, D1, consentimiento comercial revocable por correo), condiciones de la campaña en el aviso legal y `SPECS.md`.
- **Manual (tú):** crear la base D1 y aplicar la migración, anotado en `docs/CLOUDFLARE_SETUP.md`. No toco tu cuenta.
- **Entrega:** plantilla de informe y lista de comprobación en `docs/`; solo pruebas no intrusivas sobre páginas públicas.

## Supuestos que he puesto yo (corrige lo que no sea así)

- Las 72 horas son de días laborables.
- Cola máxima de 6 meses; después se avisa de que está completa.
- Datos borrados un año después de entregar el informe; el consentimiento comercial, hasta que se retire.
- Puedes rechazar solicitudes que no sean de un negocio o con contenido ilícito.

## Antes de programar

Verificar en la documentación: D1 en `cf/config`, D1 en local y restricción de la base a la UE.

## Verificación

- Vitest: cupo, cola, cambio de mes, dominio duplicado, concurrencia, fallo de correo.
- Playwright: banda, campos condicionales, envío y contador en ES y EN; `axe` y 320 px.
- `npm run check`, `lint`, Prettier; revisores de calidad y seguridad.

## Aceptación

La sexta solicitud del mes cae en el mes siguiente; una web repetida se rechaza; el formulario de contacto normal sigue igual.
