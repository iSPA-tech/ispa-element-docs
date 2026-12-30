---
summary: "Casilla para marcar, sola para responder sí o no, o dentro de un checkbox group para elegir uno de varios valores."
keyboard:
  - "Cambia el estado"
reduced:
  - "Cambia de estado al instante"
---
# Checkbox

Un checkbox nativo con la apariencia de element. `v-model` contiene `true` o `false`.

- `change` lleva el evento nativo: `$event.target.checked` es el nuevo
  estado.
- `indeterminate` muestra una barra en lugar de la marca y se anuncia como estado mixto. Solo afecta a la visualización: la página decide
  cuándo hay algunas opciones elegidas, pero no todas, normalmente para una casilla "seleccionar todo".
- Dentro de un `i-checkbox-group`, asigna un `value` a cada casilla; el grupo contiene la lista de valores elegidos y la casilla
  ignora `v-model`.
- El slot es la etiqueta. Al hacer clic en ella, la casilla cambia de estado. Sin etiqueta, pasa `aria-label`.

`class` y `style` van a la etiqueta; todos los demás atributos van al checkbox nativo.

## Datos de entrada anteriores (old input) en Blade

Una casilla sin marcar no envía nada, así que, después de una petición fallida, la ausencia de un nombre no basta para saber si la persona vació el
control o si envió otro formulario de la página. Cuando tiene un `name` y no está deshabilitado, el control deja un comentario HTML, y
un `x-ispa::form` que envía con POST lo convierte en un campo oculto `_ispa_fields[]` con el nombre en notación de puntos. Cuando `old()` no tiene ninguna clave para el
control, este está vacío solo si `old('_ispa_fields')` contiene su nombre en notación de puntos; en caso contrario, conserva el valor que dio la página. El servidor
puede ignorar ese campo. Un formulario GET y un `<form>` que la página escriba por su cuenta no envían nada adicional; si falla uno de esos formularios, la presencia de cualquier dato de entrada
anterior indica que el control formaba parte de él.

## Capa expresiva

Bajo `data-motion="expressive"`, la marca de verificación se dibuja (`animate-draw`, 180ms, `stroke-dashoffset`). Sin ese atributo no cambia nada.
