# Imágenes

Imágenes de mapa de bits de la web y sus prompts. Las ilustraciones de la portada y de los servicios son SVG propios: `HeroScene.astro` y `ServiceArt.astro`, en `src/components/sections`. Destino: `src/assets/images/*.webp`; originales en `image-sources/` (fuera de Git).

## Estado

| Archivo              | Uso                                    | Proporción | Ancho   | Peso máx. | Estado   |
| -------------------- | -------------------------------------- | ---------- | ------- | --------- | -------- |
| `og-background.webp` | Fondo de la imagen para redes sociales | 1.91:1     | 1024 px | ~150 KB   | Generada |

Se generó con el CLI de Codex (`codex exec`, sesión de ChatGPT) el 2026-12-20, con el prompt de este documento. El WebP se recortó y convirtió con `sharp`.

`public/og-image.png` se compone con `node scripts/build-og-image.mjs` (usa `og-background.webp`); vuelve a ejecutarlo si cambias ese fondo o el titular.

## Capturas de proyectos

Son capturas reales de la web del cliente, publicadas con su permiso; no se generan con IA.

| Archivo                         | Uso                                      | Tamaño     |
| ------------------------------- | ---------------------------------------- | ---------- |
| `casita-del-dulce-desktop.webp` | Sección Proyectos, ventana de escritorio | 1280 × 800 |
| `casita-del-dulce-mobile.webp`  | Sección Proyectos, móvil                 | 480 × 960  |

Muestran la portada del 2026-12-27, con la campaña de Reyes. Para repetirlas cuando cambie:

```sh
node scripts/capture-project.mjs https://www.lacasitadeldulce.app casita-del-dulce
```

Si cambia lo que se ve, revisa también `desktopAlt` y `mobileAlt` en `src/i18n`.

## Cómo generarlas

**Con el script** (añade el estilo de marca, recorta y convierte a WebP): usa el comando de cada imagen.

**A mano en Antigravity:** copia el bloque «Prompt completo», guarda el resultado en `image-sources/` con el nombre de la imagen y luego recórtalo y conviértelo a WebP.

El recorte es centrado: deja lo importante lejos de los bordes.

## `og-background.webp`

Fondo de la imagen para redes sociales.

**Alt:** vacío (`alt=""`), es solo un fondo.

**Comando**

```sh
node .claude/skills/agy-images/scripts/agy-image.mjs -o src/assets/images/og-background.webp -r 1.91:1 -w 1024 \
  --keep-source image-sources "A quiet background of deep Atlantic blue #0B2A4A with a low horizon of straight-line waves along the bottom and a small geometric volcano in the lower right corner. The left two thirds and the whole upper half are completely empty."
```

**Prompt completo**

```text
Create exactly one image with aspect ratio 1.91:1.

Visual style (mandatory):
Flat geometric vector-style illustration with straight lines and sharp angles; hexagons and triangles allowed, no rounded blobs, no gradients heavier than a subtle two-tone.
Theme: Atlantic ocean and volcano (Canary Islands), calm, professional, modern.
Palette only: deep Atlantic blue #0B2A4A, ocean blue #0E5C8C, sea-foam teal #3CC4BE, lava orange #F26A2E (small accent, never dominant), sand #F6F1E8, basalt #14181F.
Composition: generous empty space on one side so text can be placed over it; centred or off-centre single focal element.
Strictly no text, no letters, no numbers, no logos, no watermarks, no people or faces, no photographs of real places, no brand marks.

Image description:
A quiet background of deep Atlantic blue #0B2A4A with a low horizon of straight-line waves along the bottom and a small geometric volcano in the lower right corner. The left two thirds and the whole upper half are completely empty.
```
