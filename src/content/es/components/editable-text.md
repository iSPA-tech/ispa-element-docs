---
summary: "Texto que se convierte en un campo cuando la persona pulsa su lápiz, y que se guarda con Enter o con el botón Save."
keyboard:
  - "En el campo: guarda el texto"
  - "En el campo o en sus botones: cierra sin guardar y devuelve el foco al lápiz"
reduced:
  - "Permanece estático"
---
# Editable text

Para un título, un nombre o una etiqueta corta que una persona con la sesión iniciada cambia en el propio lugar. Para un texto largo o varios campos, usa un
formulario.

- `label` es obligatorio: el nombre del campo, que se usa para el propio campo y en el nombre del lápiz ("Edit Project name").
- Visualización: el texto (o `placeholder`, atenuado, cuando está vacío) en el elemento `as` (`span`, `p`, `div`, `strong`, de `h1`
  a `h6`) y un pequeño botón con un lápiz.
- Edición: un campo de texto con el texto seleccionado, un botón Save y un botón Cancel. `maxlength` lo limita; 0 significa sin
  límite.
- Enter guarda. Escape cierra sin guardar, en el campo y en sus dos botones, y el foco vuelve al lápiz.
  Salir del campo guarda, pero solo cuando el texto ha cambiado y solo cuando el foco ha ido fuera del componente (pasar a
  Save o a Cancel no cuenta).
- Se recortan los espacios del texto. Un texto igual al anterior cierra el campo sin ningún `save`. Un texto vacío con `required` (predeterminado)
  muestra `ispa.editable-text.required` debajo del campo y este sigue abierto; con `required` desactivado, el texto vacío se guarda.
- Guardado: Vue emite `save(value, done)` y la vista de Blade dispara `ispa-editable-text-save` con `detail: { value, done }`.
  Cuando algo gestiona el evento, el campo muestra un indicador de carga, queda en modo de solo lectura y permanece en su sitio hasta que se llama a `done()`; entonces
  se muestra el texto nuevo y el foco vuelve al lápiz. `done('message')` mantiene el campo abierto con el texto escrito
  y muestra el mensaje debajo (`role="alert"`, vinculado con `aria-describedby`, y `aria-invalid` en el campo), y el
  foco vuelve al campo. Un guardado fallido nunca cierra el campo ni vuelve a poner el texto anterior.
- Nada gestiona el evento: en Vue no hay ningún listener de `save`; en Blade, la página no llama a `event.preventDefault()` sobre el
  evento. Entonces el texto se acepta al instante y el campo se cierra. `update:modelValue` se emite cuando se acepta el texto.
- Mientras se guarda, Save y Cancel están inactivos (`aria-disabled`), se anuncia "Saving…" y no puede empezar un segundo guardado.
- `cancel` se dispara cuando la persona cancela con Escape o con el botón Cancel, nunca después de un guardado.
- Las áreas táctiles miden 36px. A 320px, el campo y sus dos botones comparten una línea; con el texto al 200%, el campo ocupa
  toda la línea y los botones quedan a su lado.

React Native y Flutter: otro `value` que llega mientras el texto se está editando o guardando es otro registro. La edición termina, el texto no se guarda y la respuesta al guardado en curso se descarta. El valor con el que empezó la edición, el texto que se mostró y el texto que se ha escrito son el mismo registro. Da a cada registro su propia `key`.

## Capa expresiva

El indicador de carga gira solo mientras se guarda y permanece quieto con movimiento reducido. Nada más se mueve.

Escape solo se captura mientras se está editando el campo; en los demás casos llega al drawer o al diálogo que rodea al componente.
Un Enter que confirma un carácter de un método de entrada no guarda, y un Escape que lo descarta no cierra el campo. Salir de la ventana no guarda, y un guardado fallido
no le quita el foco a otro campo.
