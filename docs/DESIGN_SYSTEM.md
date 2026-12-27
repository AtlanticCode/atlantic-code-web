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

| Clase                     | Uso                                              |
| ------------------------- | ------------------------------------------------ |
| `surface`, `panel`        | Fondos de sección                                |
| `raised`                  | Avisos, etiquetas y opciones elegidas            |
| `ink`, `muted`            | Texto principal y secundario                     |
| `brand`, `ocean`          | Titulares; enlaces y botón secundario            |
| `lava`, `lava-text`       | Detalles; texto de error                         |
| `abyss`, `deep`, `deep-2` | Portada y cabecera, iguales en claro y oscuro    |
| `ember`                   | Palabras destacadas del titular, solo sobre azul |
| `foam`, `lagoon`, `glow`  | Solo sobre fondos azules y en ilustraciones      |
| `sand`, `rock…`           | Solo en ilustraciones                            |

- `bg-gradient-ocean`: portada, ilustraciones y tarjeta destacada. Encima, texto `on-deep` u `on-deep-muted`.
- `bg-gradient-ember`: el botón principal y el panel de la auditoría gratuita. Encima, texto `on-lava` y el botón `onLava`.
- `bg-gradient-surface`: paso suave entre dos secciones.

Un color de texto o un degradado nuevo se añade también a `tests/unit/contrast.test.ts` (mínimo 4,5:1).

## Componentes

| Componente              | Cuándo                                                                                                                        |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `Button`                | `primary` para la acción que importa, una por zona; `secondary` y `quiet` el resto; `onLava` solo en el panel de la auditoría |
| `Section`, `Container`  | Toda sección de página, con su ancho y espaciado                                                                              |
| `Heading`               | Títulos; `display` solo en el titular de la portada                                                                           |
| `FormField`, `Checkbox` | Campos con etiqueta visible y error                                                                                           |
| `ChoiceGroup`           | Elegir una opción entre dos o tres                                                                                            |
| `Alert`                 | Resultado de una acción: icono y color, nunca solo color                                                                      |
| `ZigzagLine`            | Une dos pasos de un proceso; se dibuja al bajar                                                                               |
| `ServiceCard`           | Un servicio; `featured` en una sola tarjeta del grupo, a todo el ancho                                                        |
| `ProjectCard`           | Un proyecto de cliente, a todo el ancho; las capturas van en la ranura `art`                                                  |
| `FeatureItem`           | Lista corta de lo que incluye el trabajo                                                                                      |
| `Badge`, `Icon`         | Etiquetas cortas; iconos decorativos junto a un texto                                                                         |

## Movimiento

- Lo automático ocurre una vez y dura menos de 5 segundos.
- Siempre con `motion-safe:`. El estilo en reposo es el estado final, así que sin animación no falta nada.
- Solo `transform` y `opacity`, con la curva `ease-tide`.
- `rise-words`: el titular de la portada entra palabra a palabra en menos de 1 s.
- `reveal`: tarjetas que suben 16 px al entrar en pantalla. `parallax`: el volcán, al bajar. Las dos dependen del desplazamiento, sin JavaScript; si el navegador no las admite, se ve el estado final.
- `settle`: el informe de la auditoría se endereza al desplazarse. Con movimiento reducido o sin soporte, se ve ya en su sitio. Ningún contenedor suyo puede llevar `overflow-hidden`: usar `overflow-clip`.

## Evitar

- Texto con degradado, brillos de adorno y degradados fuera de los tres definidos.
- El zigzag fuera de la orilla, la línea de los pasos y el dibujo de las apps.
- `reveal` en textos largos o formularios, y grupos de tarjetas todas iguales.
- Atributos `style`: la CSP los bloquea.
