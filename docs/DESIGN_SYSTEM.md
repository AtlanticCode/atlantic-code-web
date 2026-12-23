# Design system

Idea: **amanecer sobre el volcán**. Superficies tranquilas y un solo momento con luz, la portada.

Para verlo: `npm run dev` y abre `/design-system`. Esa página no se publica.

## Dónde está cada cosa

| Qué                                               | Archivo                 |
| ------------------------------------------------- | ----------------------- |
| Colores y degradados                              | `src/styles/tokens.css` |
| Clases de Tailwind, tipografía, radios, animación | `src/styles/theme.css`  |
| Estilos base de HTML                              | `src/styles/global.css` |
| Componentes                                       | `src/components/ui`     |

La paleta por defecto de Tailwind está desactivada: `bg-blue-500` no existe. Solo hay colores de la marca.

## Color

| Clase                     | Uso                                           |
| ------------------------- | --------------------------------------------- |
| `surface`, `panel`        | Fondos de sección                             |
| `raised`                  | Avisos, etiquetas y opciones elegidas         |
| `ink`, `muted`            | Texto principal y secundario                  |
| `brand`, `ocean`          | Titulares; enlaces y botón secundario         |
| `lava`, `lava-text`       | Detalles; texto de error                      |
| `abyss`, `deep`, `deep-2` | Portada y cabecera, iguales en claro y oscuro |
| `foam`, `lagoon`, `glow`  | Solo sobre fondos azules y en ilustraciones   |
| `sand`, `sand-2`, `rock…` | Solo en ilustraciones                         |

- `bg-gradient-ocean`: portada. Encima, texto `on-deep` u `on-deep-muted`.
- `bg-gradient-ember`: solo el botón principal.
- `bg-gradient-surface`: paso suave entre dos secciones.

Un color de texto o un degradado nuevo se añade también a `tests/unit/contrast.test.ts` (mínimo 4,5:1).

## Componentes

| Componente              | Cuándo                                                                             |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `Button`                | `primary` para la acción que importa, una por zona; `secondary` y `quiet` el resto |
| `Section`, `Container`  | Toda sección de página, con su ancho y espaciado                                   |
| `Heading`               | Títulos; `display` solo en el titular de la portada                                |
| `FormField`, `Checkbox` | Campos con etiqueta visible y error                                                |
| `ChoiceGroup`           | Elegir una opción entre dos o tres                                                 |
| `Alert`                 | Resultado de una acción: icono y color, nunca solo color                           |
| `Badge`, `Icon`         | Etiquetas cortas; iconos decorativos junto a un texto                              |

## Movimiento

- Lo automático ocurre una vez y dura menos de 5 segundos.
- Siempre con `motion-safe:`. El estilo en reposo es el estado final, así que sin animación no falta nada.
- Solo `transform` y `opacity`, con la curva `ease-tide`.

## Evitar

- Texto con degradado, brillos de adorno y degradados fuera de los tres definidos.
- El zigzag fuera de la orilla y de la línea de los pasos.
- Bloques que aparecen al bajar y tarjetas idénticas en fila.
- Atributos `style`: la CSP los bloquea.
