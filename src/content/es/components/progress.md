---
summary: "Cuánto ha avanzado una tarea, en forma de línea o de anillo, con el porcentaje al lado."
reduced:
  - "Salta al nuevo valor"
---
# Progress

Una barra de progreso, en forma de línea o de círculo.

- `percent` se limita al rango 0..100. Al llegar a 100, la barra pasa al color de éxito.
- `status`: `exception` usa el color de peligro, añade un icono y dice "failed" en el texto del valor; `success` usa el color de éxito; `active` y `normal`, el primario.
- `strokeColor` solo admite un nombre de token (`primary`, `success`, `warning`, `danger`, `info`): los colores provienen de
  los tokens. No se acepta un color hexadecimal.
- `showInfo` muestra el porcentaje: después de la línea, o en el centro del círculo.
- El relleno de la línea es tan ancho como la pista (track) y se desliza hacia atrás tanto como la parte que falta (`--gap`), por lo que un nuevo valor anima
  `translate`, nunca `width`; la pista lo recorta. En una página con dirección de derecha a izquierda, se desliza en sentido contrario.

Dale un nombre con `aria-label` ("Upload", "Storage used"). Si no tiene uno, recibe su nombre de la cadena
`ispa.progress.label`.
