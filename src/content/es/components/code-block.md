---
summary: "Un bloque de código con un botón de copiar, o varios bloques en pestañas (npm, pnpm, yarn) que conservan la altura del más alto, de modo que nada de lo que está debajo se mueve al cambiar de pestaña."
keyboard:
  - "Elige la pestaña siguiente y mueve el foco a ella"
  - "Elige la pestaña anterior y mueve el foco a ella"
  - "Elige la primera pestaña"
  - "Elige la última pestaña"
  - "Entra en la barra de pestañas por la pestaña elegida y después pasa al botón de copiar y al código, que se desplaza con las teclas de flecha"
  - "Pulsa el botón de copiar"
---
# Code block

Para comandos de instalación y ejemplos cortos en una página pública.

- `code`: un solo bloque. `items`: una lista de `{ label, code }`, que se muestra en pestañas; cuando se establece `items`, tiene prioridad sobre `code`.
- `language`: una etiqueta corta (`bash`) en la cabecera. Con pestañas, es el nombre de la barra de pestañas; sin language, la barra toma su nombre del texto `ispa.code-block.label`.
- `copy` (activado por defecto): un `copy-button` al final de la cabecera que copia el código de la pestaña que se muestra.
- `wrap` (desactivado por defecto): las líneas largas se desplazan en horizontal dentro del bloque. Con `wrap`, en cambio, se parten.
- El código es texto. Nunca se lee como HTML, así que `<` y `&` en un ejemplo se muestran tal como se escribieron.
- No hay resaltado de sintaxis. Un sitio que lo quiera rellena el slot de un panel con su propio marcado resaltado:
  en Vue, los slots `panel-0`, `panel-1`, etcétera; en Blade, `<x-slot:panel-0>`. El botón de copiar sigue copiando el `code` del elemento.

## Pestañas

La pestaña elegida al principio es la primera, también en el HTML del servidor. Las teclas de flecha, Home y End eligen una pestaña a la vez
que mueven el foco; un clic la elige. Todos los paneles están en una misma celda de la cuadrícula, y los paneles que no se muestran están `invisible`, `inert` y
`aria-hidden`, así que el bloque siempre tiene la altura de su panel más alto. Elegir una pestaña, o restaurar la guardada al
cargar, no mueve nada de lo que está debajo.

## Grupo

Los bloques con el mismo `group` comparten la pestaña en la página y en el navegador. La elección se guarda en la
clave de `localStorage` `ispa.code-block.<group>` como la etiqueta de la pestaña. Una vez cargada la página, el bloque elige la
etiqueta guardada si una de sus pestañas la tiene; cuando otra pestaña o ventana del navegador cambia la clave, el bloque la sigue. Un cambio de pestaña lanza el
evento de ventana `ispa-code-block-group` con `{ group, label }`, y los demás bloques de ese grupo eligen la pestaña con
la misma etiqueta. Si el almacenamiento está bloqueado, se ignora: la elección vale entonces para los bloques de la página y se pierde al recargar.

## Capa expresiva

Sin movimiento. El cambio de pestaña se muestra al instante.
