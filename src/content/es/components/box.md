---
summary: "Tarjeta de superficie que agrupa contenido relacionado con un borde, una sombra suave y un espaciado vertical uniforme."
---
# Box

Un contenedor simple. La raíz es un `div` con la clase `i-box`, que se mantiene como punto de enganche estable para el código que apunte a él.

- Los elementos hijos están separados 0.625rem entre sí; el último pierde su margen inferior.
- El box no tiene rol ni interacción. Cuando necesite un nombre, ponle un encabezado dentro o envuélvelo en un landmark (región de referencia).
- Las clases y los atributos adicionales pasan a la raíz.
