---
summary: "Bloque de texto recortado a un número de líneas, con un botón que muestra el resto y lo vuelve a ocultar."
keyboard:
  - "Muestra el resto del texto o lo vuelve a ocultar"
---
# Read more

Para una descripción, una reseña o una biografía que puede ser larga. Pon texto sin formato en el slot predeterminado.

- `lines`: cuántas líneas se muestran mientras está contraído (de forma predeterminada, 3). El recorte se hace con
  `line-clamp`, así que termina en puntos suspensivos.
- `moreLabel` y `lessLabel`: el texto del botón. Si faltan, se usan los textos `ispa.read-more.more` e
  `ispa.read-more.less`.
- El botón se añade solo cuando el texto queda recortado. Un texto que cabe en `lines` no tiene botón y no cambia nada más.
  Se vuelve a medir cuando la caja cambia de tamaño y cuando se han cargado las fuentes web, así que un cambio de tamaño de
  la ventana o una fuente que llega tarde añaden o quitan el botón sin recargar la página.
- El botón tiene `aria-expanded` y `aria-controls`, que apunta al texto. Al pulsarlo, el foco permanece en el botón.
- El servidor escribe el texto recortado, con la fila del botón ya en su sitio y el botón oculto. La fila conserva su altura
  hasta que el script ha medido, así que el botón aparece sin mover el texto que hay debajo. Sin JavaScript, la vista de
  Blade muestra el texto completo, porque en ese caso nunca tiene un botón con el que abrirlo.
- La altura cambia de golpe; no se anima.
- Mientras el texto está recortado, un enlace situado en una línea oculta sigue en el orden de tabulación: en Vue, al recibir
  el foco abre el texto.
