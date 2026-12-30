---
summary: "Dos imágenes del mismo tamaño superpuestas, con un tirador que la persona visitante arrastra o mueve con las teclas de flecha para ver el antes y el después."
keyboard:
  - "Mueve el divisor un 1%"
  - "Mueve el divisor un 10%"
  - "Mueve el divisor al borde izquierdo o derecho"
---
# Compare slider

Para una foto retocada, un rediseño o una reparación. Las dos imágenes deben tener el mismo encuadre; cada una se dibuja de modo que llene la caja.

- `before` y `after`: `{ src, alt }`. Da a cada una su propio `alt`, para que quien use un lector de pantalla sepa qué muestran las dos
  imágenes.
- **`ratio` es obligatorio** (por ejemplo, `16/9`), por la misma razón que en `image`: la caja necesita su tamaño antes de que
  lleguen los archivos. Sin él, Vue avisa en desarrollo y Blade lanza una `InvalidArgumentException`. Las dos imágenes tienen
  `loading="lazy"` con `decoding="async"`, y llevan `width` y `height` tomados de la proporción.
- `modelValue`: la posición del divisor, de 0 a 100 (50 de forma predeterminada). Un valor fuera del rango se ajusta al límite; cualquier
  cosa que no sea un número equivale a 50. Funciona con `v-model` en Vue; `change` se emite cuando la persona visitante suelta el control.
- La posición del divisor es el input de tipo range nativo colocado sobre toda la caja, de forma invisible: arrastrar en cualquier punto o usar las
  teclas es algo que proporciona el navegador, y un lector de pantalla lo anuncia como un slider cuyo nombre es `label` (texto predeterminado
  `ispa.compare-slider.label`) y cuyo valor se lee como la proporción de la imagen del antes ("50% Before").
- Los chips "Before" y "After" provienen de `beforeLabel` y `afterLabel` (textos predeterminados). Un chip se desvanece cuando su
  lado está casi cubierto.
- La caja mantiene el orden de izquierda a derecha en las páginas de derecha a izquierda: la imagen del antes está siempre a la izquierda.
- Sin JavaScript, la caja es una división estática 50/50, y el input de tipo range no se muestra.
