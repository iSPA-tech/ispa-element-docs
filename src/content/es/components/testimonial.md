---
summary: "La cita de un cliente con la persona que la dijo, una foto y una valoración con estrellas opcionales, y datos estructurados Review opcionales."
---
# Testimonial

Una tarjeta para la cita de un cliente. Es un `figure` con un `blockquote` y un `figcaption`, así que la cita, el nombre y el
cargo son texto real que leen los motores de búsqueda y los lectores de pantalla.

- `quote`: el texto. El slot predeterminado lo sustituye cuando la cita necesita marcado.
- `author` y `role`: quién la dijo, por ejemplo "Linh Tran" y "Head of operations, Acme".
- `avatar`: la URL de una foto, dibujada con `image` como un círculo decorativo (el nombre que está al lado ya dice quién es).
- `rating`: de 0 a 5, se admiten medios puntos. Se dibuja como estrellas de solo lectura; con 0 no se dibuja nada. La puntuación se muestra junto a las estrellas
  con un decimal.
- `jsonLd`: añade datos estructurados `Review`. Solo se escriben cuando `jsonLd` está activado **y** `itemReviewed` está definido
  (`{ name, type }`, el valor predeterminado de `type` es `Organization`) **y** `rating` es mayor que 0, porque Google necesita los tres;
  si falta cualquiera de ellos, no se escribe nada. No marques una cita que el visitante no pueda ver en la página.

Los diseños apilados y de muro son recetas de página: coloca varios testimonials en una cuadrícula o dentro de un `carousel`.

## Capa expresiva

No tiene ningún efecto expresivo propio.
