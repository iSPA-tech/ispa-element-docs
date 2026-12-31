---
summary: "Par de campos que permiten elegir una hora de inicio y una hora de fin, con las columnas del selector de hora."
keyboard:
  - "En el campo: abre el panel y entra en él, en la hora elegida o en la primera hora habilitada"
  - "En el campo: confirma el texto escrito o abre el panel"
  - "Cierra el panel, descarta el borrador y el texto escrito y vuelve al campo. En el campo con el panel cerrado: descarta el texto escrito que no sea el valor"
  - "En el campo: cierra el panel y sale del campo. En el panel: va a la parada siguiente o anterior (cada columna, OK); más allá de la última o de la primera, el panel se cierra y el foco continúa a partir del campo"
  - "En una columna: pasa a la opción anterior o siguiente"
  - "Pasa a la columna anterior o siguiente"
  - "Elige la opción que tiene el foco"
reduced:
  - "Aparece al instante"
---
# Time range picker

Es el selector de hora por duplicado.

- El valor es `[start, end]`, en los mismos tipos que el selector de hora.
- **OK** confirma el inicio y pasa al fin; **OK** en el fin confirma el par. Con el teclado, **OK** en el inicio mueve el foco a las columnas del fin. En el inicio, el botón dice **Next**.
- Se puede escribir en cada campo. El texto se lee con Enter y cuando se sale del campo, también mientras el panel está abierto. Un extremo escrito mientras el
  otro sigue faltando se queda en su campo y todavía no es un valor: no se emite ni se envía nada hasta que se conoce el otro extremo.
- El texto que no encaja con el formato se queda en su campo, marcado como no válido, con `ispa.timepicker.invalid` debajo.
- Un fin anterior al inicio es un rango no válido: las dos horas se quedan como se introdujeron, el fin se marca como no válido con `ispa.timepicker.end_before_start` debajo del campo, **OK** en el fin está deshabilitado y no se emite nada, ni escrito ni elegido. Las horas iguales son válidas. Un valor enlazado en ese orden se marca de la misma forma.
- `autoSwap`, en cambio, intercambia las dos horas, y la línea que hay después del campo de fin dice "Swapped".
- `allowOvernight` conserva las dos horas como se introdujeron, y la línea dice "Next day". Tiene prioridad sobre `autoSwap`.
- Un extremo escrito que queda desordenado respecto a un extremo que no se ha cambiado espera en su campo, y no se emite nada, hasta que se escribe el otro extremo o el foco sale del control. Entonces `autoSwap` decide si el par se intercambia o se rechaza. Escape en el panel abierto lo descarta. Con `allowOvernight` nada queda en espera.

## Borrador, confirmación y cancelación

El panel trabaja sobre un borrador: no se emite nada mientras se está haciendo la elección.

- **Confirmar.** Sin un botón **OK**, el clic que completa la elección (un día, o el segundo día de un rango) la confirma y cierra el panel. Con un botón **OK**, **OK** la confirma, y también Enter en el campo: toma un valor escrito válido y lo que se ha elegido en el panel abierto. Un ajuste predefinido es una elección completa y se confirma al instante. Un rango se confirma una sola vez, con sus dos extremos.
- **Cancelar.** Escape cierra el panel y descarta el borrador y el texto escrito; el campo vuelve a mostrar el valor confirmado y tiene el foco. Con el panel cerrado, Escape en el campo descarta el texto escrito de la misma forma. Nada más cancela: un control pensado para cancelar tiene que indicarlo expresamente.
- **Salir.** Salir del control con Tab, salir de su campo y una pulsación fuera son una misma cosa, se pulse lo que se pulse: un botón, otro campo o la página vacía. Una elección completa y válida se confirma, antes de que la pulsación haga su efecto, y el texto escrito se lee. La mitad de un par, o un valor que se rechaza, se queda en los campos, marcado como no válido, con el motivo. Un envío desde un script hace lo mismo. Moverse entre los dos campos de un rango conserva el borrador, y también un cambio a otra ventana.
- **Pantalla táctil.** Un dedo actúa cuando se levanta. Uno que desplaza la página no es una pulsación: el panel sigue abierto y la elección se queda como está.
- **Lo rechazado se rechaza en todas partes.** Un valor bloqueado se rechaza con **OK**, con Enter, al salir y en un envío por igual, tanto si se ha escrito como si se ha elegido.
- **Clear** confirma un valor vacío al instante. `change` se dispara una vez por cada confirmación y nunca por un borrador cancelado.

## Texto no aceptado

Como en el [selector de fecha](date-picker.md#texto-no-aceptado), para cada extremo. Un texto rechazado, un extremo que falta junto a otro escrito (`ispa.timepicker.incomplete`) y un fin escrito anterior al inicio detienen el envío.
Un valor enlazado en ese orden solo se marca: es el valor, y se envía, en todos los paquetes web, hasta que una persona lo cambia.

Un extremo vaciado, un extremo que la página ha deshabilitado (conserva su valor, así que `autoSwap` no lo intercambia) y un envío mientras el panel está abierto funcionan como en el [selector de rango](range-picker.md#texto-no-aceptado).

## Capa expresiva

Igual que en el selector de hora.
