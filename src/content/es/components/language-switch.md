---
summary: "Los idiomas de un sitio en forma de enlaces, cada uno con su nombre en el propio idioma, en una fila o detrás de un botón."
keyboard:
  - "Con el aspecto menu, en el botón: abre el panel y mueve el foco al primer elemento"
  - "Con el aspecto menu, en el panel: pasa al elemento siguiente o anterior"
  - "Con el aspecto menu, en el panel: pasa al primer o al último elemento"
  - "Con el aspecto menu: cierra el panel y devuelve el foco al botón"
---
# Language switch

Para la cabecera o el pie de un sitio que tiene más de un idioma. Muestra el nombre de cada idioma en el propio idioma (`Tiếng Việt`,
`English`) y nunca una bandera.

- `items`: `{ code, label, href, current? }`. `label` es el nombre del idioma en el propio idioma; `href` es la misma página en ese idioma.
- `label`: el nombre de la navegación. Si falta, se usa la cadena `ispa.language-switch.label`.
- Un `<nav>` contiene una lista de enlaces. Cada enlace tiene `hreflang` y `lang` establecidos en su `code`, de modo que un lector de pantalla pronuncia el
  nombre en su propio idioma y los motores de búsqueda ven las versiones alternativas.
- El idioma actual no es un enlace: es un `<span aria-current="true">` en negrita.
- `look="list"` (predeterminado): los idiomas en una fila, separados por un divisor fino, que pasan a otra línea en una pantalla estrecha. No necesita
  JavaScript.
- `look="menu"`: un botón que muestra el código del idioma actual (`EN`). Su nombre accesible está formado por la etiqueta, dos puntos, el
  nombre del idioma actual y el código ("EN, Language: English"), así que el código visible forma parte del nombre. Abre un panel `dropdown` con los idiomas, con el manejo por teclado
  de `menu`: las teclas de flecha mueven el foco entre los enlaces, y Escape cierra el panel y devuelve el foco al botón.

## Capa expresiva

El panel del aspecto menu adopta el movimiento y el aspecto expresivos del dropdown. El aspecto list no tiene ninguno.
