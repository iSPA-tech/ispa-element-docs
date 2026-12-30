---
summary: "Lista vertical de registros, cada uno dibujado por un slot, con líneas entre ellos."
---
# List

El slot `renderItem` se llama una vez por cada registro de `dataSource` con `{ item, index }`, y
devuelve un `i-list-item`.

- `loading` muestra tres filas de marcador de posición con `aria-busy` y el texto oculto `ispa.list.loading`.
- `split` (true de forma predeterminada) dibuja una línea entre los elementos. `itemLayout="vertical"` apila el contenido y el extra de cada elemento.
- Sin registros, la lista muestra su slot `empty`, o "No data".
- Todo lo que se ponga en el slot predeterminado se muestra después de los registros, así que una página también puede escribir a mano sus elementos `i-list-item`.
- No se admiten: `header`, `footer`, `grid`, `loadMore`, `pagination`.

## Flutter

`IList` recibe `children`, que son `IListItem` u otros widgets, con un `title` y un `action` opcionales
encima del recuadro. `bordered: false` omite el recuadro y `split: false` las líneas. Construye todas las filas, así que
una lista larga debe ir en un `ListView.builder` con sus propios `IListItem`.

## Capa expresiva

No tiene ningún efecto expresivo propio.
