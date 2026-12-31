---
summary: "El marco común para una franja de anuncio, un aviso de cookies o de consentimiento y una ventana emergente en una esquina, fijo en la ventana y recordado una vez descartado; no incluye ningún texto legal."
keyboard:
  - "Con el foco dentro, cierra un anuncio o una ventana emergente (no un aviso de consentimiento)"
  - "Pulsa el botón que tiene el foco: anterior, pausar o reproducir, siguiente, cerrar o uno propio de tu sitio"
reduced:
  - "Aparece al instante"
  - "Cambia al instante"
---
# Banner

Un solo marco para tres clases de aviso. El sitio aporta las palabras: el componente **no incluye ningún texto legal**, así que un aviso de
consentimiento solo cumple la normativa en la medida en que lo hagan el texto y los botones que pongas en él.

- `variant`: `announcement` (una franja a lo ancho de la parte superior), `consent` (una tarjeta a lo ancho de la parte inferior con sus propios botones en el
  slot `actions`) o `popup` (una tarjeta pequeña en la esquina inferior derecha). `placement` sustituye la posición predeterminada:
  `top`, `bottom`, `bottom-start` o `bottom-end`.
- El banner siempre tiene `position: fixed`, así que nunca empuja la página ni provoca desplazamientos del diseño. Añade relleno inferior
  a la página si no debe tapar las últimas líneas.
- El HTML del servidor lo lleva oculto. El script de la página lo muestra después de leer el almacenamiento del navegador, de modo que una página en caché
  se puede seguir guardando en caché y un visitante que lo descartó nunca lo ve parpadear.
- `storageKey` recuerda la elección en `localStorage`; si está vacío, no se guarda nada. `dismissFor` es el número de
  días que permanece sin mostrarse (con 0 se recuerda durante un año). Si el almacenamiento está bloqueado o lleno, se ignora y el banner simplemente vuelve a mostrarse
  en la siguiente visita.
- `dismissible` añade un botón de cerrar. Un aviso `consent` no lo tiene a menos que la página establezca `dismissible` por sí misma. El slot `actions` es para los botones propios del sitio; en Vue recibe
  `close()`, y en Blade el marcado puede llamar a `close()`.
- `announcement` es una región con etiqueta. `consent` y `popup` son diálogos no modales: nunca atrapan ni roban el foco.
  Escape cierra un anuncio o una ventana emergente cuando el foco está dentro. En cualquier otro lugar de la página la tecla es para otra
  cosa (un diálogo, una lista) y no debe guardar un descarte. No cierra un aviso de consentimiento, porque el visitante tiene que elegir con
  los botones.
- `modelValue` indica si está abierto (`v-model`). En Blade, `:model-value="false"` lo mantiene cerrado.

Mientras se muestra, su altura se establece en el elemento raíz (`--ispa-banner-top` o `--ispa-banner-bottom`), para que los demás
elementos fijos y sticky de ese borde se apilen a continuación. Cuando se cierra con el foco dentro, el foco vuelve
al lugar de donde venía.

## Mensajes rotativos

`messages` es una lista de cadenas de texto sin formato (Blade la recibe como una prop de tipo array; el texto se escapa, así que no se
admite marcado) que sustituye al slot predeterminado. Un solo mensaje se renderiza tal cual. Dos o más rotan de uno en uno cada
`interval` milisegundos (`5000` de forma predeterminada, como mínimo `1000`), y el banner muestra botones de anterior y siguiente y un botón
de pausa.

- Todos los mensajes ocupan una sola celda de la cuadrícula, de modo que el banner es tan alto como el más largo y nada se mueve cuando cambia.
  Solo el mensaje actual se ve y se lee: los demás tienen `visibility: hidden`.
- La rotación espera mientras el puntero está sobre el banner, mientras el foco está dentro de él y mientras la página está en
  segundo plano, y después vuelve a contar un `interval` completo. El botón de pausa la detiene hasta que se vuelve a pulsar; su etiqueta
  cambia entre Pause y Play (WCAG 2.2.2).
- Con movimiento reducido nada rota y no se muestra el botón de pausa. Anterior y siguiente siguen funcionando, así que los
  mensajes forman una lista manual. Cuando el movimiento reducido se activa después de cargar la página, el mensaje actual se mantiene hasta
  que se desactiva el ajuste.
- No hay región dinámica (live region) mientras rota por sí solo. Cuando la persona pulsa anterior o siguiente, un texto dinámico de tipo polite
  anuncia el nuevo mensaje una vez.
- Un banner descartado o cerrado no rota.

## Capa expresiva

Bajo `data-motion="expressive"`, el banner entra deslizándose desde su borde y aparece con un fundido de 200ms, y un mensaje rotativo hace un fundido cruzado con `opacity` durante 200ms; sin él, el mensaje cambia al instante.
