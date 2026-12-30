---
summary: "Rastro de enlaces desde la página de inicio hasta la página actual, con datos estructurados BreadcrumbList opcionales para los motores de búsqueda."
keyboard:
  - "Recorre los enlaces en orden"
---
# Breadcrumb

Muestra dónde se sitúa la página dentro del sitio. `items` es un array de `{ label, href? }` que va desde la página de inicio hasta la
página actual. Un elemento con `href` es un enlace. El último elemento es la página actual: texto sin formato marcado con `aria-current="page"`. Un elemento
anterior a él que no tenga `href` (una categoría sin página) también es texto sin formato, pero sin esa marca. Un `href` que ejecutaría código lo
descarta `safeHref` (core).

- `separator`: `chevron` (valor predeterminado) o `slash`. El separador es decorativo (`aria-hidden`) y queda fuera del texto del enlace.
- `label`: el nombre accesible de la navegación. Si está vacío, se usa la cadena `ispa.breadcrumb.label` ("Breadcrumb").
- `jsonLd`: escribe además un `<script type="application/ld+json">` con un `BreadcrumbList` (`position` a partir de 1, `name`
  e `item` = `baseUrl` + `href`; un `href` con su propio origen se usa tal cual). El último elemento no recibe `item` cuando no tiene `href`. Actívalo solo en las páginas en las que
  el rastro sea la ruta real; `baseUrl` debe ser el origen absoluto (`https://example.com`), porque los motores de búsqueda necesitan
  URL absolutas. El JSON se escapa para que una etiqueta nunca pueda cerrar el elemento script.
- Solo en Vue: un elemento puede llevar `to` en lugar de `href`; en ese caso se renderiza con el enlace del router de la aplicación cuando la
  opción `router` del plugin está activada.

El rastro es una lista ordenada de enlaces de verdad, así que se lee bien sin JavaScript y con las tecnologías de asistencia. En una
pantalla estrecha (320px) pasa a varias líneas, y las etiquetas largas se recortan con puntos suspensivos (la etiqueta completa se mantiene en `title`).
