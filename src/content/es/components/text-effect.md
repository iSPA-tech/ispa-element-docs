---
summary: "Un titular o una frase cuyas palabras entran con una máscara, de forma escalonada, con un resaltado que la recorre o con una palabra clave que rota, mientras el texto completo permanece en la página para los lectores, los motores de búsqueda y los visitantes sin JavaScript."
keyboard:
  - "Pausa o reanuda la palabra clave que rota (el control solo existe con autoplay)"
reduced:
  - "Posición final"
  - "Posición final"
  - "Posición final"
  - "Se dibuja al instante"
  - "Estático"
  - "Cambia al instante"
---
# Text effect

Úsalo en un titular o en una frase corta que deba aparecer con algo de vida. Es la parte de Element con más probabilidades de
perjudicar una página, así que estas reglas son el contrato:

- **El texto es texto real.** `text` se renderiza como nodos de texto normales en el HTML del servidor. Se puede leer sin
  JavaScript, los motores de búsqueda lo indexan y los lectores de pantalla lo leen en orden. Nada en el marcado tiene `opacity-0`.
- **La primera pantalla nunca se oculta.** Un elemento que ya está en pantalla cuando la página arranca (normalmente el titular LCP)
  se muestra de inmediato; solo un elemento que empieza por debajo del pliegue espera (`data-reveal="pending"`) y se reproduce cuando
  entra en la vista al desplazarse. Con la capa desactivada (`data-motion` distinto de `expressive`), o con movimiento reducido, el efecto no hace
  nada y el texto se ve sin adornos.
- Coloca el componente dentro del encabezado: `<h1><i-text-effect text="..." /></h1>`. `as` cambia la etiqueta HTML de la raíz
  (de forma predeterminada, `span`).

Efectos:

- `words` (predeterminado): cada palabra sube 8px y aparece con un fundido, con 60ms entre una y otra (las primeras 12 palabras; las posteriores llegan con la
  duodécima).
- `mask`: cada línea (divide `text` en un salto de línea) sube desde una caja recortada.
- `highlight`: el texto se marca y una banda de `primary-soft` entra por detrás recorriéndolo. Sin la capa, la banda simplemente
  está ahí.
- `rotate`: `text` contiene la frase con el token `{word}` donde va la palabra clave (sin el token, la palabra clave va después
  del texto) y `words` contiene las palabras clave. La primera palabra clave está en el HTML del servidor. La rotación está **desactivada de forma
  predeterminada**; con `autoplay`, la palabra clave cambia cada `interval` ms y siempre se muestra un botón de pausa (WCAG 2.2.2).
  Mientras rota, la palabra que cambia se oculta a las tecnologías de asistencia y en su lugar se lee una lista visualmente oculta con todas
  las palabras clave. La rotación nunca se ejecuta con movimiento reducido (tampoco cuando este se activa después de cargar la página: la palabra
  se queda fija hasta que se desactiva esa configuración) y se detiene mientras la página está en segundo plano.

- `annotate`: sobre `text` se dibuja una marca hecha a mano (`mark`: `underline`, `circle`, `box` o `highlight`, en el
  color `color`: `primary`, `warning` o `danger`). El texto sigue siendo un nodo de texto normal; la marca es un `svg` decorativo
  situado después de él, con un trazo que conserva su grosor al estirarse. `highlight` es una banda rellena detrás del texto. Úsalo en una
  expresión corta: en una expresión que ocupa varias líneas, la marca sigue la caja que rodea todas sus líneas.

- `circle`: `text` se coloca alrededor de un círculo con `textPath` de SVG, como una insignia o un sello. Es **solo decorativo**. El
  texto real está en la página una vez, en un elemento visualmente oculto, y el `svg` del anillo tiene `aria-hidden`, de modo que un lector,
  un motor de búsqueda y un visitante sin estilos reciben el texto en orden. El anillo muestra el texto seguido de
  un punto, repetido para llenar el círculo cuando el texto es corto, y con un tamaño de letra menor cuando es largo. `size` es el
  ancho en px (120 de forma predeterminada; el anillo nunca se hace más ancho que su contenedor). `speed` indica la rapidez con la que gira el anillo:
  `slow` (4 segundos por vuelta, predeterminado), `normal` (2 segundos) o `none`. El anillo gira dentro de su caja (la caja
  nunca crece, así que la página no gana ninguna barra de desplazamiento), **solo con el ajuste predefinido de movimiento expresivo** y nunca con movimiento reducido;
  la versión serena es un anillo quieto. Gira sin fin, así que limítalo
  a una insignia junto al contenido y no pongas en él información que la página no incluya también. Un texto vacío
  no dibuja nada.

No se ofrece texto desordenado ni con efecto de interferencia (glitch): los lectores de pantalla y los motores de búsqueda no pueden leerlo.

## Capa expresiva

Todo el movimiento de este componente pertenece a la capa expresiva: con `data-motion` desactivado, el marcado es texto sin adornos (y, para
`highlight`, una banda estática). Solo se mueven `translate`, `opacity`, `scale` y (en el anillo de `circle`) `rotate`, con una excepción: las marcas de `annotate` se dibujan de izquierda a derecha abriendo un
`clip-path` durante 600ms cuando el elemento se revela (una propiedad de pintado, así que nada del diseño se mueve). Sin la
capa, y con movimiento reducido, la marca se dibuja al instante.

`as` acepta `span`, `p`, `div`, `strong`, `em` o de `h1` a `h6`; cualquier otro valor da un `span`. Con menos de dos palabras,
`rotate` muestra la palabra sin botón de pausa. `interval` es como mínimo 500ms.
