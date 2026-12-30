---
summary: "Lista de acciones u opciones, con el comportamiento de teclado de un menú. Dentro de un dropdown adopta el aspecto del dropdown."
keyboard:
  - "Pasa al elemento habilitado siguiente o anterior"
  - "Pasa al primer o al último elemento habilitado"
  - "Activa el elemento que tiene el foco"
  - "Salta al elemento cuyo texto empieza por las letras escritas"
---
# Menu

Coloca elementos `i-menu-item` e `i-menu-divider` en el slot. El menú los lee en orden, así que `v-for` y `v-if`
funcionan. La clave de un elemento es la `key` de Vue del elemento (`key` en Blade). Un elemento sin ella recibe `item_<position>`, contando
desde 0 sobre los elementos y los separadores; el propio Vue asigna una clave a un elemento con `v-if`.

`click` entrega `{ key, keyPath, domEvent }` (`keyPath` es `[key]`; no hay submenús ni
`item`). `select` y `update:selectedKeys` se emiten cuando `selectable` está activado y se elige un elemento.

No hay una prop de tipo array `items` ni `openKeys`: ninguna página las usaba. `mode="inline"` es la lista estática con
elementos de 40px; `horizontal` y los submenús no se admiten.

## Comportamiento

- Dentro de un `i-dropdown`, el menú no permite la selección a menos que se establezca `selectable`.
- El foco pasa de un elemento a otro (roving focus). Un elemento deshabilitado se omite y no emite ningún clic.
- Aspecto dentro de un dropdown: padding del contenedor de 4px, radio de 8px y sombra; padding de los elementos de 5px 12px, altura de línea de 22px,
  radio de 4px; los elementos de peligro en el color de peligro; un tinte al pasar el puntero.

## Capa expresiva

Bajo `data-look="expressive"`, un menú dentro de un dropdown es una superficie esmerilada (consulta dropdown). Un menú independiente o inline no cambia.
