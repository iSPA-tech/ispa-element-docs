---
summary: "Un evento de una línea de tiempo, con su punto en un color de estado o de la paleta y su contenido junto al punto."
---
# Timeline item

La línea baja desde el punto hasta el elemento siguiente y se omite después del último.

- `color`: `blue` (por defecto), `green`, `red`, `gray`, o un nombre de estado (`success`, `error`, `warning`, `processing`).
  Un color hexadecimal (de 3, 4, 6 u 8 dígitos) o un `rgb()`/`rgba()` de números simples rellena el punto. Cualquier otro valor dibuja el predeterminado:
  el valor puede provenir de datos y termina en un atributo `style`, así que primero pasa por `cssColor` (core).
- El punto es decorativo: el texto del elemento transmite el significado, así que un color nunca va solo.

## Capa expresiva

No tiene ningún efecto expresivo propio.

Dentro de una línea de tiempo con `progress`, el elemento lleva `data-state` (`lit` o `idle`) y su línea tiene un relleno; consulta la línea de tiempo (timeline).
