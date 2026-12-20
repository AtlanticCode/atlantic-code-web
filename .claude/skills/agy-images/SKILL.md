---
name: agy-images
description: Genera las imágenes de la web de Atlantic Code con el CLI de Antigravity (agy -p) y las deja optimizadas en WebP. Úsala cada vez que haga falta crear o regenerar una imagen del sitio (portada, ilustraciones de servicios, fondo para Open Graph).
---

# agy-images

Genera **una imagen por llamada** con `agy -p`, la recorta a la proporción pedida y la guarda como `.webp` en el proyecto. El estilo de marca se antepone automáticamente desde `references/brand-style.md`.

## Antes de empezar

1. `agy --version` debe funcionar. Si no existe, **no lo instales tú**: dile a Mario que lo instale y ejecute `agy` una vez para iniciar sesión.
2. `sharp` debe estar disponible (`npm ls sharp`). Astro ya lo incluye.
3. Cada imagen consume cuota de su suscripción. Pide el plan de imágenes (lista abajo) y genera **solo las necesarias**; no repitas por gusto.

## Cómo se usa

```bash
node .claude/skills/agy-images/scripts/agy-image.mjs \
  -o src/assets/images/hero.webp -r 16:9 -w 1024 \
  "Volcano silhouette rising from a calm ocean horizon at dusk, large empty sky on the left"
```

| Opción | Significado |
|---|---|
| `-o` | Ruta de salida. Siempre acaba en `.webp`. |
| `-r` | Proporción de recorte centrado, por ejemplo `16:9`, `1:1`, `4:3`, `1.91:1`. |
| `-w` | Ancho máximo en píxeles (por defecto 1024). **Nunca amplía.** |
| `-q` | Calidad WebP (por defecto 82). |
| `-t` | Tiempo máximo en segundos (por defecto 300). |
| `--keep-source <carpeta>` | Guarda también el archivo original (PNG o JPEG) de agy. |
| `--no-style` | No antepone el estilo de marca. |
| `--dry-run` | Muestra el prompt final sin llamar a agy ni gastar cuota. |

El script imprime un JSON con la ruta, el tamaño real y el peso. Léelo y comprueba que `bytes` no supera ~150 KB para ilustraciones y ~250 KB para la portada; si pasa, repite con `-q 72`.

## Cómo redactar la descripción

- **En inglés**, 1 a 3 frases, concreta: sujeto, composición y dónde queda el espacio libre.
- No repitas la paleta ni las reglas de estilo: ya van en `brand-style.md`.
- Nada de texto dentro de la imagen. Los textos se ponen en HTML.
- Sin personas, sin logos ni marcas, sin lugares reales identificables.
- Una imagen = una llamada. Revisa el resultado abriendo el archivo antes de seguir.

## Imágenes previstas para la landing

| Archivo | Proporción | Ancho | Qué muestra |
|---|---|---|---|
| `hero.webp` | 16:9 | 1024 | Volcán y horizonte oceánico, mucho cielo libre para el titular. |
| `service-apps.webp` | 4:3 | 800 | Formas de móvil y flujos de datos (apps móviles). |
| `service-web.webp` | 4:3 | 800 | Composición abstracta de ventanas y bloques (webs). |
| `service-backend.webp` | 4:3 | 800 | Nodos hexagonales conectados (backends y APIs). |
| `og-background.webp` | 1.91:1 | 1024 | Fondo limpio para la imagen social; el texto se añade aparte. |

Si el plan cambia, actualiza esta tabla y `docs/IMAGES.md`.

## Límites que debes respetar

- En modo headless agy suele entregar **unos 1024 px** de lado. El script no amplía, así que una portada a 1920 px saldría borrosa. Para pantallas grandes usa la imagen como fondo con degradado o como ilustración acotada, y el logotipo y los iconos siguen siendo **SVG propios**, nunca imágenes generadas.
- **Nunca** pases `--dangerously-skip-permissions` ni leas tokens o la base de datos local de Antigravity. El script ya llama a agy sin esos permisos y desde una carpeta temporal.
- No uses `--sandbox`: desactiva la herramienta de imagen.
- Si agy no devuelve nada por stdout (fallo conocido fuera de un terminal interactivo), el script busca la imagen más reciente en las carpetas de agy. Si tampoco aparece, **para y avisa a Mario** con el mensaje de error; no inventes la imagen ni uses otra herramienta sin preguntar.
- No copies imágenes de otras webs ni generes parecidos a obras o marcas conocidas.

## Después de generar

1. Abre cada `.webp` y comprueba: sin texto, paleta correcta, espacio libre donde toca, sin artefactos.
2. Escribe un `alt` **descriptivo y breve** en los diccionarios `src/i18n/es.ts` y `en.ts`. Si la imagen es solo decorativa, usa `alt=""`.
3. Usa `<Image>` de `astro:assets` con `width` y `height` explícitos, `loading="lazy"` salvo la portada (`loading="eager"` y `fetchpriority="high"`).
4. Anota en `docs/IMAGES.md` el prompt usado, la fecha y la ruta, para poder regenerarla.
5. Comprueba que la portada no empeora el LCP en Lighthouse.
