---
summary: "Una tabla que compara planes característica por característica, con un interruptor para mostrar solo las diferencias y una calculadora de puestos opcional."
keyboard:
  - "Llega a la región con desplazamiento, al interruptor, al campo de puestos y a los botones de los planes"
  - "Desplaza la región que tiene el foco"
  - "Alterna \"Show differences only\""
---
# Plan compare

Una tabla de verdad: una columna por plan y una fila por característica. Úsala debajo de las tarjetas de precios, cuando los compradores necesiten ver qué
incluye cada plan.

- `plans`: `{ id, name, price, priceLabel?, period?, description?, highlight?, seatPrice?, ctaLabel?, ctaHref? }`.
  `price: null` muestra `priceLabel` en lugar de un número (para "Contact us"). El plan destacado recibe un anillo y una
  insignia "Recommended". Un `id` es un texto o un número, y `price` y `seatPrice` pueden ser texto numérico ("29.00"), tal como los
  envía una API. Un precio entero no lleva decimales; cualquier otro precio lleva dos. Un `ctaHref` que ejecutaría código
  (`javascript:`) se descarta, junto con su botón.
- `features`: `{ id, label, group? }`, en el orden en que deben mostrarse. Un `group` añade una fila de encabezado la primera vez que
  aparece, y un encabezado sin ninguna fila visible debajo se oculta.
- `values`: `values[featureId][planId]` es `true` (una marca de verificación), `false` o ausente (un guion), o una cadena o un número que se muestran como texto.
  La marca y el guion llevan las palabras "Included" y "Not included" para los lectores de pantalla.
- `differencesOnly` oculta las filas en las que todos los planes tienen el mismo valor, de modo que destaquen las diferencias reales entre los planes.
  Sin JavaScript se muestran todas las filas. Quien las oculta es el componente, no el servidor.
- `seats`: `null` oculta la calculadora. Un número muestra un campo de puestos y una fila de total: `price + seatPrice × seats` para
  cada plan, con el formato de `currency` y `locale` (por defecto: la configuración regional de la aplicación). Un plan sin `price` muestra su
  `priceLabel`; un plan sin `seatPrice` no suma nada por los puestos. Un número de puestos inferior a 1 se eleva a 1.
- Mientras se cuentan puestos, la cabecera de cada plan muestra su precio por puesto y la fila de total indica para cuántos puestos es.
- Por debajo del breakpoint `sm`, una vez que se ejecuta el script, se compara un plan cada vez, elegido en un select "Plan".
- La tabla está dentro de una región con etiqueta que se desplaza en horizontal por sí sola y puede recibir el foco, así que una pantalla estrecha
  nunca desplaza la página. La primera columna permanece a la vista mientras los planes se desplazan.
