---
summary: "Una fila de logotipos de clientes o socios, que de forma predeterminada es una cuadrícula estática de varias filas y, con autoplay activado, un bucle lento sin fin, siempre con un control para pausarlo."
keyboard:
  - "Pausa o reanuda el bucle"
reduced:
  - "El bucle está desactivado y los logotipos se muestran como una cuadrícula de varias filas"
---
# Logo marquee

Logotipos de clientes y socios en una fila. El comportamiento predeterminado es sobrio: una cuadrícula centrada que reparte los logotipos en varias filas, sin ningún movimiento.

- El botón de pausa cambia de nombre (pausar o reproducir); no tiene `aria-pressed`.
- `autoplay` activa el bucle. Está desactivado de forma predeterminada; cuando está activado, siempre se muestra un botón de pausa, y el bucle también
  se detiene mientras el puntero está sobre él (`pauseOnHover`, activado de forma predeterminada) o mientras un control de su interior tiene el foco visible.
- La pista se escribe dos veces para que el bucle no provoque ningún desplazamiento del diseño; en cada copia, los logotipos se repiten hasta que el conjunto es al
  menos tan ancho como la pista. La segunda copia y las repeticiones tienen `aria-hidden` e `inert`, así que un lector de pantalla y la tecla Tab encuentran cada logotipo una sola vez.
- `duration` son los segundos que tarda una vuelta completa del bucle (40 de forma predeterminada, lento a propósito). `direction` es `left` o `right`.
- `label` da nombre a la región para las tecnologías de asistencia. Da a cada logotipo un texto alternativo real en el slot.
- Con movimiento reducido, el bucle está desactivado, la segunda copia se oculta y el botón de pausa no se muestra: el visitante ve
  la cuadrícula estática.

## Capa expresiva

No cambia nada: el bucle es el movimiento, y lo controla `autoplay`, no el ajuste predefinido expresivo.
