---
summary: "Un código QR para un enlace o un texto corto, dibujado como un único trazado SVG que se mantiene nítido en cualquier tamaño, con un icono central y un botón de descarga opcionales."
keyboard:
  - "Pulsa el botón Download"
---
# QR code

Para un enlace que se va a abrir en un teléfono: una entrada, una página de pago con el teléfono, una red Wi-Fi o una tarjeta de contacto.

- `value` es obligatorio. Se guarda como UTF-8, así que un texto con signos diacríticos vietnamitas se vuelve a leer sin cambios al escanearlo.
- `size`: el lado en píxeles (160 de forma predeterminada). El código es vectorial, así que se ve nítido en cualquier tamaño.
- `ecc`: el nivel de corrección de errores, `L`, `M` (predeterminado), `Q` o `H`. Se fuerza a `H` cuando `icon` está definido, porque el
  icono tapa el centro del código.
- `icon`: la URL de una imagen que se dibuja en el centro sobre un cuadrado del color de la superficie, como máximo al 20% del ancho.
- `label`: el nombre accesible de la imagen. Si falta, se usa la cadena `ispa.qr-code.label`.
- `download`: muestra un botón (cadena `ispa.qr-code.download`) que guarda el código como `qr-code.svg`, sin el icono
  central.
- `color`: `ink` (predeterminado) o `primary` para los cuadrados oscuros. El fondo es siempre blanco, con una zona de silencio de cuatro
  cuadrados alrededor del código, tanto en modo claro como en modo oscuro, porque un teléfono lee mejor los cuadrados oscuros sobre un fondo claro.
- El código es un único `<svg role="img">` con un solo `<path>` y `shape-rendering="crispEdges"`. La vista Blade escribe un
  cuadrado vacío del tamaño final y el script dibuja el código en él, así que el diseño no se mueve. Dentro de `<noscript>`
  el valor se muestra como texto.
- Un valor demasiado largo para un código QR no lanza un error: el código se sustituye por un cuadrado con borde que contiene la cadena
  `ispa.qr-code.error`, y `data-state` es `error`.
