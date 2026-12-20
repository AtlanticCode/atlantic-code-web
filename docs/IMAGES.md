# Imágenes

Prompts de todas las ilustraciones de la web. Destino: `src/assets/images/*.webp`; originales en `image-sources/` (fuera de Git).

## Estado

| Archivo                | Uso                                    | Proporción | Ancho   | Peso máx. | Estado   |
| ---------------------- | -------------------------------------- | ---------- | ------- | --------- | -------- |
| `hero.webp`            | Portada, junto al titular              | 16:9       | 1024 px | ~250 KB   | Generada |
| `service-apps.webp`    | Servicio «Apps móviles»                | 4:3        | 800 px  | ~150 KB   | Generada |
| `service-web.webp`     | Servicio «Webs a medida»               | 4:3        | 800 px  | ~150 KB   | Generada |
| `service-backend.webp` | Servicio «Backends y APIs»             | 4:3        | 800 px  | ~150 KB   | Generada |
| `og-background.webp`   | Fondo de la imagen para redes sociales | 1.91:1     | 1024 px | ~150 KB   | Generada |

Las cinco ilustraciones se generaron con el CLI de Codex (`codex exec`, sesión de ChatGPT) el 2026-12-20, con los prompts de este documento, y sustituyen a una primera versión generada fuera del proyecto (copia en `image-sources/previous/`, fuera de Git). Los WebP se recortaron y convirtieron con `sharp`.

`public/og-image.png` se compone con `node scripts/build-og-image.mjs` (usa `og-background.webp`); vuelve a ejecutarlo si cambias ese fondo o el titular.

## Cómo generarlas

**Con el script** (añade el estilo de marca, recorta y convierte a WebP): usa el comando de cada imagen.

**A mano en Antigravity:** copia el bloque «Prompt completo», guarda el resultado en `image-sources/` con el nombre de la imagen y luego recórtalo y conviértelo a WebP.

El recorte es centrado: deja lo importante lejos de los bordes.

## `hero.webp`

Portada, junto al titular.

**Alt ES:** Volcán geométrico que sale del océano, con una brasa naranja sobre la cima  
**Alt EN:** Geometric volcano rising from the ocean, with an orange ember above the summit

**Comando**

```sh
node .claude/skills/agy-images/scripts/agy-image.mjs -o src/assets/images/hero.webp -r 16:9 -w 1024 \
  --keep-source image-sources "A tall geometric volcano with a flat summit rising from a calm ocean on the right side of the frame, straight-line wave shapes on the water, a single small orange hexagonal ember above the summit. The whole sky and the left half are flat deep Atlantic blue #0B2A4A, empty and calm."
```

**Prompt completo**

```text
Create exactly one image with aspect ratio 16:9.

Visual style (mandatory):
Flat geometric vector-style illustration with straight lines and sharp angles; hexagons and triangles allowed, no rounded blobs, no gradients heavier than a subtle two-tone.
Theme: Atlantic ocean and volcano (Canary Islands), calm, professional, modern.
Palette only: deep Atlantic blue #0B2A4A, ocean blue #0E5C8C, sea-foam teal #3CC4BE, lava orange #F26A2E (small accent, never dominant), sand #F6F1E8, basalt #14181F.
Composition: generous empty space on one side so text can be placed over it; centred or off-centre single focal element.
Strictly no text, no letters, no numbers, no logos, no watermarks, no people or faces, no photographs of real places, no brand marks.

Image description:
A tall geometric volcano with a flat summit rising from a calm ocean on the right side of the frame, straight-line wave shapes on the water, a single small orange hexagonal ember above the summit. The whole sky and the left half are flat deep Atlantic blue #0B2A4A, empty and calm.
```

## `service-apps.webp`

Servicio «Apps móviles».

**Alt ES:** Dos móviles unidos por una línea en zigzag  
**Alt EN:** Two phones joined by a zigzag line

**Comando**

```sh
node .claude/skills/agy-images/scripts/agy-image.mjs -o src/assets/images/service-apps.webp -r 4:3 -w 800 \
  --keep-source image-sources "Two simple smartphone shapes with straight edges, their screens made of flat blocks, linked by a zigzag line of data with small hexagonal nodes. Centred composition on a flat sand #F6F1E8 background with generous margins."
```

**Prompt completo**

```text
Create exactly one image with aspect ratio 4:3.

Visual style (mandatory):
Flat geometric vector-style illustration with straight lines and sharp angles; hexagons and triangles allowed, no rounded blobs, no gradients heavier than a subtle two-tone.
Theme: Atlantic ocean and volcano (Canary Islands), calm, professional, modern.
Palette only: deep Atlantic blue #0B2A4A, ocean blue #0E5C8C, sea-foam teal #3CC4BE, lava orange #F26A2E (small accent, never dominant), sand #F6F1E8, basalt #14181F.
Composition: generous empty space on one side so text can be placed over it; centred or off-centre single focal element.
Strictly no text, no letters, no numbers, no logos, no watermarks, no people or faces, no photographs of real places, no brand marks.

Image description:
Two simple smartphone shapes with straight edges, their screens made of flat blocks, linked by a zigzag line of data with small hexagonal nodes. Centred composition on a flat sand #F6F1E8 background with generous margins.
```

## `service-web.webp`

Servicio «Webs a medida».

**Alt ES:** Ventanas de navegador formadas por bloques geométricos  
**Alt EN:** Browser windows made of geometric blocks

**Comando**

```sh
node .claude/skills/agy-images/scripts/agy-image.mjs -o src/assets/images/service-web.webp -r 4:3 -w 800 \
  --keep-source image-sources "An abstract arrangement of overlapping browser windows built from plain rectangles and triangles, one block being fitted into place, a single small orange hexagon as accent. No interface text or icons. Centred composition on a flat sand #F6F1E8 background with generous margins."
```

**Prompt completo**

```text
Create exactly one image with aspect ratio 4:3.

Visual style (mandatory):
Flat geometric vector-style illustration with straight lines and sharp angles; hexagons and triangles allowed, no rounded blobs, no gradients heavier than a subtle two-tone.
Theme: Atlantic ocean and volcano (Canary Islands), calm, professional, modern.
Palette only: deep Atlantic blue #0B2A4A, ocean blue #0E5C8C, sea-foam teal #3CC4BE, lava orange #F26A2E (small accent, never dominant), sand #F6F1E8, basalt #14181F.
Composition: generous empty space on one side so text can be placed over it; centred or off-centre single focal element.
Strictly no text, no letters, no numbers, no logos, no watermarks, no people or faces, no photographs of real places, no brand marks.

Image description:
An abstract arrangement of overlapping browser windows built from plain rectangles and triangles, one block being fitted into place, a single small orange hexagon as accent. No interface text or icons. Centred composition on a flat sand #F6F1E8 background with generous margins.
```

## `service-backend.webp`

Servicio «Backends y APIs».

**Alt ES:** Red de hexágonos conectados  
**Alt EN:** Network of connected hexagons

**Comando**

```sh
node .claude/skills/agy-images/scripts/agy-image.mjs -o src/assets/images/service-backend.webp -r 4:3 -w 800 \
  --keep-source image-sources "A small network of connected hexagons seen flat, joined by straight lines with right and diagonal angles, one central hexagon in lava orange. Centred composition on a flat sand #F6F1E8 background with generous margins."
```

**Prompt completo**

```text
Create exactly one image with aspect ratio 4:3.

Visual style (mandatory):
Flat geometric vector-style illustration with straight lines and sharp angles; hexagons and triangles allowed, no rounded blobs, no gradients heavier than a subtle two-tone.
Theme: Atlantic ocean and volcano (Canary Islands), calm, professional, modern.
Palette only: deep Atlantic blue #0B2A4A, ocean blue #0E5C8C, sea-foam teal #3CC4BE, lava orange #F26A2E (small accent, never dominant), sand #F6F1E8, basalt #14181F.
Composition: generous empty space on one side so text can be placed over it; centred or off-centre single focal element.
Strictly no text, no letters, no numbers, no logos, no watermarks, no people or faces, no photographs of real places, no brand marks.

Image description:
A small network of connected hexagons seen flat, joined by straight lines with right and diagonal angles, one central hexagon in lava orange. Centred composition on a flat sand #F6F1E8 background with generous margins.
```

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
