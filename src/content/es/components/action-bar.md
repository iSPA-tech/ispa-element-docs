---
summary: "Barra fijada en la parte inferior de la ventana que ofrece el siguiente paso cuando hay cambios sin guardar o filas seleccionadas."
keyboard:
  - "Se desplaza entre los botones que la página ha puesto en la barra"
  - "Pulsa el botón que tiene el foco"
reduced:
  - "Aparece al instante"
---
# Action bar

Una barra que aparece cuando hay algo sobre lo que actuar: el formulario tiene cambios sin guardar (`unsaved`) o hay filas
seleccionadas (`bulk`). La página decide cuándo está abierta y aporta los botones en el slot `actions`.

- `modelValue` (`v-model` en Vue, `open` en Blade) indica si la barra se muestra. Cuando está cerrada, tiene `hidden` e `inert`, así que
  no se puede llegar a ella con el teclado. La barra nunca cambia `modelValue` por sí misma ni envía ningún evento: la cierran
  los botones de la propia página.
- El mensaje es una región dinámica (live region) de tipo polite. `unsaved` dice "You have unsaved changes"; `bulk` dice "{n} selected" a partir de
  `count` (con `0` se lee "0 selected"). `message` o el slot predeterminado sustituyen el texto.
- Mientras se muestra, define `--ispa-action-bar-offset`, de modo que la barra que avisa de la falta de conexión, los botones flotantes y los mensajes se apilan por encima
  de ella. Cuando se cierra con el foco dentro, el foco vuelve al lugar de donde venía.
- Nunca toma el foco y no reacciona a Escape: la página decide cómo salir de ese estado, con sus propios botones.
- Está fijada en la parte inferior de la ventana, así que nunca desplaza la página. Añade un relleno inferior a la página mientras la barra esté
  abierta, para que no tape las últimas líneas ni la acción principal.
- En Blade, envía `ispa-action-bar` con `{ open, count }` (por ejemplo, `$dispatch('ispa-action-bar', { open: true })`)
  para abrirla, cerrarla o actualizarla. Un `count` solo reescribe el texto predeterminado de `bulk`, nunca un `message` ni el slot.

## Capa expresiva

Bajo `data-motion="expressive"`, la barra sube 8px y aparece con un fundido de 200ms.
