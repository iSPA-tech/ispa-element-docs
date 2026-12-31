---
summary: "Un registro de una lista, con su contenido y un bloque opcional de acciones o de contenido adicional al final."
---
# List item

El slot predeterminado es el contenido. El slot `actions` es una fila de acciones pequeñas debajo del
contenido, y `extra` es un bloque al final (una imagen).

## Flutter

`IListItem` es una fila para teléfono: `leading`, `title`, `tag`, `description`, un `child` debajo de ellos y
`trailing` al final, que ocupa como máximo el 55% de la fila. Con `onPressed`, toda la fila es un solo
botón con una flecha al final. Con `selected` es una respuesta entre varias: un lector de pantalla anuncia
si está elegida, y la elegida tiene una marca de verificación. `danger` es para una acción que no se puede
deshacer. Un control situado en `trailing` conserva su propia pulsación.

React Native todavía no tiene una lista propia.

## Capa expresiva

No tiene ningún efecto expresivo propio.
