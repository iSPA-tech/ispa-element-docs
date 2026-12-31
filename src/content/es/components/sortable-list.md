---
summary: "Una lista cuyos elementos el visitante reordena con un asa, desde el teclado o con un puntero, y en la que cada paso se anuncia a los lectores de pantalla."
keyboard:
  - "En un asa: toma el elemento; cuando está tomado, lo suelta"
  - "Con un elemento tomado: lo mueve una posición"
  - "Con un elemento tomado: lo mueve a la primera o a la última posición"
  - "Con un elemento tomado: lo devuelve al lugar donde estaba"
  - "Con un elemento tomado: lo suelta y después pasa el foco al control siguiente"
reduced:
  - "Los demás elementos saltan al instante"
---
# Sortable list

Para un conjunto ordenado que organiza el visitante: las filas de un repeater, los pasos de un formulario, un menú o una clasificación. Todos los movimientos
funcionan desde el teclado, así que arrastrar y soltar nunca es la única manera.

- `modelValue` es la lista. El componente nunca la modifica; emite el nuevo array al soltar (`v-model`).
  Un cambio hecho por la página se muestra, también uno hecho en el propio array (`push`, `splice`). Mientras un elemento está tomado o se arrastra, el cambio espera: al soltar se conserva el
  nuevo orden para las filas que siguen ahí, con las filas nuevas y modificadas de la página; Escape muestra la lista de la página.
- `itemKey` indica el campo que identifica un elemento (valor predeterminado: `id`). `itemLabel` indica el campo con el texto que se lee
  en los anuncios y en el nombre del asa (valor predeterminado: `label`), o es una función que lo devuelve.
- El slot `item` dibuja el contenido de una fila (`{ item, index }`). Sin él, la fila muestra la etiqueta.
- `disabled` quita las asas del orden de tabulación e ignora el puntero.
- La raíz es un `ul`; cada `li` contiene un botón que hace de asa y el contenido de la fila. El asa se llama "Move {label}", apunta
  a las instrucciones con `aria-describedby` y tiene `aria-pressed="true"` mientras su elemento está tomado. Mide al menos 44px
  de ancho y de alto, y tiene `touch-action: none` para que un arrastre táctil no desplace la página.

## Teclado

Space o Enter en un asa toma el elemento. Las teclas de flecha, Home y End lo mueven; Space o Enter lo suelta; Escape lo devuelve
a su sitio; Tab lo suelta y pasa al control siguiente. El foco permanece en el asa del elemento movido todo el tiempo. Una región dinámica (live region)
(`aria-live="assertive"`) anuncia cada paso con la nueva posición.

Mientras un elemento está tomado, la lista muestra el nuevo orden, pero `update:modelValue` y `change` todavía no se han emitido. Se emiten
una sola vez, al soltar, y solo cuando el orden ha cambiado. `change` lleva `{ from, to, item }`. Escape y soltar el elemento donde
empezó no emiten nada.

## Una sola pulsación

Un asa activada sin movimiento (un toque, un clic, el doble toque de un lector de pantalla, el control por voz o un pulsador de accesibilidad) toma el
elemento. Mientras un elemento está tomado, pulsar un asa lo mueve a la posición de esa asa y lo suelta; pulsar su propia asa lo suelta
donde está. De este modo, para reordenar no hacen falta ni el teclado ni el arrastre. Mientras un elemento está tomado, la línea
`ispa.sortable-list.hint` se muestra debajo de la lista.

Mientras un elemento está tomado, una pulsación con el puntero no inicia un arrastre, de modo que nunca se pierde un movimiento en curso.

## Puntero

Una pulsación sobre el asa captura el puntero; el elemento lo sigue, los demás se apartan deslizándose y el elemento se suelta cuando se
libera el puntero. Pulsar Escape mientras se arrastra cancela. Cerca del borde superior o inferior, la página o la caja
que desplaza la lista se desplaza sola.

## Blade

`<x-ispa::sortable-list name="order">` admite hijos `<x-ispa::sortable-list.item value="…" label="…">`. Cada elemento escribe
`<input type="hidden" name="order[]" value="…">`, y el script mueve el propio `li`, de modo que un envío normal del formulario manda el
nuevo orden. La raíz dispara `ispa-sortable-list-change` con `{ from, to, order }` (`order` es la lista de valores).
El adaptador de Vue ignora `name`, porque no tiene ningún formulario que enviar.

## Capa expresiva

Los demás elementos se apartan deslizándose con `translate`; el elemento tomado o arrastrado se eleva con una sombra. Con movimiento reducido,
los demás saltan al instante y la elevación es un simple anillo.
