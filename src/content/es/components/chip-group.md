---
summary: "Un conjunto de píldoras para elegir un valor o varios, como un filtro de categorías, hecho con radios o casillas de verificación nativos para que un formulario simple funcione sin script."
keyboard:
  - "Con multiple: pasa de un chip a otro; con selección única: entra en el grupo y sale de él"
  - "Con multiple: activa o desactiva el chip que tiene el foco"
  - "Con selección única: pasa al chip siguiente o anterior y lo elige (radios nativos)"
reduced:
  - "Cambia al instante"
---
# Chip group

Para una barra de filtros o una lista corta de opciones: categorías, etiquetas, un tipo de lugar, un momento del día.

- `options` es una lista de `{ value, label, count?, disabled? }`. `count` se muestra después de la etiqueta en texto atenuado, como `(12)`.
- `multiple` desactivado (predeterminado): radios, un solo valor; `v-model` es ese valor. No hay un estado "ninguno": añade una opción "All"
  cuando la página la necesite. `multiple` activado: casillas de verificación; `v-model` es un array, en el orden de `options`.
  Vue, React, Svelte, React Native y Flutter conservan al principio de la lista un valor que no tiene opción (aún no cargada), y con un `name` un formulario nativo lo envía.
  Una clave que el servidor ha eliminado nunca obtiene una opción, y la persona no puede quitarla. Cuando el servidor rechace esas claves, descártalas cuando todo esté cargado:
  `value = value.filter((v) => options.some((o) => o.value === v))`.
- `name` es el nombre del campo del formulario. En el modo `multiple`, los inputs se llaman `name[]`, así que un formulario GET envía
  `type[]=a&type[]=b`, y un grupo de selección única envía un solo valor. Esto funciona con el script desactivado.
- `label` es obligatorio y da nombre al grupo. Es un `legend` visible salvo que `hideLabel` esté activado; en ese caso es solo para los lectores
  de pantalla.
- Un chip elegido muestra una marca de verificación antes de su etiqueta, de modo que el estado no depende solo del color.
- `size`: `base` (32px de alto, la altura de los controles; 44px en una pantalla táctil) o `sm` (28px; 36px en una pantalla táctil, con el área de pulsación ampliada hasta 44px).
- `wrap` desactivado coloca los chips en una sola fila que se desplaza en horizontal con scroll snap; úsalo para una barra de categorías en un teléfono.
- Flutter: esa única fila pone a la vista el valor elegido, al principio y cuando cambia. `clipBehavior: Clip.none` permite que la fila continúe sobre
  el padding de la página, hasta el borde de la pantalla.
- `autoSubmit` envía el formulario más cercano en cada cambio (`requestSubmit()`). Necesita script.
- Campo obligatorio: en los dos modos el grupo no tiene la prop `required`, y ni el grupo ni sus chips reciben `aria-required`, tampoco dentro de un
  elemento de formulario obligatorio. ARIA no lo permite en `group`, y en un solo chip indicaría que ese chip debe marcarse. Una página que tenga que
  comunicarlo a las tecnologías de asistencia lo escribe en el texto de `label`.
- Vue emite `update:modelValue` y después `change`, con el nuevo valor. Blade lanza el evento nativo `change` desde los
  inputs; este se propaga hasta el grupo.
- Blade recibe `value` (un valor, o una lista en el modo `multiple`) y lo vuelve a rellenar desde `old()` después de una petición fallida.

## Datos de entrada anteriores (old input) en Blade

Una casilla sin marcar no envía nada, así que después de una petición fallida la ausencia del nombre no basta para saber si la persona vació el
control o si envió otro formulario de la página. Con un `name`, y cuando no está deshabilitado, el control deja un comentario HTML (uno para todo el grupo), y
un `x-ispa::form` que envía con POST lo convierte en un input oculto `_ispa_fields[]` con el nombre en notación de puntos. Cuando `old()` no tiene ninguna clave para el
control, este está vacío solo si `old('_ispa_fields')` contiene su nombre en notación de puntos; en caso contrario, conserva el valor que dio la página. El servidor
puede ignorar ese campo. Un formulario GET y un `<form>` que la página escribe por sí misma no envían nada adicional; cuando falla un formulario de ese tipo, la existencia de cualquier dato de entrada
anterior significa que el control estaba en él.

## Capa expresiva

No hay capa expresiva: el aspecto sobrio es el único. El cambio de color de un chip es todo el movimiento.
