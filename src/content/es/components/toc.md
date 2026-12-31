---
summary: "Una tabla de contenidos para una página larga, con enlaces reales a sus encabezados y con el que se está leyendo marcado a medida que te desplazas."
keyboard:
  - "Va al encabezado"
  - "Abre o cierra la lista en una pantalla estrecha"
reduced:
  - "Cambia al instante"
---
# Table of contents

Enlaces reales a los encabezados de una página larga (artículos, documentación, políticas), así que funciona sin JavaScript y un enlace se puede
compartir.

- `items`: `{ id, label, level? }`. `id` es el `id` del encabezado en la página; `level` es `2` (predeterminado) o `3`
  (con un nivel de sangría).
- El encabezado que se está leyendo es el último que queda por encima de la línea de lectura (el 30% superior de la ventana); antes de que algún encabezado
  llegue a la línea, es el primero. Ese enlace recibe `aria-current="location"` y un color más intenso con un marcador a la izquierda.
  `modelValue` es ese id, y `v-model` funciona.
- Un clic desplaza hasta el encabezado (al instante con movimiento reducido), lo pone en la barra de direcciones (el
  `history.state` del router se conserva) y mueve el foco al encabezado, como hace el propio enlace del navegador, de modo que el siguiente Tab continúa dentro
  de la sección. Para ello, el encabezado recibe `tabindex="-1"` cuando no puede recibir el foco por sí mismo.
- En pantallas de menos de 1024px, la lista está detrás de un botón (`aria-expanded`, `aria-controls`), cerrada al principio (el texto del botón es
  el nombre de la lista en Vue y `ispa.toc.toggle` en Blade); a partir de
  1024px se muestra siempre. Fijarla en un lateral es tarea de la página: pasa `class="sticky top-4"`.
- Sin elementos, no se dibuja nada.

## Chips

`layout="chips"` dibuja los mismos enlaces como una sola fila horizontal de chips, para una página corta o una franja encima de un artículo.

- La fila se desplaza en horizontal (`overflow-x-auto`) con la barra de desplazamiento oculta. A los enlaces se sigue llegando con Tab, y la fila
  nunca recorta un contorno de foco dibujado dentro del chip.
- El chip que se está leyendo tiene `aria-current="location"` y los colores de la marca. Se pone a la vista desplazando solo la fila,
  nunca la página (con suavidad, o al instante con movimiento reducido), así que una fila que está fuera de la pantalla no arrastra la página.
- El botón de las pantallas estrechas y la línea de título de la lista no se aplican: la fila se muestra siempre, y el nombre es el
  `aria-label` de la navegación.
- `sticky` mantiene la fila en la parte superior de la ventana. Da a los encabezados `scroll-mt-*` para que un enlace no se detenga debajo de ella.
- `items`, `level` y `v-model` funcionan como en la lista; un `level` 3 se dibuja como cualquier otro chip.

## Capa expresiva

Bajo `data-motion="expressive"`, el color del enlace activo cambia gradualmente durante 150ms, en ambas disposiciones.
