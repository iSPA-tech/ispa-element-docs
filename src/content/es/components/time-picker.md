---
summary: "Campo para elegir una hora del día con columnas de horas, minutos y segundos, reloj de 12 o 24 horas y pasos configurables."
keyboard:
  - "En el campo: abre el panel y entra en él, en la hora elegida o en la primera hora habilitada"
  - "En el campo: confirma el texto escrito o abre el panel"
  - "Cierra el panel, descarta el borrador y el texto escrito y vuelve al campo. En el campo con el panel cerrado: descarta el texto escrito que no sea el valor"
  - "En el campo: cierra el panel y sale del campo. En el panel: va a la parada siguiente o anterior (cada columna, Now, OK); más allá de la última o de la primera, el panel se cierra y el foco continúa a partir del campo"
  - "En una columna: pasa a la opción anterior o siguiente"
  - "Pasa a la columna anterior o siguiente"
  - "En una columna: primera y última opción"
  - "Elige la opción que tiene el foco"
reduced:
  - "Aparece al instante"
---
# Time picker

Las columnas que se muestran dependen de `format`: `HH:mm` tiene horas y minutos, `HH:mm:ss`
añade los segundos, y `use12Hours` (o un token `A` o `a`) añade una columna de AM y PM.

## Borrador, confirmación y cancelación

El panel trabaja sobre un borrador: no se emite nada mientras se está haciendo la elección.

- **Confirmar.** Sin un botón **OK**, el clic que completa la elección (un día, o el segundo día de un rango) la confirma y cierra el panel. Con un botón **OK**, **OK** la confirma, y también Enter en el campo: toma un valor escrito válido y lo que se ha elegido en el panel abierto. Un ajuste predefinido es una elección completa y se confirma al instante. Un rango se confirma una sola vez, con sus dos extremos.
- **Cancelar.** Escape cierra el panel y descarta el borrador y el texto escrito; el campo vuelve a mostrar el valor confirmado y tiene el foco. Con el panel cerrado, Escape en el campo descarta el texto escrito de la misma forma. Nada más cancela: un control pensado para cancelar tiene que indicarlo expresamente.
- **Salir.** Salir del control con Tab, salir de su campo y una pulsación fuera son una misma cosa, se pulse lo que se pulse: un botón, otro campo o la página vacía. Una elección completa y válida se confirma, antes de que la pulsación haga su efecto, y el texto escrito se lee. La mitad de un par, o un valor que se rechaza, se queda en los campos, marcado como no válido, con el motivo. Un envío desde un script hace lo mismo. Moverse entre los dos campos de un rango conserva el borrador, y también un cambio a otra ventana.
- **Pantalla táctil.** Un dedo actúa cuando se levanta. Uno que desplaza la página no es una pulsación: el panel sigue abierto y la elección se queda como está.
- **Lo rechazado se rechaza en todas partes.** Un valor bloqueado se rechaza con **OK**, con Enter, al salir y en un envío por igual, tanto si se ha escrito como si se ha elegido.
- **Clear** confirma un valor vacío al instante. `change` se dispara una vez por cada confirmación y nunca por un borrador cancelado.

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

Un valor sin fecha, como `02:30`, no tiene cambio de horario: se envía tal como se muestra todos los días del año. Un `Date` o un valor dayjs tiene un día, y una hora que ese día se salta se rechaza.

Como en el [selector de fecha](date-picker.md#texto-no-aceptado): el modelo conserva la última hora aceptada, el formulario no se envía y `textError` avisa a una página sin formulario. Una hora escrita conserva el día del valor; sin valor, es de hoy.

## Flutter

`showIspaTimePicker` abre las ruedas desde cualquier cosa que se pueda pulsar y devuelve la hora que OK confirma, o null
cuando se cerró.

## Capa expresiva

El panel surge desde el campo y adopta la superficie esmerilada bajo los atributos opcionales.
