---
summary: "Etiqueta pequeña para una categoría o un estado, en un color predefinido o personalizado, con un botón de cerrar opcional."
keyboard:
  - "Cierra el tag con su botón de cerrar"
reduced:
  - "Cambia al instante"
---
# Tag

Se dibuja con los tokens de Element. No tiene margen propio: el contenedor establece el espacio entre los tags con `gap`.

## Color

- Los nombres de estado usan los tokens de estado: `success`, `processing` (info), `warning`, `error`, `default`.
- Los nombres de la paleta dan un relleno suave con texto de color: `magenta`, `red`, `volcano`, `orange`, `gold`, `yellow`,
  `lime`, `green`, `cyan`, `blue`, `geekblue`, `purple`, `pink`.
- Un color opaco como `#rgb`, `#rrggbb` o `rgb(r, g, b)` rellena el tag, y el texto es negro o blanco, según cuál se lea
  mejor sobre ese relleno.
- `none` no tiene colores y está pensado para una clase de la página: esa clase establece el fondo y el texto, y también el borde cuando deba haber uno.
- Cualquier otro valor se renderiza como `default`: un nombre desconocido, un nombre de color CSS (`tomato`), `hsl()`, `oklch()` y un color con
  un componente alfa, porque no se conoce el contraste del texto sobre él. El valor puede venir de los datos y termina en un
  atributo `style`, así que primero pasa por `cssColor` (core).

## Cierre

Con `closable`, el botón de cerrar emite `close` y el tag desaparece. Llama a `preventDefault()` en el evento para
conservarlo, por ejemplo mientras se ejecuta una petición. Cuando el botón de cerrar tenía el foco, este pasa al botón de cerrar del
tag siguiente dentro del mismo elemento padre, o al del anterior, para que una persona que usa el teclado no tenga que empezar de nuevo desde el principio de la página.

Usa `i-badge` para una píldora de estado con un punto; usa `i-tag` para una etiqueta simple.

## Capa expresiva

No tiene ningún efecto expresivo propio: la transición de color del botón de cerrar sigue las duraciones del ajuste predefinido, que son más cortas, bajo `data-motion="expressive"`.
