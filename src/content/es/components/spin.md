---
summary: "Anillo de carga, solo o sobre un bloque de contenido que se está cargando."
reduced:
  - "el anillo permanece quieto"
  - "cambia al instante"
---
# Spin

Un indicador de carga.

- Solo: un anillo, con `tip` debajo cuando se proporciona.
- Alrededor de un contenido (slot predeterminado): mientras `spinning` es true, el contenido se atenúa y no se puede usar (`inert`), y el
  anillo se sitúa en su centro. Cuando `spinning` es false solo se muestra el contenido. En Vue, el control que tenía el foco lo
  recupera cuando termina la carga, salvo que la persona ya se haya movido a otro sitio.
- `indicator` (un VNode, o el slot `indicator`) sustituye el anillo.

A un lector de pantalla se le anuncia "Loading" (la cadena `ispa.spin.loading`, o `tip`) una sola vez y sin interrumpir. Con movimiento
reducido, el anillo no gira.

## Flutter

Sobre un contenido, un anillo con un `tip` se apoya en una pequeña superficie propia, para que el tip se pueda leer sobre el texto.
