# Imágenes

Generadas con la skill `agy-images`. Originales en `image-sources/` (fuera de Git).

| Archivo                                                         | Estado                                                                          |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `hero.webp`                                                     | **Pendiente**: el servicio de imágenes de `agy` devolvió HTTP 500 el 2026-12-20 |
| `service-apps.webp`, `service-web.webp`, `service-backend.webp` | Pendientes de aprobar el estilo de la portada                                   |
| `og-background.webp`                                            | Pendiente                                                                       |
| `public/og-image.png`                                           | 2026-12-20, compuesta sin IA con `node scripts/build-og-image.mjs`              |

## Prompt de la portada

```sh
node .claude/skills/agy-images/scripts/agy-image.mjs -o src/assets/images/hero.webp -r 16:9 -w 1024 \
  --keep-source image-sources "A tall geometric volcano with a flat summit rising from a calm ocean on the right side of the frame, straight-line wave shapes on the water, a single small orange hexagonal ember above the summit. The whole sky and the left half are flat deep Atlantic blue #0B2A4A, empty and calm."
```
