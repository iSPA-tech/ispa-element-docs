---
summary: "Resultado de una acción o estado de una página, con un icono, un título, una línea de explicación y acciones."
---
# Result

Lo que ha ocurrido, de un vistazo, y qué hacer a continuación.

- `status` elige el icono y su color: `success`, `error`, `info`, `warning`. `404` y `403` usan el icono
  de advertencia, y `500` el de error; no hay ilustraciones.
- `title` es el resultado, y `subTitle` es una línea de explicación. Ambos tienen un slot del mismo nombre.
- `extra` contiene las siguientes acciones, centradas bajo el texto. El slot predeterminado sirve para dar más detalle, en un bloque hundido.

El título es un encabezado de nivel 2. En una página donde el resultado sea todo el contenido, dale a la página su propio
encabezado de nivel 1, o pon `headingLevel` en 1 para que el título sea ese encabezado. `headingLevel` admite valores del 1 al 6 (cualquier otro
número equivale a 2), sigue el esquema de la página y no cambia el aspecto. Es una prop de Vue; los demás
adaptadores siempre dibujan un nivel 2.
