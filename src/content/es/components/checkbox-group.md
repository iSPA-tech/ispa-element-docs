---
summary: "Conjunto de casillas de verificación que contiene la lista de los valores elegidos."
keyboard:
  - "Se desplaza de una casilla a otra"
  - "Marca o desmarca la casilla que tiene el foco"
---
# Checkbox group

`v-model` contiene un array con los valores elegidos, en el orden en que se eligieron.

- `options`: valores, o `{ label, value, disabled }`. Un valor sin más es su propia etiqueta.
- O bien coloca elementos `i-checkbox` con un `value` en el slot, para usar tu propia disposición.
- `look="chip"` dibuja cada opción como una píldora: una píldora elegida se rellena con el color primario y muestra una marca de verificación. La casilla
  nativa permanece en la página, oculta solo visualmente, así que las etiquetas, los formularios y el teclado funcionan como con las casillas normales.
  Las casillas colocadas en el slot adoptan también este aspecto.
- `max` es el número máximo de casillas que se pueden elegir. Cuando ya se han elegido tantas, las que no están marcadas se deshabilitan, y un
  texto en una región dinámica (live region) de tipo polite, debajo del grupo, explica por qué. La fila del texto está reservada desde el principio, así que nada se mueve cuando
  se rellena. `0` (predeterminado) significa que no hay límite. Funciona con los dos aspectos.
- `change` lleva el array nuevo.
- `disabled` deshabilita todas las casillas.
- Campo obligatorio: el grupo no tiene la prop `required`, y ni el grupo ni sus casillas reciben `aria-required`, tampoco dentro de un elemento
  de formulario obligatorio. ARIA no lo permite en `group`, y en una sola casilla indicaría que esa casilla en concreto se debe marcar. Una página que tenga que
  informar de ello a las tecnologías de asistencia lo escribe en las palabras del nombre del grupo.

Da nombre al grupo con `aria-label` o `aria-labelledby`; dentro de un elemento de formulario, la etiqueta de este es el nombre.

En Blade, las casillas del slot toman el `name` del grupo como `name[]`, su aspecto y su `modelValue`, también cuando el grupo no tiene
`modelValue`: en ese caso cada casilla muestra el suyo.

## Datos de entrada anteriores en Blade

Una casilla sin marcar no envía nada, así que, después de una petición fallida, que falte un nombre no basta para saber si la persona vació el
control o envió otro formulario de la página. Con un `name`, y cuando no está deshabilitado, el control deja un comentario HTML (uno para todo el grupo), y
un `x-ispa::form` que hace un envío POST lo convierte en un input oculto `_ispa_fields[]` con el nombre en notación de puntos. Cuando `old()` no tiene ninguna clave para el
control, este queda vacío solo si `old('_ispa_fields')` contiene su nombre en notación de puntos; en caso contrario conserva el valor que le dio la página. El servidor
puede ignorar ese campo. Un formulario GET y un `<form>` que la página escriba por su cuenta no envían nada adicional; después de que falle un formulario así, la existencia de cualquier
dato de entrada anterior (old input) significa que el control estaba en él.
