---
summary: "Contenido de reserva para una lista o un panel sin nada dentro, con un icono, un título, una breve explicación y una acción."
---
# Empty

Indica qué falta y qué puede hacer la persona al respecto.

- `title`: lo que contiene este lugar cuando no está vacío, o que no hubo ninguna coincidencia. Si se omite, se muestra la cadena
  `ispa.empty.title` ("Nothing here yet").
- `description`: una frase sobre por qué está vacío o qué hacer a continuación.
- Slot `action`: una sola acción principal, como "Add a post" o "Clear filters". Con más de una, la atención se divide.
- `icon`: un nombre del registro de iconos. El predeterminado, `inbox-outline`, se dibuja sin necesidad de registrarlo en Vue, React, Svelte y Astro, y una aplicación que registre un icono con ese nombre obtiene el suyo. Blade lo lee de `config('ispa-element.icons')`, que lo incluye.

El icono es decorativo. El título es un párrafo, no un encabezado: un estado vacío se sitúa dentro de una sección que
ya tiene uno.

En una pantalla de primer uso, nombra el elemento en cuestión ("No posts yet") y ofrece crearlo. En una búsqueda sin resultados, dilo
("No posts match these filters") y ofrece borrar los filtros; "Nothing here yet" sería incorrecto en ese caso.

## Capa expresiva

Bajo `data-motion="expressive"`, el estado vacío aparece con un fundido y aumenta de tamaño (`animate-pop-in`, 240ms). La versión de Blade hace lo mismo.
