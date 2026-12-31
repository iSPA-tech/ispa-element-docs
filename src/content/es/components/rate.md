---
summary: "Fila de estrellas que muestra una puntuación, o permite que una persona la dé, en pasos enteros o de media estrella."
keyboard:
  - "Una estrella más, o media estrella con allowHalf"
  - "Una estrella menos, o media estrella con allowHalf"
  - "Ninguna estrella, todas las estrellas"
reduced:
  - "Cambia al instante"
---
# Rate

Las estrellas son tan grandes como el texto que las rodea (`class="text-base"` establece el tamaño) y están separadas por 8px.

- `v-model` contiene la puntuación. Con `allowHalf`, una estrella se puede elegir a la mitad (con el puntero sobre su mitad izquierda, o con las teclas de flecha).
- Elegir la puntuación que ya está establecida la restablece a 0 cuando `allowClear` es true.
- En un formulario, una puntuación de 0 envía `0` en React y Blade. Svelte, Astro y HTML tienen
  un radio por estrella, así que allí 0 no envía nada: un nombre ausente significa 0.
- El puntero previsualiza la puntuación que tiene debajo y emite `hoverChange` (la puntuación previsualizada, o `undefined` cuando sale).
- Para una persona que puntúa, el componente es un slider: las teclas de flecha lo cambian un paso. `disabled` solo muestra la puntuación: es una imagen
  con la etiqueta "3.5 of 5 stars" y no recibe el foco.

## Capa expresiva

Con el atributo opcional de la capa expresiva, las estrellas crecen un poco bajo el puntero; sin él no cambia nada.
