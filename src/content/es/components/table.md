---
summary: "Una tabla de datos con una API de columnas para ordenación, selección de filas, filas expandibles y en árbol, columnas fijas y paginación."
keyboard:
  - "Llega al botón de ordenación de cada cabecera ordenable y después a las casillas y los botones de las filas"
  - "En un botón de ordenación, ordena de forma ascendente, después de forma descendente y después quita la ordenación"
  - "En la casilla de una fila, selecciona la fila"
---
# Table

Las columnas, los datos y los eventos son objetos y arrays simples.

```vue
<i-table
  :columns="columns"
  :data-source="rows"
  row-key="uuid"
  size="small"
  :pagination="{ current: page, pageSize: 20, total, showSizeChanger: true }"
  :row-selection="{ selectedRowKeys: chosen, onChange: (keys) => (chosen = keys) }"
  :scroll="{ x: 960 }"
  :loading="loading"
  @change="(pagination, filters, sorter) => load(pagination.current, sorter)"
>
  <template #bodyCell="{ column, record }">
    <template v-if="column.key === 'name'"><a :href="record.url">{{ record.name }}</a></template>
  </template>
</i-table>
```

## Columnas

`title`, `dataIndex` (una clave o un array de ruta), `key`, `width`, `fixed` (`left`, `right`, `true`), `align`,
`ellipsis`, `sorter` (`true` para ordenar en el servidor, o una función de comparación), `sortOrder` (controlado), `defaultSortOrder`,
`sortDirections`, `customRender({ text, record, index, column })`, `responsive` (pantallas en las que se muestra la columna),
`className` y `numeric`. `numeric: true` marca una columna de números: sus celdas de cabecera y de cuerpo se alinean al
final de la línea y sus celdas de cuerpo usan dígitos de un mismo ancho; un `align` en la columna tiene prioridad sobre esa alineación. Las
flechas de ordenación de una cabecera alineada al final se sitúan antes de la etiqueta, para que la etiqueta quede en el borde. Una columna con `children` es un grupo de cabecera: abarca sus columnas, que a su vez pueden ser grupos, y el
cuerpo dibuja las hojas (una hoja dentro de un grupo también puede ordenar). Una celda muestra el slot `bodyCell` cuando el slot renderiza algo para esa columna; si no,
`customRender`; y si no, el valor de `dataIndex`.

## En un cuadro estrecho

Una tabla con muchas columnas no cabe en un teléfono, en un drawer o en la mitad de una vista dividida. Dos ajustes opcionales la cambian según el ancho de **su propio cuadro**, no el de la
ventana. Están en Vue, React y Blade, y llegan con la versión posterior a la 2026.12.27.

```vue
<i-table
  stack
  caption="Members"
  :columns="[
    { title: 'Name', dataIndex: 'name', sorter: true },
    { title: 'Email', dataIndex: 'email', fold: 'lg' },
    { title: 'Group', dataIndex: 'group' },
    { title: 'Actions', key: 'actions', label: false },
  ]"
  :data-source="rows"
  row-key="id"
/>
```

- **`stack` en la tabla.** Por debajo del tamaño, cada registro es un bloque: la primera columna le da nombre, y cada una de las demás celdas va en una línea con su etiqueta. `true` es `sm`.
  Los tamaños son `sm` 576px, `md` 768px y `lg` 992px. La cabecera se convierte en una línea con la casilla de seleccionar todo y los botones de ordenación, o desaparece de la pantalla
  cuando no tiene ni unos ni otra.
- **`fold` en una columna** (`md` o `lg`). Por debajo del tamaño, su celda sale de la columna y queda debajo de la fila, con su etiqueta. Las demás columnas siguen siendo una tabla.
  Necesita CSS subgrid (Chrome 117, Safari 16, Firefox 71); un navegador más antiguo conserva todas las columnas y desplaza la tabla. Una tabla con grupos de cabeceras no pliega columnas.
- **`label` en una columna** da nombre al valor en ese caso. Si se omite, es el `title` cuando este es un texto; un título que es una función, un elemento o un slot `headerCell` necesita un
  `label`. `false` da a la celda la línea completa, para los botones. La primera columna solo tiene etiqueta cuando se le pone una.
- **`caption`** da nombre a la tabla para un lector de pantalla.

Cada celda está una sola vez en la página, sea cual sea el ancho: solo cambia el CSS. Por eso un control, un campo de formulario, la selección, el orden, la página y el foco se quedan como
están mientras cambia el tamaño del cuadro, y un renderizado en el servidor es correcto antes de que se ejecute ningún script. La tabla escribe los roles ARIA de una tabla, porque un navegador puede perderlos cuando
cambia el display. Una celda vacía no ocupa ninguna línea en un registro apilado.

- El cuadro de la tabla es un contenedor de CSS (`container-type: inline-size`), así que su contenido no le da un ancho. En un elemento padre que es tan ancho como su contenido, como
  una fila flex, dale uno (`flex-1`, `w-full`).
- Las etiquetas miden 7.5rem de ancho; `--ispa-table-label` en la tabla o en un elemento padre lo cambia.
- Las columnas `fixed` y `scroll.x` solo cuentan mientras la tabla se muestra como tabla.
- En Vue, `responsive` en una columna sigue ocultándola según el ancho de la ventana, y sus valores no quedan entonces en ninguna parte de la página. Prefiere `fold`.
- En Blade, las pistas (tracks) de las columnas plegadas son un atributo `style`, así que una Content-Security-Policy que rechace los atributos de estilo permite `stack` y no `fold`.
- Los estilos vienen de los tokens (`tokens.css`) en Vue y Blade y de `table.css` en React: actualízalos junto con el componente.

## Celdas en Blade

`@ispaCell('key') ... @endIspaCell` dentro de la etiqueta es el slot `bodyCell` de una columna: cualquier código Blade, dibujado para cada fila con `$record`, `$value` y `$index`, y con las variables de la
página. `{{ }}` escapa como en todas partes. Fuera de la etiqueta de una tabla es un error. Tiene prioridad sobre la prop `cells`, funciones por clave de columna cuyo resultado se escapa salvo que sea `Htmlable`, como lo es una vista.

## Páginas del servidor en Blade

`data-source` recibe un paginador de Laravel tal como es, y sus elementos son las filas.

```blade
<x-ispa::table row-key="id" :columns="$columns" :data-source="$posts" />
```

Un `LengthAwarePaginator` (`paginate()`) también da el total, el tamaño de página, la página actual y el nombre del parámetro de página, así que se puede omitir `pagination`.
Una clave que `pagination` sí indique tiene prioridad, y con `false` no se muestra la paginación. Un `Paginator` o un `CursorPaginator` (`simplePaginate()`,
`cursorPaginate()`) no tiene total: la tabla dibuja las filas y ningún número de página, y `{{ $posts->links() }}` debajo de ella da los botones de anterior y siguiente.
Esto empieza en la versión 2026.12.26; antes, pasa `$posts->items()` con `total` y `pageSize`.

## Comportamiento

- **Paginación.** Diez registros por página, salvo que `pagination` sea `false`. Con un `total` superior al número de registros
  (una página del servidor), los registros se muestran tal cual; en caso contrario, la página se extrae de los registros. La paginación se
  oculta cuando no hay nada que paginar. `pagination.keepOnResize` indica qué se conserva tras cambiar el tamaño de página, igual que en la
  [paginación](pagination.md). Su tamaño sigue al de la tabla (`xs` para small y middle).
- **Evento de cambio.** `change(pagination, filters, sorter, { action, currentDataSource })` al cambiar de página, de tamaño de página o de
  ordenación, con `sorter = { column, columnKey, field, order }`. También se llama a
  `pagination.onChange(page, pageSize)`.
- **Ordenación.** Un clic en una cabecera ordenable, o Enter/Space en su botón de ordenación, recorre ascendente, descendente y ninguno.
  `sorter: true` no ordena los registros: lo hace el servidor. Ordenar desde una página posterior vuelve a la página 1.
- **Selección.** `rowSelection.selectedRowKeys` conserva las claves de otras páginas, así que la selección sobrevive a un cambio de página;
  `onChange(keys, rows)` informa de las filas de todas las páginas vistas. La casilla de la cabecera selecciona las filas habilitadas de la página.
- **Clave de fila.** `rowKey` indica el campo (o, en Vue, es una función) que identifica un registro. Establécelo siempre que las filas se puedan
  seleccionar, expandir, ordenar o paginar: sin él, la clave es la posición contando todas las páginas (`0-1` para un hijo en un árbol), y
  una posición pasa a pertenecer a otro registro después de ordenar o recargar.
- **Teclas en la cabecera.** El botón de ordenación se sitúa junto al texto de la cabecera, así que un campo en el slot `headerCell` conserva sus teclas.
- **Nombres de fila.** `rowLabel` (un campo o una función) da nombre a una fila en su casilla y su control de expansión; sin él se usa el texto de
  la primera columna.
- **Celdas recortadas.** Una celda recortada de una columna con `ellipsis` puede recibir el foco; entonces ajusta las líneas para mostrar todo su texto.
- **Expansión.** El slot `expandedRowRender` añade una columna de expansión de 48px. Los registros con `children` son filas en árbol,
  con una sangría de 15px por nivel y el botón de expandir en la primera columna.
- **Columnas fijas.** Las columnas fijas son sticky; se muestra una sombra en el borde mientras la tabla está desplazada. Un control que recibe el foco se desplaza para salir de detrás de ellas, mediante un
  `scroll-padding` del ancho de las columnas fijas de cada lado, y la tabla se queda donde está para un control de una columna fija. Sin script, Blade usa
  los anchos en píxeles de las columnas. Los lados son los de la pantalla, también de derecha a izquierda. Una página que fija celdas por su cuenta, como en un adaptador
  sin `fixed`, define ella misma el scroll padding.
- **Sin datos.** Se muestra `i-empty` en su aspecto simple con márgenes de 32px, el
  texto `locale.emptyText` o el slot `emptyText`.
- **Carga.** Mientras `loading` muestra el indicador de carga, la tabla permanece en su sitio, atenuada e `inert`: nada en ella admite un
  clic ni el foco, y el foco sale de la fila que lo tenía. Una página que devuelve el foco a una fila después de una recarga lo hace
  cuando `loading` vuelve a estar desactivado.

No se admiten (ninguna página de administración los usaba): filtros de columna, `bordered`, `summary`, `title` ni `footer`.
No se admiten elementos de columna en el slot; escribe `columns`.

## Capa expresiva

Bajo `data-motion="expressive"`, el tinte de una fila aparece y desaparece con un fundido (`transition-colors`, 100ms; 150ms para una fila seleccionada), y la flecha de ordenación activa entra girando (`animate-caret-turn`, 240ms, solo `rotate`). Mientras `loading` está activo, la tabla muestra filas de esqueleto en lugar de la capa con el indicador de carga: una página de ellas, diez como máximo, ocultas para las tecnologías de asistencia, con `aria-busy` en la tabla. Sin ese atributo, la capa con el indicador de carga se mantiene. En ninguna parte de la tabla se usa `backdrop-blur`, así que desplazarse por una página larga no vuelve a pintar todas las filas.
