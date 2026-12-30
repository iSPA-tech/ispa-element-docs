---
summary: "Números de página con botones para ir a la anterior y a la siguiente, un select opcional de tamaño de página y un texto opcional con el total."
keyboard:
  - "Se desplaza entre los botones de página"
  - "Va a la página que tiene el foco, o salta cinco páginas (tres con showLessItems)"
  - "En el modo simple, va a la página escrita"
---
# Pagination

`v-model` (`v-model:current`) es la página, que empieza en 1; `v-model:page-size` es el tamaño de página.

```vue
<i-pagination v-model="page" v-model:page-size="perPage" :total="total" show-size-changer size="small" @change="load" />
```

`change(page, pageSize)` se emite cuando cambia la página o el tamaño de página. `showSizeChange(current, size)` se emite
cuando cambia el tamaño. `size="small"` se convierte en `xs` (elementos de 24px); el valor predeterminado es `base` (32px).

En un dispositivo táctil (`pointer: coarse`), los botones `xs` y las flechas de paso miden 32px, y el select de tamaño de página y el campo de página
de `simple` tienen la misma altura. Con ratón se quedan en 24px.

El selector de tamaño se muestra cuando `showSizeChanger` es true, o cuando se omite y `total` es mayor que 50. Es un `i-select` con las `pageSizeOptions` y etiquetas "N / page"; un tamaño de página que no esté en la
lista se añade a ella. `showTotal(total, [from, to])` devuelve el texto que va antes de las páginas.

`showQuickJumper` no se admite (ninguna página lo usaba).

## Lista de páginas

Hasta siete páginas se muestran todas (cinco con `showLessItems`). Cuando hay más, la lista conserva la primera y la última página,
la página actual y dos páginas a cada lado (una con `showLessItems`), además de un botón "..." que salta cinco páginas
(tres con `showLessItems`). Con 20 páginas: la página 1 muestra `1 2 3 4 5 ... 20`, la página 6 muestra `1 ... 4 5 6 7 8 ... 20`
y la página 20 muestra `1 ... 16 17 18 19 20`.

## Comportamiento

- `keepOnResize` indica qué se conserva después de un nuevo tamaño de página: `item`, el primer elemento en pantalla, o `page`, el número de la página
  mientras exista. Ninguno de los dos va más allá de la última página, y si no hay elementos la página es 1. Con `item`, pasar de 10 a 50 y volver a 10
  no siempre devuelve a la página de la que venía la persona.

  | Adaptador | Si se omite | Ejemplo: página 5 de 95 elementos, al pasar de 10 a 20 por página |
  |---|---|---|
  | Vue | `item` | Página 3, que contiene el elemento 41 |
  | React, Svelte, React Native, Flutter | `page` | Página 5, que empieza en el elemento 81 |
  | Blade | Página 1 | Página 1 |
  | Astro, HTML | No hay select de tamaño | |

- **Vue.** Un nuevo tamaño de página conserva en pantalla el primer elemento: la página es la que lo contiene. Este valor predeterminado es exclusivo de Vue.
- Lo que notifica un nuevo tamaño. Carga los registros una sola vez, a partir de la última llamada de la lista:
  - **Vue** emite `update:pageSize`, después `update:modelValue` si la página cambió, después `showSizeChange` y después `change`. Solo
    `change` está pensado para cargar datos.
  - **React, Svelte y React Native** notifican ambos valores en un solo `onChange(page, pageSize)`.
  - **Flutter** llama a `onPageSizeChanged` y después a `onChanged` si la página cambió, ambas antes del siguiente build. Guarda la página y
    el tamaño en dos campos y carga los datos después de ambas llamadas. En Flutter, la opción es el enum `IPaginationKeep`.
  - **Blade** envía una sola petición GET con el nuevo tamaño. Omite la página, lo que equivale a la página 1. Con `keep-on-resize` envía
    también la página, que rellena Alpine; sin JavaScript es la página 1.
  - El tamaño que ya está activo no notifica nada.
- `ITable` admite `keepOnResize` en su objeto `pagination`, excepto en Flutter, cuya tabla no tiene lista de tamaños.
- Hacer clic en la página actual no emite nada. La página actual tiene `aria-current="page"`.
- Cuando los botones de página no caben en una línea, se dibuja la forma simple.
- El botón anterior, las páginas y el botón siguiente se mantienen en una sola línea. Cuando el total no cabe a su lado, ocupa una línea propia, y el
  select de tamaño pasa entero a otra línea. Esta medición y la forma simple para un espacio estrecho están en Vue; los demás adaptadores web pasan
  los elementos a la línea siguiente uno por uno.
- `simple` muestra el botón anterior, un campo de entrada con la página, "/ total" y el botón siguiente. Enter va a la página escrita; una página que no
  existe lleva a la más cercana, y un texto que no es un número se descarta.
- Una página posterior al final muestra la última página. No se emite nada por ella: el valor de la propia página se mantiene hasta que la persona se mueve.
  Un servidor que filtra recibe también ese valor antiguo, así que envía la página 1 con un filtro nuevo y limita la página de la petición a la
  última página: una dirección que la persona haya guardado puede nombrar una página que ya no existe.

## Capa expresiva

Bajo `data-motion="expressive"`, un anillo se desliza hasta la página actual (`translate`, `duration-base`) y sustituye al anillo propio de la página. El indicador solo se renderiza mientras ese atributo está activado y el sistema operativo no pide movimiento reducido; no se usa en el modo `simple`.
