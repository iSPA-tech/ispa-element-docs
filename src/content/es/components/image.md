---
summary: "Una imagen que reserva su espacio antes de cargarse, para que la página nunca salte, con un marcador de posición, una alternativa en caso de error y la prioridad de carga adecuada."
reduced:
  - "Desaparece al instante"
---
# Image

Úsalo para todas las imágenes de contenido. Su única función es hacer imposible el salto de diseño (layout shift): la caja tiene su tamaño antes de que llegue
el archivo.

- **El tamaño es obligatorio.** Indica `width` y `height` (el tamaño en píxeles del propio archivo) o un `ratio` como `16/9`. Sin
  uno de ellos, el componente no puede reservar espacio: Vue muestra una advertencia en desarrollo y Blade lanza una
  `InvalidArgumentException`.
- **`alt` es obligatorio.** Usa `alt=""` para una imagen puramente decorativa. El componente nunca inventa texto.
- **`priority`** es para la imagen que es el elemento más grande del primer pintado (un hero). Se carga como `eager` con
  `fetchpriority="high"` y no tiene marcador de posición, de modo que el componente nunca puede ocultar ni retrasar el candidato a LCP. Todas
  las demás imágenes tienen `loading="lazy"` con `decoding="async"`. Nunca pongas `priority` en más de una o dos imágenes.
- `srcset` y `sizes` se transmiten sin cambios. `fit` es `cover` (valor predeterminado) o `contain`.
- **Marcador de posición** (no para `priority`): `skeleton` (valor predeterminado) es un bloque discreto, `blur` muestra la imagen diminuta indicada en
  `blur` (un data URI de unos 20px) estirada detrás de la imagen y `none` no muestra nada. La imagen en sí nunca se
  hace invisible, así que se ve en cuanto se pinta, con o sin JavaScript. Para una imagen con zonas transparentes,
  usa `placeholder="none"`.
- **Error**: cuando el archivo falla, el slot `fallback` (o el texto `fallback`, con la cadena predeterminada `ispa.image.error`) ocupa
  su lugar, con el mismo tamaño. Es una imagen cuyo nombre es el `alt`; con `alt=""` queda oculta para las tecnologías de asistencia y
  no tiene texto predeterminado. La imagen que queda debajo se hace invisible, pero nunca se saca del diseño, y un nuevo `src` o
  `srcset` vuelve a empezar en `loading`.
- `ratio` solo se admite como números (`16/9` o `1.5`), y `blur` solo como un URI `data:image/` sin comillas.

Una imagen que terminó de cargarse antes de que arrancara el script (páginas renderizadas en el servidor) se detecta y cuenta como cargada.

## Capa expresiva

Con `data-motion="expressive"`, el marcador de posición se desvanece en 200ms cuando la imagen se ha cargado. Nunca con `priority`.
