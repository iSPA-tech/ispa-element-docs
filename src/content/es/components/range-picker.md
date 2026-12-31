---
summary: "Par de campos que permiten elegir un día de inicio y un día de fin en un solo calendario, con escritura, ajustes predefinidos y hora opcional."
keyboard:
  - "En el campo: abre el panel y entra en él, en el día elegido o en el primer día habilitado"
  - "En el campo: confirma el texto escrito o abre el panel"
  - "Cierra el panel, descarta el borrador y el texto escrito y vuelve al campo. En el campo con el panel cerrado: descarta el texto escrito que no sea el valor"
  - "En el campo: cierra el panel y sale del campo. En el panel: va a la parada siguiente o anterior (los ajustes predefinidos, los botones de la cabecera, la cuadrícula, cada columna de hora, los botones del pie); más allá de la última o de la primera, el panel se cierra y el foco continúa a partir del campo"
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
  otro sigue faltando se queda en su campo y todavía no es un valor: no se emite ni se envía nada hasta que se conoce el otro extremo. Cuando el foco sale del control, el extremo que falta se marca con `ispa.rangepicker.incomplete`.
  Un extremo escrito que queda desordenado respecto a un extremo que no se ha cambiado espera en su campo hasta que se escribe el otro extremo o el foco sale del control.
- El texto que no encaja ni con `format` ni con ninguno de los `inputFormats`, o que es un día deshabilitado, se queda en su campo, marcado como no válido, con el motivo debajo. `inputFormats` funciona para los dos extremos como en el [selector de fecha](date-picker.md).
- Con `showTime`, el rango se confirma con **OK** una vez que ambos extremos tienen un día y una hora.

## Borrador, confirmación y cancelación

El panel trabaja sobre un borrador: no se emite nada mientras se está haciendo la elección.

- **Confirmar.** Sin un botón **OK**, el clic que completa la elección (un día, o el segundo día de un rango) la confirma y cierra el panel. Con un botón **OK**, **OK** la confirma, y también Enter en el campo: toma un valor escrito válido y lo que se ha elegido en el panel abierto. Un ajuste predefinido es una elección completa y se confirma al instante. Un rango se confirma una sola vez, con sus dos extremos.
- **Cancelar.** Escape cierra el panel y descarta el borrador y el texto escrito; el campo vuelve a mostrar el valor confirmado y tiene el foco. Con el panel cerrado, Escape en el campo descarta el texto escrito de la misma forma. Nada más cancela: un control pensado para cancelar tiene que indicarlo expresamente.
- **Salir.** Salir del control con Tab, salir de su campo y una pulsación fuera son una misma cosa, se pulse lo que se pulse: un botón, otro campo o la página vacía. Una elección completa y válida se confirma, antes de que la pulsación haga su efecto, y el texto escrito se lee. La mitad de un par, o un valor que se rechaza, se queda en los campos, marcado como no válido, con el motivo. Un envío desde un script hace lo mismo. Moverse entre los dos campos de un rango conserva el borrador, y también un cambio a otra ventana.
- **Pantalla táctil.** Un dedo actúa cuando se levanta. Uno que desplaza la página no es una pulsación: el panel sigue abierto y la elección se queda como está.
- **Lo rechazado se rechaza en todas partes.** Un valor bloqueado se rechaza con **OK**, con Enter, al salir y en un envío por igual, tanto si se ha escrito como si se ha elegido.
- **Clear** confirma un valor vacío al instante. `change` se dispara una vez por cada confirmación y nunca por un borrador cancelado.

## Texto no aceptado

Como en el [selector de fecha](date-picker.md#texto-no-aceptado), para cada extremo. Un extremo cuyo texto se ha rechazado, o uno que falta junto a otro escrito, detiene el envío y recibe el foco.
El valor anterior de un extremo rechazado no se usa: un nuevo inicio no se confirma con él.

- Vaciar un extremo no recupera su fecha: ese extremo falta (`ispa.rangepicker.incomplete`) hasta que se introduce, hasta que se vacían los dos o hasta que Escape lo descarta. Vaciar los dos borra el rango o, con `allow-clear` desactivado, lo recupera.
- Un extremo que la página ha deshabilitado (`:disabled="[false, true]"`) y que está vacío no cuenta como faltante: el par se confirma con `null` en su lugar.
- La página fija el valor de un extremo que ha deshabilitado, y lo mismo hace `readonly` en un input nativo en HTML, Astro y Svelte. Una elección para el otro extremo no lo borra, el panel no pasa a él y los dos no se intercambian: un orden incorrecto se rechaza (`ispa.timepicker.end_before_start`).
- Un envío, o un `validate()` de un `IForm` (Vue), mientras el panel está abierto tiene en cuenta lo que muestran los campos: un par elegido se envía, y un nuevo inicio sin fin se rechaza. Esto incluye una elección que **OK** no ha confirmado. Un extremo que falta y que se vuelve a abrir muestra el mes del otro.
- HTML, Astro y Svelte tienen pares con un extremo abierto: dos inputs nativos, de los cuales uno puede estar vacío. Allí, un par que se ha escrito o vaciado hasta quedar con un solo extremo, o que se ha confirmado con **OK**, es un valor. Media elección en el panel no lo es, y detiene el envío.

## Capa expresiva

Igual que en el selector de fecha.
