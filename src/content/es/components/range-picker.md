---
summary: "Par de campos que permiten elegir un día de inicio y un día de fin en un solo calendario, con escritura, ajustes predefinidos y hora opcional."
keyboard:
  - "En el campo: abre el panel y entra en él, en el día elegido o en el primer día habilitado"
  - "En el campo: confirma el texto escrito o abre el panel"
  - "Cierra el panel, descarta el borrador y el texto escrito y vuelve al campo. En Vue, en el campo con el panel cerrado: descarta el texto escrito que no sea el valor"
  - "En el campo: cierra el panel y pasa al control siguiente. En el panel: va a la parada siguiente o anterior (los ajustes predefinidos, los botones de la cabecera, la cuadrícula, cada columna de hora, los botones del pie); más allá de la última o de la primera, el panel se cierra y el foco continúa a partir del campo"
  - "Se mueve un día"
  - "Se mueve una semana"
  - "Se mueve un mes, o un año con Shift"
  - "Va al inicio y al final de la semana"
  - "Elige el día que tiene el foco; un día deshabilitado no se puede elegir"
reduced:
  - "Aparece al instante"
  - "Cambia al instante"
---
# Range picker

Comparte el calendario del selector de fecha, con estas diferencias.

- El valor es `[start, end]`, en los mismos tipos que el selector de fecha (dayjs, cadena con `valueFormat`, `Date`).
- Elegir el primer día establece el inicio y pasa al fin; elegir el segundo confirma. Si el segundo día es
  anterior al primero, los dos se intercambian, así que el inicio nunca queda después del fin. Con un rango vacío se puede elegir primero el fin; se conserva cuando después se elige el inicio.
- Los días entre el inicio y el día que está bajo el puntero o tiene el foco se muestran como el rango mientras el fin está abierto.
- Se muestra un solo calendario, no dos uno al lado del otro: cabe en un teléfono, y los botones de mes y año llegan a cualquier mes.
  Los rangos rápidos se establecen con `presets`.
- Se puede escribir en cada campo; enfocar el otro campo cambia el extremo que se establecerá con el próximo día que se elija. El texto se lee con Enter y cuando se sale del campo, también mientras el panel está abierto. Un extremo escrito mientras el
  otro sigue faltando se queda en su campo y todavía no es un valor: no se emite ni se envía nada hasta que se conoce el otro extremo. Cuando el foco sale del control, Vue marca el extremo que falta con `ispa.rangepicker.incomplete`.
  Un extremo escrito que queda desordenado respecto a un extremo que no se ha cambiado espera en su campo hasta que se escribe el otro extremo o el foco sale del control.
- El texto que no encaja con el formato o que es un día deshabilitado se queda en su campo, marcado como no válido, con el motivo debajo.
- Con `showTime`, el rango se confirma con **OK** una vez que ambos extremos tienen un día y una hora.

## Borrador, confirmación y cancelación

El panel trabaja sobre un borrador: no se emite nada mientras se está haciendo la elección.

- **Confirmar.** Sin un botón **OK**, el clic que completa la elección (un día, o el segundo día de un rango) la confirma y cierra el panel. Con un botón **OK**, **OK** la confirma, y también Enter en el campo con un valor escrito válido. Un ajuste predefinido es una elección completa y se confirma al instante. Un rango se confirma una sola vez, con sus dos extremos.
- **Cancelar.** Escape cierra el panel y descarta el borrador y el texto escrito; el campo vuelve a mostrar el valor confirmado y tiene el foco. Con el panel cerrado, Escape en el campo descarta el texto escrito de la misma forma. Una pulsación fuera cierra el panel y descarta lo que solo se había elegido en él. En React, HTML, Astro, Svelte y Blade, Escape con el panel cerrado no hace nada.
- **Texto escrito.** Una pulsación fuera no cancela el texto escrito: se lee, como cuando se sale del campo. Una persona que escribe una fecha y pulsa un botón de envío no la ha cancelado.
- **Salir.** Salir del control con Tab, o salir de su campo, confirma un borrador completo y válido. Moverse entre los dos campos de un rango conserva el borrador.
- **Clear** confirma un valor vacío al instante. `change` se dispara una vez por cada confirmación y nunca por un borrador cancelado.

## Texto no aceptado

Como en el [selector de fecha](date-picker.md#texto-no-aceptado), para cada extremo. Un extremo cuyo texto se ha rechazado, o uno que falta junto a otro escrito, detiene el envío y recibe el foco.
El valor anterior de un extremo rechazado no se usa: un nuevo inicio no se confirma con él.

- Vaciar un extremo no recupera su fecha: ese extremo falta (`ispa.rangepicker.incomplete`) hasta que se introduce, hasta que se vacían los dos o hasta que Escape lo descarta. Vaciar los dos borra el rango o, con `allow-clear` desactivado, lo recupera.
- Un extremo que la página ha deshabilitado (`:disabled="[false, true]"`) y que está vacío no cuenta como faltante: el par se confirma con `null` en su lugar.
- Un envío o un `validate()` mientras el panel está abierto tiene en cuenta lo que muestran los campos: un par elegido se envía, y un nuevo inicio sin fin se rechaza. Una pulsación fuera cierra primero el panel y descarta lo que solo se había elegido en él.

## Capa expresiva

Igual que en el selector de fecha.
