# Pasos manuales en Cloudflare

Guía de la configuración inicial, en orden, y de las tareas periódicas (apartado 10). La web ya está publicada, pero los ajustes del panel no se pueden comprobar desde el repositorio: revísalos ahí. Los nombres de menú pueden cambiar.

> **Regla de oro:** no actives Email Routing en `atlanticcode.dev` y no toques sus registros MX (`smtp.google.com`). Si alguna pantalla lo pide, **para**.

## 1. DMARC, antes que nada

Hoy el dominio tiene MX de Google, SPF y DKIM, pero **no DMARC**. Si das de alta el envío sin él, Cloudflare crea uno con `p=reject` que afecta a todo tu correo.

DNS → Records → Add record:

- Tipo `TXT`, nombre `_dmarc`
- Contenido `v=DMARC1; p=none; rua=mailto:info@atlanticcode.dev`

Cuando lleves unas semanas con informes correctos, puedes subir a `p=quarantine`.

## 2. Buzón de destino

1. En Google Workspace, comprueba que `info@atlanticcode.dev` existe (buzón o alias).
2. Panel de Cloudflare → Compute → Email Service → Email Routing → **Destination Addresses** (es a nivel de cuenta). Añade `info@atlanticcode.dev` y pulsa el enlace del correo que recibas.

## 3. Alta del dominio de envío

Compute → Email Service → **Email Sending** → Onboard domain → `atlanticcode.dev`.

Antes de confirmar, comprueba que los registros propuestos son solo estos:

| Tipo           | Nombre                 |
| -------------- | ---------------------- |
| MX y TXT (SPF) | `cf-bounce`            |
| TXT (DKIM)     | `cf-bounce._domainkey` |

El SPF de la raíz (`v=spf1 include:_spf.google.com ~all`) **no cambia** y no hay que fusionar nada: el de Cloudflare vive en `cf-bounce`. Comprueba que sigue habiendo un solo SPF por nombre.

## 4. Turnstile

Turnstile → Add widget → dominio `atlanticcode.dev`, modo Managed. Guarda la **Site Key** (pública) y la **Secret Key**.

## 5. Web Analytics

Web Analytics → Add a site → `atlanticcode.dev` → instalación **manual**. Copia el token en `webAnalyticsToken` de `src/config/site.ts` y haz commit. No actives la inyección automática.

## 6. Repositorio y despliegue

1. Crea el repositorio en GitHub y sube `main`.
2. Workers & Pages → Create → Import a repository. Nombre del Worker: `atlantic-code-web`.
3. Ajustes de build. Cloudflare detecta el proyecto y propone estos comandos; déjalos:
   - Build command: `npx cf build`
   - Deploy command: `npx cf deploy --prebuilt`
   - Preview command: `npx cf previews deploy`
   - Variables de build: `PUBLIC_TURNSTILE_SITE_KEY` = tu Site Key, `NODE_VERSION` = `24`
4. Worker → Settings → Variables and Secrets → añade `TURNSTILE_SECRET_KEY` con tipo **Secret**.
   - **Nunca como variable de texto (`Text`)**: Cloudflare la imprime en claro en los logs de build. Si pasa, rota la clave en Turnstile («Rotate Secret Key»), borra la variable y créala de nuevo como Secret.
   - El primer despliegue falla mientras no exista: añádelo y reintenta el build.
5. **Primer despliegue con `--force`.** El Worker se crea desde el panel con valores distintos a `cloudflare.config.ts`, y `cf deploy` aborta para no pisarlos. Cambia el Deploy command a `npx cf deploy --prebuilt --force`, relanza el build y, cuando salga en verde, **vuelve a `npx cf deploy --prebuilt`**.
6. El dominio `atlanticcode.dev` ya está declarado en `cloudflare.config.ts` (`domains`): el despliegue lo adjunta y crea el registro de la web en la raíz. No toca MX, SPF, DKIM ni DMARC. No lo añadas también a mano.

Si olvidas `PUBLIC_TURNSTILE_SITE_KEY`, la compilación en Workers Builds falla a propósito.

En las previsualizaciones por rama el formulario rechaza el envío (origen distinto): es intencionado.

## 7. Seguridad de la zona

| Ajuste           | Dónde                       | Valor                                                        |
| ---------------- | --------------------------- | ------------------------------------------------------------ |
| Cifrado          | SSL/TLS → Overview          | Full (strict)                                                |
| Always Use HTTPS | SSL/TLS → Edge Certificates | On                                                           |
| TLS mínimo       | SSL/TLS → Edge Certificates | 1.2                                                          |
| HSTS             | SSL/TLS → Edge Certificates | max-age 24 meses, includeSubDomains, sin preload             |
| DNSSEC           | DNS → Settings              | Activar y añadir el DS en el registrador si no es Cloudflare |
| Bot Fight Mode   | Security → Settings         | Off (ver abajo)                                              |
| Reglas WAF       | Security → Security rules   | Conjunto gratuito gestionado activado                        |

Bot Fight Mode va desactivado, junto con «JavaScript Detections» (`enable_js`): inyecta en cada página un script en línea que la CSP bloquea y que, si se ejecutara, crearía la cookie `cf_clearance`. En el plan gratuito no se pueden separar. Si aumenta el spam, se reactiva con `npx cf bot-management update -z atlanticcode.dev --fight-mode true --enable-js true`.

HSTS con `includeSubDomains` obliga a HTTPS en **todos** los subdominios: comprueba que no tienes ninguno solo HTTP.

## 8. Rate limiting (1 regla gratuita)

Security → Security rules → Create rule → Rate limiting:

- Si: URI Path **equals** `/api/contact`
- Por IP, 3 peticiones cada 10 segundos
- Acción: Block, 10 segundos

El plan gratuito solo frena ráfagas; la defensa principal es Turnstile.

Para comprobar que la regla funciona, lanza 5 peticiones seguidas desde tu terminal. No envían ningún correo: sin un token de Turnstile válido, el endpoint las rechaza con 400 o 403, pero Cloudflare las cuenta igualmente.

```sh
for i in 1 2 3 4 5; do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST https://atlanticcode.dev/api/contact \
    -H "Origin: https://atlanticcode.dev" \
    -H "Content-Type: application/x-www-form-urlencoded" \
    --data "name=Prueba"
done
```

Las primeras 3 respuestas deben ser `400` o `403` (las rechaza el endpoint) y las siguientes `429` (las bloquea Cloudflare). Espera 10 segundos antes de repetir la prueba; pasado ese tiempo, el formulario vuelve a responder con normalidad. Si ninguna sale `429`, revisa que la regla esté activa y que la condición sea `URI Path` igual a `/api/contact`.

## 9. Comprobación final

1. Envía el formulario en ES y EN desde `https://atlanticcode.dev`.
2. Comprueba que llega a `info@` (mira también spam), con el `Reply-To` del remitente.
3. Envía un correo normal a tu buzón de Google Workspace: debe seguir llegando.
4. En la consola del navegador no debe haber errores de Content-Security-Policy.

## 10. Auditorías gratuitas (antes de fusionar en `main`)

La compilación en Cloudflare falla a propósito mientras falte el ID de la base.

1. Crea la base **con jurisdicción UE** (no se puede cambiar después): `npx cf d1 create --name atlantic-code-audits --jurisdiction eu`
2. Copia el ID en `SITE.audits.databaseId` (`src/config/site.ts`) y en `cloudflare.config.ts`, y haz commit. Un test comprueba que coinciden.
3. Crea la tabla: `npx cf d1 migrations apply <ID>`
4. Tras desplegar, comprueba que `https://atlanticcode.dev/api/audit-slots` devuelve `{"free":5,"total":5}` y haz una solicitud de prueba. Bórrala: `DELETE FROM audit_requests WHERE host = '...'`

Para pausar la campaña, pon `SITE.audits.enabled` en `false`.

**Fecha de entrega.** Si la base se creó antes de `0002_delivered_at.sql`, repite el paso 3: solo aplica las migraciones que falten. Al enviar cada informe, anótalo en la consola de D1:

`UPDATE audit_requests SET delivered_at = date('now') WHERE host = '...'`

Limpieza mensual (la política promete borrar un año después de entregar el informe). Las solicitudes sin entrega anotada cuentan desde su mes asignado. Ejecútala en la consola de D1:

```sql
DELETE FROM audit_requests
WHERE marketing = 0 AND CASE
  WHEN delivered_at IS NULL THEN month < strftime('%Y-%m', 'now', '-12 months')
  ELSE delivered_at <= date('now', '-1 year')
END;

UPDATE audit_requests SET company = ''
WHERE marketing = 1 AND CASE
  WHEN delivered_at IS NULL THEN month < strftime('%Y-%m', 'now', '-12 months')
  ELSE delivered_at <= date('now', '-1 year')
END;
```

La base no es la única copia: borra también, con el mismo plazo, los avisos de solicitud que llegaron a `info@` y los informes guardados.

Si alguien llena la cola con webs ajenas o inventadas, o usa subdominios para repetir, borra esas filas: `DELETE FROM audit_requests WHERE lower(email) = lower('...')`. Antes de enviar novedades por primera vez, confirma que el correo es de quien lo pidió.

Para retirar un consentimiento: `UPDATE audit_requests SET marketing = 0 WHERE lower(email) = lower('...')`

## Plan B

Si el paso 2 o 3 exigiera tocar el MX o un plan de pago, no sigas: se puede cambiar a Resend (plan gratuito) sustituyendo solo el `Mailer` de `src/server/contact/mailer.ts`.
