---
summary: "Una barra pequeña que avisa cuando se pierde la conexión y, durante un momento, cuando se recupera."
reduced:
  - "Aparece al instante"
---
# Network status

Colócalo una sola vez en el layout de una página que guarde datos, como un panel de administración o un formulario. Usa los eventos `online` y
`offline` del navegador y lee `navigator.onLine` cuando se carga la página.

- `placement`: `bottom` (por defecto) o `top`. La barra está fija: en una pantalla ancha ocupa el ancho de su texto en una sola línea y, en una estrecha, el ancho completo menos
  16px. Abajo, deja libres la zona segura del dispositivo,
  un banner inferior y una barra de acciones. Mientras hay un diálogo modal abierto, el aviso vive dentro de él.
- Con conexión al cargar: no se ve nada y no se anuncia nada. El elemento `role="status"` ya está en la página, así que
  el primer cambio se lee en voz alta.
- Sin conexión: la barra muestra `ispa.network-status.offline` y `data-state` es `offline`. Permanece hasta que la conexión
  vuelve.
- Conexión recuperada después de haberla perdido: la barra muestra `ispa.network-status.online` durante 3 segundos, `data-state` es `restored`
  y después desaparece. Si se vuelve a perder la conexión dentro de esos 3 segundos, el texto de sin conexión se muestra al instante.
- La barra nunca recibe el foco y no tiene nada que pulsar, así que nunca tapa un recorrido de teclado. El texto se ajusta en varias líneas a 320px y
  con el texto al 200%.
- El navegador solo informa de que tiene una interfaz de red, no de que se pueda llegar a un servidor. Por eso el texto dice "may not be saved":
  es posible que los cambios no se guarden, no es seguro.

## Capa expresiva

La barra entra deslizándose desde el borde con un fundido. El ajuste predefinido sereno usa el mismo movimiento y, con movimiento reducido,
aparece al instante.
