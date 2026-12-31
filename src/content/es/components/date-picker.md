---
summary: "Campo que permite elegir un día, una semana, un mes, un trimestre o un año en un calendario, con escritura, ajustes predefinidos y hora opcional."
keyboard:
  - "En el campo: abre el panel y entra en él, en el día elegido o en el primer día habilitado"
  - "En el campo: confirma el texto escrito o abre el panel"
  - "Cierra el panel, descarta el borrador y el texto escrito y vuelve al campo. En el campo con el panel cerrado: descarta el texto escrito que no sea el valor"
  - "En el campo: cierra el panel y sale del campo. En el panel: va a la parada siguiente o anterior (los ajustes predefinidos, los botones de la cabecera, la cuadrícula, cada columna de hora, los botones del pie); más allá de la última o de la primera, el panel se cierra y el foco continúa a partir del campo"
  - "Se mueve un día"
  - "Se mueve una semana"
  - "Se mueve un mes, o un año con Shift"
  - "Va al inicio y al final de la semana"
  - "Elige el día que tiene el foco; un día deshabilitado no se puede elegir; en un botón del panel: lo pulsa"
  - "Cuadrículas de mes, trimestre y año: se mueve una celda, o tres con arriba y abajo"
reduced:
  - "Aparece al instante"
  - "Cambia al instante"
---
# Date picker

Un campo en el que se puede escribir y, debajo, un panel con un calendario. El panel lo coloca la
misma capa flotante que la de un select, así que se voltea y se desplaza dentro del viewport y sigue los atributos de la capa expresiva.

## Valor

- Un valor **dayjs** se devuelve como dayjs. Una **cadena** se devuelve como una cadena escrita con `valueFormat`. Un `Date`
  se devuelve como `Date`. Cuando todavía no hay valor, con `valueFormat` establecido se obtiene una cadena y, si no, un valor dayjs. `dayjs` es una dependencia peer opcional: solo se carga cuando se necesita un valor dayjs.
- `format` es lo que muestra el campo (`YYYY-MM-DD`, con hora `YYYY-MM-DD HH:mm:ss`, `YYYY-MM` para `month`,
  `YYYY-[Q]Q` para `quarter`, `YYYY` para `year`, `GGGG-[W]WW` para `week`). Tokens: `YYYY YY MM M DD D HH H hh h mm m ss s A a Q WW W GGGG` y `[text]`.
  Los nombres de mes (`MMMM`, `MMM`) se vuelven a leer tal como los escribe el campo, en la configuración regional del plugin y en mayúsculas o minúsculas. Las semanas se muestran, pero no se pueden escribir: en ese caso, el campo indica que se use el calendario. `GGGG` es el año al que pertenece una semana ISO: la semana del 2025-12-29 es `2026-W01`.
- `inputFormats` enumera otros formatos que una persona puede escribir: `['D/M/YYYY', 'YYYYMMDD']` junto a un `format` de `D MMM YYYY`. Consulta "Otros formatos para escribir".
- Un valor `week`, `month`, `quarter` o `year` es el primer día de ese periodo.
- Al elegir un día se conserva la hora del valor actual, o medianoche cuando no hay ninguno.

## Borrador, confirmación y cancelación

El panel trabaja sobre un borrador: no se emite nada mientras se está haciendo la elección.

- **Confirmar.** Sin un botón **OK**, el clic que completa la elección (un día, o el segundo día de un rango) la confirma y cierra el panel. Con un botón **OK**, **OK** la confirma, y también Enter en el campo: toma un valor escrito válido y lo que se ha elegido en el panel abierto. Un ajuste predefinido es una elección completa y se confirma al instante. Un rango se confirma una sola vez, con sus dos extremos.
- **Cancelar.** Escape cierra el panel y descarta el borrador y el texto escrito; el campo vuelve a mostrar el valor confirmado y tiene el foco. Con el panel cerrado, Escape en el campo descarta el texto escrito de la misma forma. Nada más cancela: un control pensado para cancelar tiene que indicarlo expresamente.
- **Salir.** Salir del control con Tab, salir de su campo y una pulsación fuera son una misma cosa, se pulse lo que se pulse: un botón, otro campo o la página vacía. Una elección completa y válida se confirma, antes de que la pulsación haga su efecto, y el texto escrito se lee. La mitad de un par, o un valor que se rechaza, se queda en los campos, marcado como no válido, con el motivo. Un envío desde un script hace lo mismo. Moverse entre los dos campos de un rango conserva el borrador, y también un cambio a otra ventana.
- **Pantalla táctil.** Un dedo actúa cuando se levanta. Uno que desplaza la página no es una pulsación: el panel sigue abierto y la elección se queda como está.
- **Lo rechazado se rechaza en todas partes.** Un valor bloqueado se rechaza con **OK**, con Enter, al salir y en un envío por igual, tanto si se ha escrito como si se ha elegido.
- **Clear** confirma un valor vacío al instante. `change` se dispara una vez por cada confirmación y nunca por un borrador cancelado.

## Panel

- La cabecera tiene botones para el año y el mes anteriores y siguientes, y uno para el mes y otro para el año: estos
  abren la cuadrícula de meses y la de años. Su nombre es lo que muestran, y `title` dice lo que hacen. Si se activan con el foco del teclado, el foco pasa a esa cuadrícula. Un selector `month`, `quarter` o `year` empieza en esa cuadrícula.
- Los nombres de los meses y de los días de la semana, y el primer día de la semana, proceden de `Intl` y del `locale` del plugin.
- `disabledDate(current)` recibe un valor dayjs (un `Date` cuando dayjs no está cargado). Un día deshabilitado lleva
  `aria-disabled` y no se puede elegir; el teclado sí puede llegar a él.
- En HTML, Astro y Svelte, una fecha fuera de los `min` y `max` del input nativo se rechaza de la misma forma, también si se escribe, y también con `novalidate`.
- `showTime` (o `{ format, use12Hours, hourStep, minuteStep, secondStep }`) añade columnas de horas, minutos y segundos.
  El valor se confirma con **OK**; sin `showTime`, elegir un día lo confirma y cierra el panel.
- `presets`: `[{ label, value }]`; un clic establece el valor. Después de la cuadrícula hay un botón **Today**.
- Escritura: Enter o salir del campo leen el texto con `format`; un texto que no encaja, una hora que no existe (`10:75`)
  o un día deshabilitado se quedan en el campo, marcado como no válido, con el motivo debajo. El texto escrito con el panel abierto se lee de la misma forma cuando Tab o una pulsación fuera cierran el panel.
  Un texto que puede corresponder a dos fechas distintas se rechaza, no se adivina.

## Otros formatos para escribir

Un campo que muestra `31 Dec 2026` es agradable de leer y lento de escribir. `inputFormats` indica qué otras formas de escribir una fecha acepta el campo, en Vue, React y Blade. Está vacío de forma predeterminada, y entonces solo se lee `format`.

- El campo muestra `format` y el valor tiene `valueFormat`, sea lo que sea lo que se escribió: `31/12/2026` pasa a ser `31 Dec 2026` cuando se lee el texto. Un texto pegado se lee igual que uno escrito.
- `format` va primero. Solo un texto que no encaja en él se lee con los demás.
- **No se adivina nada.** El orden del día y el mes viene del formato que escribió la página, nunca del idioma de la página o del navegador. Cuando dos de los formatos leen dos fechas distintas, como hacen `D/M/YYYY` y `M/D/YYYY` con `01/02/2027`, el texto se rechaza. `31/12/2026` solo encaja en uno de ellos y se acepta.
- Un día que no existe (`29/2/2027`), una fecha a medias y un día bloqueado se rechazan como se explica abajo, y el mensaje nombra `format`.
- Un formato sin hora, en un selector con `showTime`, conserva la hora del valor, como un día elegido en el panel; sin un valor, la hora es 00:00.
- Las fechas son días del calendario del navegador. No se lee ni se convierte ninguna zona horaria.
- `D` y `M` admiten uno o dos dígitos; `DD` y `MM`, siempre dos. `YY` es un año de 2000 a 2099.
- Un selector `week` no los usa: la semana se elige en el calendario.
- Blade: sin JavaScript, el formulario envía el texto tal como se escribió, así que un servidor que quiera aceptarlo también tiene que leer estos formatos.

## Texto no aceptado

Esto se cumple en todos los paquetes web. Mientras una persona escribe, no se comprueba nada. El texto se lee al pulsar Enter, al salir del campo, con una pulsación fuera, con **OK**, y con un envío, o un `validate()` de un `IForm` (Vue), que se produzca sin que antes se haya salido de ningún campo.
Una tecla que pertenece a un método de entrada (Telex vietnamita, pinyin) no lee nada ni cierra nada.
Se rechaza lo que no encaja ni con `format` ni con ninguno de los `inputFormats`, un día que no existe (`31/02/2027`) y un día que `disabledDate` bloquea:

- El texto se queda en el campo, que se marca como no válido, con el motivo debajo. No se adivina nada. El rechazo termina cuando el texto se corrige o se vacía, cuando Escape lo descarta, cuando se elige un valor en el panel, cuando la página escribe otro valor y con un reset. El texto que una persona todavía está escribiendo también desaparece cuando la página deshabilita el selector: el campo muestra entonces el valor que se envía.
- Lo que `format` no muestra se toma del valor: `6 May` escrito en `D MMM` conserva el año, y el texto de una hora conserva su día. Sin un valor, se toma el de hoy. Un día no necesita una hora en su texto, así que un día nuevo tiene la hora 00:00.
- **El modelo conserva el último valor aceptado** y no se emite nada por el texto, así que ningún código de la página se encuentra con un `null` que nadie ha elegido. Quien envíe los datos tiene que saber que el campo muestra otra cosa:
- **En un elemento con nombre de un `IForm` (Vue)**, el formulario consulta al campo. Un envío produce `finishFailed` con el elemento y el motivo en `errorFields`, en lugar de lo que sus reglas digan sobre el valor anterior, y da el foco al campo; `validate()` se rechaza de la misma manera. `clearValidate()` quita el mensaje, pero no el texto, que vuelve a rechazarse en el siguiente envío. El evento `submit` del formulario sigue llegando primero: envía los datos en `finish`.
- **En un elemento sin nombre, o fuera de cualquier elemento (Vue)**, el propio selector detiene el envío del `IForm`, sin `finishFailed`. `validate()` de todo el formulario también se rechaza, con `name: []` para ese selector; `validate(names)` no lo consulta.
- **En cualquier otro formulario, y en todos los formularios de los demás paquetes**, el input tiene el motivo como validez personalizada (custom validity), así que el navegador detiene el envío, y `checkValidity()` y `validationMessage` informan a un script. Un envío que un script provoca mientras todavía se está escribiendo el texto también se detiene, incluso con `novalidate` en el formulario. Cuando ese texto es una fecha nueva, o una elección que **OK** no ha confirmado, Vue, y Blade con `x-model`, detienen el envío una vez y lo vuelven a realizar, con el mismo botón, después de que la página se haya renderizado, para que un input oculto tenga la fecha nueva. El manejador propio de la página solo recibe el segundo envío; un listener en la fase de captura, en el formulario o por encima de él, recibe los dos, y el primero tiene el valor anterior. El envío no se vuelve a realizar cuando el selector se reemplaza al cambiar su valor, como ocurre con un `:key` construido a partir del valor. Un botón con `formnovalidate` omite esta comprobación y envía el formulario tal como está; su evento `submit` sigue llegando, así que un manejador de la página puede detenerlo. `form.submit()` en un script no genera ningún evento, y nada puede detenerlo. En los dos casos, el servidor tiene que comprobar la fecha.
- **Un selector que desaparece se lleva consigo el rechazo**, como en un asistente que quita sus pasos con `v-if`: el modelo conserva el valor anterior, y `textError` da una cadena vacía. Llama a `validate()` antes de cambiar de paso. `KeepAlive` conserva el rechazo, pero nadie lo ve: un envío se detiene y `textError` vuelve a dar el motivo.
- **El valor anterior no está en los datos del formulario** mientras HTML, Astro, Svelte, Alpine y Blade rechazan un texto: los inputs nativos pierden su `name`, y los inputs ocultos de Blade se deshabilitan, hasta que el rechazo termina. Un selector de React con un `name` envía el texto que muestra, nunca el anterior, y una página que envía su propio estado lo hace desde `onSubmit`, que no se ejecuta.
- **Sin un formulario**, `textError` da el motivo cuando se rechaza un texto, y una cadena vacía cuando el rechazo termina. Guarda solo mientras esté vacía. Es `onTextError` en React, `ontexterror` en Svelte, el evento `ispa:text-error` de la etiqueta HTML en HTML y Astro, y `text-error` de la raíz en Alpine y Blade, ambos con el motivo en `detail`.
- **Una página que establece su propia validez personalizada** en el input la conserva: un selector solo quita lo que él ha puesto.
- **El texto que el servidor ha devuelto** (Blade, `old()`) y que no es una fecha es texto escrito: se queda, y el formulario no se envía con un valor vacío en su lugar.
- Un selector que la página deshabilita no interviene, ni tampoco uno cuyos campos deshabilita un `<fieldset>` deshabilitado de la página. Un `IForm` que está él mismo `disabled` sigue consultando a sus selectores, porque un formulario se deshabilita mientras se guarda.
- **Un selector que está oculto** y conserva un texto rechazado sigue deteniendo el envío, como hace un control no válido del navegador. Su motivo se muestra allí donde se muestra el selector, así que vuelve a mostrar esa parte, deshabilítala con un `<fieldset>` o quítala con `v-if`.

## El foco en el panel

La cuadrícula es una parada y cada columna de hora es otra: las teclas de flecha mueven el foco dentro de ellas. Tab y Shift+Tab lo mueven entre las paradas, así que un valor
que necesita **OK** se puede elegir y confirmar solo con el teclado. El panel no mantiene el foco dentro: Tab más allá de la última parada lo cierra y el foco continúa
a partir del campo.

## Blade

`model-value` es una cadena en `value-format`, o un objeto de fecha (un cast de fecha de Eloquent).

## Ancho del panel

El panel tiene el ancho de un calendario (unos 17rem) y se mantiene dentro del viewport, así que cabe en una pantalla de 320px.

## Flutter

`showIspaDatePicker` abre el calendario desde cualquier cosa que se pueda pulsar, como una fila de una lista, y devuelve el
día elegido, o null cuando se cerró.

Un valor en UTC da una respuesta en UTC, con el día y la hora que se mostraban; pasa `value.toLocal()` para mostrar la hora de la persona. Hoy es el día de la persona.

## Capa expresiva

El panel surge desde el campo y adopta la superficie esmerilada bajo los atributos opcionales; sin ellos no cambia nada.
