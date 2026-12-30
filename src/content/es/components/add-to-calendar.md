---
summary: "Botón que abre un pequeño menú de enlaces para añadir un evento a Google Calendar, Outlook.com o cualquier aplicación de calendario mediante un archivo .ics, sin ninguna petición a terceros hasta que el visitante elige."
keyboard:
  - "En el botón: abre el menú y mueve el foco al primer enlace"
  - "En el menú: pasa al enlace siguiente o anterior"
  - "En el menú: pasa al primer o al último enlace"
  - "Cierra el menú y devuelve el foco al botón"
  - "Cierra el menú y pasa al control siguiente"
reduced:
  - "Aparece al instante"
---
# Add to calendar

Para la hora de una misa, una reunión o un evento. El componente solo construye enlaces: no se carga ningún script ni SDK
de un servicio de calendario, y no se envía nada a ninguno hasta que el visitante abre un enlace.

- `title` (obligatorio) y `start` (obligatorio) describen el evento. `start` es una cadena ISO:
  - con un desfase o `Z` (`2026-12-24T23:30:00+07:00`) es un momento fijo, escrito en UTC (`20261224T163000Z`);
  - sin desfase (`2026-12-24T23:30:00`) es una hora local flotante: el calendario la muestra a esa misma hora del reloj
    dondequiera que esté el visitante;
  - una fecha sola (`2026-12-24`) es un evento de todo el día.
- `end` admite las mismas formas. Si se omite, o si no es posterior al inicio, el evento dura una hora. Con un momento fijo,
  un final sin desfase se lee con el desfase del inicio. En un evento de todo el día, `end` es el último día (de forma
  predeterminada, el día de inicio); al calendario se le pasa el día siguiente, como exige el formato.
- `location` y `description` son texto sin formato. `url` se añade al final de la descripción en una línea propia.
- `repeat` es `none` (valor predeterminado), `daily`, `weekly`, `monthly` o `yearly`. `until` es el último día de la
  repetición, incluido (el final de ese día con el desfase del inicio).
- `label` es el nombre del botón; si falta, se usa el texto `ispa.add-to-calendar.label`. `variant` y `size` se pasan al
  botón.
- Si falta el título, o si `start` no es una fecha, no se renderiza nada.

## El menú

El botón abre el menú `dropdown` con hasta tres enlaces:

- **Google Calendar**: un enlace a la página "create event" (crear evento) con el evento ya rellenado, y con la regla cuando
  se repite. Se abre en una pestaña nueva con `rel="noopener"`.
- **Outlook.com**: lo mismo para Outlook.com, con `allday=true` en un evento de todo el día. Su enlace no permite
  repeticiones, así que este elemento no se muestra cuando `repeat` no es `none`.
- **Apple Calendar or other app (.ics)** (Apple Calendar u otra aplicación): un enlace `data:text/calendar` con el atributo
  `download` establecido en `filename` (de forma predeterminada, `event.ics`). Se construye a partir del evento, así que no
  necesita ningún servidor.

## El archivo .ics

Se escribe según la RFC 5545: las líneas terminan en CRLF; una línea se divide al llegar a 75 octetos (octetos, no
caracteres, así que el texto en vietnamita se divide antes, y un carácter de varios bytes nunca se parte); `\`, `;`, `,` y
los saltos de línea se escapan. `PRODID` es `-//iSPA//Element//EN`. `UID` es un hash del título y del inicio, con
`ispa-element` como dominio después de la arroba, así que el mismo evento conserva la misma identidad. `DTSTAMP` es el inicio en UTC (un inicio flotante se
escribe como si fuera UTC), así que el archivo de un evento nunca cambia entre dos renderizados. Un evento que se repite
lleva `RRULE:FREQ=…`, con `;UNTIL=…` cuando `until` está definido.

## Blade

`<x-ispa::add-to-calendar>` renderiza todos los enlaces en el servidor, así que funcionan sin ningún script; solo el menú
necesita Alpine. La misma entrada produce los mismos enlaces y un archivo idéntico byte a byte al que produce el script,
porque el helper de PHP `IspaTech\Element\Blade\Calendar` y el módulo core leen los mismos casos
(`packages/contracts/fixtures/add-to-calendar.json`).

## Capa expresiva

El menú aparece con un fundido. Con movimiento reducido aparece al instante.

Un evento que se repite y cuyo `start` tiene un desfase o `Z` se escribe en UTC, así que en una zona con horario de verano
se desplaza una hora cuando cambian los relojes. Para un evento local que se repite, indica la hora sin desfase.
