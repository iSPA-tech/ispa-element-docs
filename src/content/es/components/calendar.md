---
summary: "Una vista mensual de eventos. La cuadrícula tiene siempre seis filas, así que cambiar de mes nunca modifica su altura. En Blade, mes anterior, mes siguiente y hoy son enlaces, por lo que el mes funciona sin script."
keyboard:
  - "Cuando selectable está activo, en una fecha: mueve el foco un día hacia atrás o hacia delante"
  - "Cuando selectable está activo, en una fecha: mueve el foco una semana hacia atrás o hacia delante"
  - "Cuando selectable está activo, en una fecha: mueve el foco al primer o al último día de la semana"
  - "Cuando selectable está activo, en una fecha: muestra el mes anterior o el siguiente y mantiene el foco en el mismo día del mes"
  - "Cuando selectable está activo, en una fecha: la selecciona"
  - "En \"+N more\": muestra u oculta el resto de los eventos de ese día"
---
# Calendar

Un mes de eventos, para la agenda de una parroquia, una escuela o un equipo. Muestra eventos; no elige un rango de fechas
(eso lo hace `range-picker`).

- `month` tiene el formato `YYYY-MM`. Si se deja vacío, es el mes de `today`. Vue: `v-model:month`. El componente conserva su propio mes
  cuando la página no lo enlaza.
- `events` es una lista de `{ title, start, end?, href?, color? }`:
  - `start` es `YYYY-MM-DD`, seguido opcionalmente de `T` o un espacio y `HH:MM`. Las fechas se leen tal como están escritas: no hay
    conversión de zona horaria, porque el servidor ya entrega horas locales. El evento se sitúa en la parte de fecha de `start`.
  - `end` es el último día, incluido. Un evento cuyo `end` es posterior a su inicio se muestra en todos los días que abarca dentro de
    la cuadrícula. Un `end` que no es posterior al inicio se ignora.
  - Un evento sin título, o con un `start` que no es una fecha real, se descarta.
  - En un día: primero van los eventos de todo el día (sin hora), después se ordena por hora y luego por título.
  - `color` es un color hexadecimal para el punto. Cualquier otro valor da el color primario. El título siempre usa `text-ink`, así que
    el contraste nunca depende del color del evento.
- `weekStart` es el primer día de la semana, de 0 (domingo) a 6. Por defecto es 1, lunes, como en Vietnam.
- `today` fija "hoy" para un renderizado en el servidor y para las pruebas. Por defecto: la fecha real.
- `maxEvents` es el número de títulos que muestra una celda antes de "+N more" (3 por defecto). "+N more" es un botón con `aria-expanded` (en Blade, un
  `<details>` nativo, así que no necesita script): muestra debajo el resto del día. Solo un día abierto hace más alta su fila; otro mes empieza cerrado.
- `selectable` convierte las fechas en botones. `selected` es el día elegido (`YYYY-MM-DD`); Vue: `v-model:selected`.
- `monthParam` es solo de Blade: el parámetro de consulta que establecen mes anterior, mes siguiente y hoy. El adaptador de Vue no tiene URL.

## Tamaño estable

La cuadrícula es una `<table>` con seis filas de siete días, siempre, de modo que un mes de cuatro semanas y un mes de seis semanas tienen
la misma altura. Los días de fuera del mes aparecen atenuados y siguen mostrando sus eventos. A partir de `md`, una celda mide como mínimo
`min-h-36` y muestra los títulos (hay sitio para la fecha, tres títulos y "+N more", así que la altura es la misma de un mes al siguiente). Por debajo de `md`, una celda mide `h-12` y muestra solo la fecha y los puntos, y bajo la cuadrícula hay una lista de los días
del mes que tienen eventos, de modo que en un teléfono el mes se lee sin ningún toque.

## Marcado

- El título es el mes y el año en el idioma de la página (`Intl.DateTimeFormat` en Vue; la vista de Blade usa el formato
  traducido de Carbon). El `<caption>` lo repite, oculto visualmente.
- Las cabeceras de los días de la semana son `<th scope="col">` con el nombre corto como texto y el nombre completo en `abbr`.
- Con `selectable`, la tabla tiene `role="grid"`, las fechas son botones y hay una sola parada de tabulación en la cuadrícula (la
  fecha seleccionada; si no la hay, hoy; si no, el primer día del mes). Las teclas de flecha avanzan o retroceden un día o una semana, Home y End van al
  principio o al final de la semana, PageUp y PageDown cambian de mes, y Enter y Space seleccionan. Moverse más allá del mes mostrado
  cambia de mes y mantiene el foco en la fecha.
- Hoy tiene `aria-current="date"`. La fecha seleccionada tiene `aria-pressed="true"`.
- El título de un evento es un enlace cuando tiene un `href` seguro (`safeHref`: una dirección que ejecuta código, como `javascript:`, se descarta). Si no, es un botón cuando la página escucha `event-click`, y
  texto sin formato cuando no.
- Slots de Vue: `day` (con ámbito `{ date, events, inMonth, isToday }`) sustituye los eventos dentro de una celda; `header-extra` está
  en la cabecera, para un botón "New event". Blade no tiene el slot `day`; su slot `header-extra` funciona igual.

## Blade

`<x-ispa::calendar>` renderiza el mes completo en el servidor. `events` puede ser una Collection, y sus elementos, arrays, objetos o modelos; un objeto
de fecha se lee como su fecha y su hora, y, a medianoche, como una fecha de todo el día. Mes anterior, mes siguiente y hoy son enlaces normales que conservan los
demás parámetros de consulta y establecen `?month=YYYY-MM` (el nombre es `monthParam`), de modo que el mes funciona sin script. El
Alpine data `ispaCalendar` añade el teclado cuando `selectable` está activo y lanza los eventos del DOM `calendar-select`
(`detail.date`) y `calendar-month` (`detail.month`); `calendar-month` se puede cancelar para gestionar el cambio en la
página. Moverse con el teclado a un mes que no está en la cuadrícula carga ese mes a través del mismo enlace.

Los helpers del mes se comparten con Vue: la clase PHP `IspaTech\Element\Blade\CalendarMonth` y el módulo core leen
los mismos casos (`packages/contracts/fixtures/calendar.json`) y producen la misma cuadrícula y los mismos eventos para cada día.

## Capa expresiva

Ninguna. El mes cambia al instante; la fecha seleccionada solo cambia de color.
