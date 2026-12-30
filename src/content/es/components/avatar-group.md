---
summary: "Una fila de avatares superpuestos para las personas de una tarea, un equipo o un hilo, con un chip \"+N\" para el resto."
keyboard:
  - "En el botón \"+N\", abre o cierra la lista con los demás nombres"
---
# Avatar group

Para las personas que trabajan en una tarea o participan en un hilo: unas cuantas caras en una fila en lugar de una lista larga.

- `items`: `{ name, src? }`. Un elemento con `src` muestra la imagen; sin él muestra las iniciales de `name`, como hace
  `avatar`. `name` es el nombre accesible de cada avatar. Blade también admite elementos `<x-ispa::avatar>` en el
  slot predeterminado; se dibujan tal como son, sin límite y sin el chip "+N".
- Los avatares se superponen 4px, o 2px cuando el tamaño es `small`, y una proporción del tamaño cuando este es un número de píxeles. Cada uno tiene un
  anillo de 2px del color de la superficie, para que los bordes se distingan bien sobre cualquier fondo. Las iniciales son un poco más pequeñas que en un
  `avatar` suelto, para que el avatar siguiente no tape la segunda letra.
- `max` (4 de forma predeterminada) es el número de avatares que se muestran. Cuando hay más elementos, un único botón "+N" cierra la fila, donde N es el
  número de elementos que quedan fuera. El chip recibe su nombre de la cadena `ispa.avatar-group.more` ("3 more: Linh, Minh, An") y
  su `title` enumera los mismos nombres, de modo que un puntero también los muestra. Al pulsarlo se abre un popover con esos nombres en forma de lista, para que
  se pueda llegar a ellos con el teclado y con una pantalla táctil.
- `size` es un tamaño de `avatar`, tanto para los avatares como para el chip.
- La fila es un `group` cuyo nombre viene de `label`, o de la cadena `ispa.avatar-group.label` cuando no lo hay.

## Capa expresiva

Sin cambios.
