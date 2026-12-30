---
summary: "La puntuación media, el número de reseñas y una barra por cada nivel de estrellas, que opcionalmente funciona como filtro."
keyboard:
  - "Se desplaza entre las filas de estrellas cuando son filtros"
  - "Filtra por este nivel de estrellas, o quita el filtro cuando ya es el filtro activo"
reduced:
  - "0ms"
---
# Rating summary

El bloque que va encima de una lista de reseñas: la media como un número grande, estrellas de solo lectura (incluidas las medias estrellas), el número
de reseñas y una fila por cada estrella de `max`, desde la mejor hasta la de una estrella, cada una con una barra y un recuento. Cuando no hay reseñas, solo
se muestran las estrellas vacías y "No reviews yet".

- `average` y `count` son obligatorios. `distribution` es un objeto con el número de reseñas por estrella, por ejemplo
  `{ 5: 120, 4: 40, 3: 9, 2: 2, 1: 1 }`; un nivel que falta cuenta como 0. A los números se les da formato con `locale`
  (de forma predeterminada, la configuración regional de la aplicación), y a la media con un decimal. Un texto numérico ("70") cuenta como su número.
- `max` establece las estrellas, la mejor puntuación y el número de filas (100 como máximo).
- El valor de una barra es `count of that level / count`, limitado al rango de 0 a 1. Se admite una
  distribución cuya suma no coincide con `count`: se muestra tal como se recibe y nunca desborda la pista.
- **No** usa `progress`: las barras son un adorno junto a un número, y cada fila toma su nombre de su etiqueta y
  su recuento.
- `filterable` convierte cada fila en un botón con `aria-pressed`. Una pulsación selecciona ese nivel de estrellas (`modelValue`,
  `update:modelValue`); al pulsar la fila activa, se quita la selección. La fila elegida tiene una marca de verificación. El componente solo informa de la elección; es la página la que filtra
  la lista.
- `jsonLd` añade datos estructurados `AggregateRating`. Solo se escriben cuando `jsonLd` está activado, `itemReviewed`
  (`{ name, type? }`, `type` es `Product` de forma predeterminada) está definido **y** `count` es mayor que 0.

## Capa expresiva

Bajo `data-motion="expressive"`, las barras pasan de forma suave a su nueva longitud en 500ms cuando cambian los números. Sin este atributo,
se dibujan con su longitud final.
