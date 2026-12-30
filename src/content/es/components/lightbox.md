---
summary: "Cuadrícula de miniaturas de imágenes que abren la imagen completa en un diálogo con botones de anterior y siguiente, un contador, un pie de foto, deslizamiento y zoom."
keyboard:
  - "Abre la miniatura que tiene el foco"
  - "Imagen anterior o siguiente; pasa de la última a la primera y de la primera a la última"
  - "Activa o desactiva el zoom"
  - "Cierra y devuelve el foco a la miniatura"
reduced:
  - "Aparece al instante"
  - "Cambia al instante"
  - "Salta directamente al zoom"
---
# Lightbox

Una galería de fotos. Cada miniatura es un enlace real a la imagen completa, así que los buscadores ven las imágenes y un visitante
sin JavaScript también obtiene la foto. Un clic con Ctrl, Cmd, Shift o Alt se deja en manos del enlace. Un `src` que no puede ser un
enlace (`javascript:`, `vbscript:`, `data:`) produce una miniatura sin `href`, excepto una imagen `data:image/`, que lo conserva: sin
él, el teclado no podría llegar a la miniatura, y los navegadores nunca abren una dirección así como una página.

- `items`: `{ src, thumb?, alt, caption?, width?, height? }`. `thumb` es un archivo más pequeño para la cuadrícula; `width` y
  `height` reservan el espacio de la miniatura. `alt` es un texto obligatorio.
- `columns` es 2, 3 o 4 (dos en un teléfono). `ratio` es la forma de todas las miniaturas; el valor predeterminado es `4/3`.
- `modelValue` es el índice de la imagen abierta, o `null` cuando está cerrado (`v-model` funciona).
- El diálogo es un `<dialog>` nativo: la página que queda detrás está inerte, Escape lo cierra y el foco vuelve a la miniatura
  que lo abrió. Cuando se abre desde dentro de un modal, Escape cierra solo el lightbox. El archivo de la imagen completa se pide únicamente cuando se abre; las miniaturas se cargan de forma diferida.
- Left y Right (o un deslizamiento) cambian la imagen y pasan de la última a la primera y de la primera a la última. Una pulsación sobre la imagen, o `+` y `-`, activa o desactiva
  el zoom (2x), y la imagen sigue al puntero mientras está ampliada; en una pantalla táctil, se desplaza arrastrándola.
- Una foto que se está cargando muestra un indicador de carga; una que está dañada muestra `ispa.lightbox.error`. El contador y el pie de foto son una región dinámica (live region)
  de tipo polite.
- El diálogo toma su nombre del pie de foto de la imagen actual, o de su texto alternativo. Un contador muestra "2 of 6".

## Flutter

Los botones para ir a la foto anterior y a la siguiente se muestran a partir de 600px. En un teléfono se desliza con el dedo; un lector de pantalla encuentra
"Next image" y "Previous image" entre las acciones de la foto.

## Capa expresiva

Bajo `data-motion="expressive"`, el diálogo aparece con un fundido y crece desde el 96% en 200ms, y la imagen hace un fundido entre una foto y otra
en 150ms.
