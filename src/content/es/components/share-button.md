---
summary: "Botón que abre el panel para compartir del dispositivo, o un pequeño menú con enlaces para compartir y una opción para copiar el enlace cuando el dispositivo no tiene ese panel."
keyboard:
  - "En el botón: abre el panel para compartir, o abre y cierra el menú"
  - "En el menú: pasa a la opción siguiente o a la anterior"
  - "En el menú: pasa a la primera o a la última opción"
  - "Cierra el menú y devuelve el foco al botón"
reduced:
  - "Aparece al instante"
---
# Share button

Para la página de un artículo, un producto o un evento. Los enlaces para compartir son enlaces normales a la dirección pública para compartir de cada servicio.
No se carga ningún script, SDK ni seguimiento de ningún servicio.

- `url`: la página que se comparte. Si se deja vacía, es la página actual: `location.href` en Vue, `url()->current()` en Blade.
- `title`: el texto que la acompaña (el texto de la publicación en X, el asunto de un correo).
- `targets`: qué servicios, en orden: `facebook`, `x`, `linkedin`, `email`. Zalo no se ofrece: documenta un botón
  para compartir que necesita su propio script y un identificador de aplicación, y su dirección simple para compartir lleva a su página de inicio.
- `label`: el nombre del botón. Recurre a la cadena `ispa.share-button.label`.
- `native` (activado de forma predeterminada): cuando el navegador dispone de la Web Share API en una página segura, el botón abre el panel para compartir del
  dispositivo. Un panel que la persona cierra (`AbortError`) es silencioso: ni error ni menú. Si el navegador lo rechaza, se abre el menú.
- Sin la Web Share API (Firefox de escritorio, una página en `http:`), el botón abre el menú: un enlace por cada destino,
  cada uno de los cuales se abre en una pestaña nueva con `rel="noopener noreferrer"`, y, con `copy` (activado de forma predeterminada), una opción para copiar el enlace construida sobre
  `copy-button`. El enlace de correo abre el programa de correo en la misma pestaña.
- El menú es un elemento `<details>` en el HTML del servidor, así que los enlaces funcionan sin JavaScript. Con scripts, el menú además
  se cierra con Escape (el foco vuelve al botón), con una pulsación fuera, cuando el foco lo abandona y después de elegir un
  enlace (el foco vuelve al botón). Permanece abierto después de copiar, para que la persona vea "Link copied".
- Las teclas de flecha mueven el foco entre las opciones; Tab también funciona. Un enlace es un enlace normal, así que no hay ningún rol de menú que
  anunciar.
- El menú se abre debajo del botón, desde su borde inicial, y nunca es más ancho que la pantalla menos 32px. Si va a sobresalir
  por el lateral de la ventana, se abre en cambio desde el borde final (`data-side="end"`).

## Capa expresiva

El menú aparece con un fundido. Con movimiento reducido aparece al instante.
