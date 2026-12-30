---
summary: "Campo para elegir una hora del día con columnas de horas, minutos y segundos, reloj de 12 o 24 horas e intervalos de paso."
keyboard:
  - "en el campo: abre el panel y entra en él, en el día elegido o en el primero habilitado"
  - "en el campo: confirma el texto escrito o abre el panel"
  - "cierra el panel, descarta el borrador y el texto escrito y vuelve al campo. En Vue, en el campo con el panel cerrado: descarta el texto escrito que no sea el valor"
  - "en el campo: cierra el panel y sigue adelante. En el panel: va a la parada siguiente o anterior (cada columna, Now, OK); más allá de la última o de la primera, el panel se cierra y el foco sigue desde el campo"
  - "en una columna: pasa a la opción anterior o siguiente"
  - "pasa a la columna anterior o siguiente"
  - "en una columna: primera y última opción"
  - "elige la opción que tiene el foco"
reduced:
  - "aparece al instante"
---
# Time picker

Las columnas que se muestran dependen de `format`: `HH:mm` tiene horas y minutos, `HH:mm:ss`
añade los segundos, y `use12Hours` (o un token `A` o `a`) añade una columna de AM y PM.

## Borrador, confirmación y cancelación

El panel trabaja sobre un borrador: no se emite nada mientras se está haciendo la elección.

- **Confirmar.** Sin un botón **OK**, el clic que completa la elección (un día, o el segundo día de un rango) la confirma y cierra el panel. Con un botón **OK**, la confirma **OK**, y también Enter en el campo con un valor escrito válido. Un ajuste predefinido es una elección completa y se confirma al instante. Un rango se confirma una sola vez, con sus dos extremos.
- **Cancelar.** Escape cierra el panel y descarta el borrador y el texto escrito; el campo vuelve a mostrar el valor confirmado y tiene el foco. Con el panel cerrado, Escape en el campo descarta el texto escrito del mismo modo. Una pulsación fuera cierra el panel y descarta lo que solo se había elegido en él. En React, HTML, Astro, Svelte y Blade, Escape con el panel cerrado no hace nada.
- **Texto escrito.** Una pulsación fuera no cancela el texto escrito: se lee, igual que cuando se sale del campo. Una persona que escribe una fecha y pulsa un botón de envío no la ha cancelado.
- **Salir.** Salir del control con Tab, o abandonar su campo, confirma un borrador completo y válido. Pasar de uno de los dos campos de un rango al otro conserva el borrador.
- **Clear** confirma al instante un valor vacío. `change` se dispara una vez por cada confirmación y nunca por un borrador cancelado.

## Valor

- Un valor dayjs se devuelve como dayjs, una cadena con `valueFormat` como cadena (`'18:30'`) y un `Date` como `Date`. Sin
  valor, si `valueFormat` está definido se obtiene una cadena y, en caso contrario, un valor dayjs de hoy a esa hora.
- Un valor de tipo cadena sin `valueFormat` se lee y se escribe con `format`.
- Elegir en una columna cambia el borrador; **OK** lo confirma y cierra el panel. **Now** establece la hora actual, ajustada hacia atrás según los pasos.
- `hourStep`, `minuteStep` y `secondStep` ocultan las opciones que quedan entre los pasos.

## Teclado

Desde el campo se entra en las columnas con ArrowDown; ArrowLeft y ArrowRight cambian de columna, y las flechas arriba y abajo se mueven dentro de ella.
Tab y Shift+Tab van de columna en columna y después a **Now** y **OK**, así que una hora se puede confirmar solo con el teclado; Tab más allá de la última
parada cierra el panel y sigue desde el campo. Un valor que cae entre los pasos no selecciona nada en su columna, y la primera opción es la parada.

## Escritura

Enter o salir del campo lee el texto con `format`; el texto que no encaja o una hora que no existe (`10:75`) se queda en el campo,
marcado como no válido, con `ispa.timepicker.invalid` debajo. El texto escrito mientras el panel está abierto se lee del mismo modo cuando Tab o una pulsación fuera cierran el panel.

## Texto no aceptado

Como en el [selector de fecha](date-picker.md#texto-no-aceptado): el modelo conserva la última hora aceptada, el formulario no se envía y `textError` avisa a una página sin formulario. Una hora escrita conserva el día del valor; sin valor, es de hoy.

## Flutter

`showIspaTimePicker` abre las ruedas desde cualquier cosa que se pueda pulsar y devuelve la hora que OK confirma, o null
cuando se cerró.

## Capa expresiva

El panel aparece desde el campo con un efecto de rebote y adopta la superficie esmerilada cuando se activan los interruptores opcionales.
