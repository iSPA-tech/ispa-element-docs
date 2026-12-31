---
summary: "Lista expandible de nodos anidados, con selección, casillas de verificación opcionales, líneas de conexión e hijos que se cargan cuando se abre un nodo."
keyboard:
  - "Pasa al nodo visible siguiente o anterior"
  - "En un padre cerrado: lo abre; en un padre abierto: pasa a su primer hijo"
  - "En un padre abierto: lo cierra; en un hijo o en un nodo cerrado: pasa a su padre"
  - "Primer y último nodo visible"
  - "Selecciona el nodo que tiene el foco; con checkable y selectable en false, lo marca"
  - "Marca o desmarca el nodo que tiene el foco; sin checkable, lo selecciona"
  - "Una sola parada de tabulación para todo el árbol: el nodo que tiene el foco"
reduced:
  - "Gira al instante"
---
# Tree

Un treeview de WAI-ARIA: una sola parada de tabulación, las teclas de flecha mueven el foco entre los nodos y las filas tienen
`aria-level`, `aria-setsize` y `aria-posinset`.

## Datos

- `treeData`: `{ key, title, children, isLeaf, disabled }`. `fieldNames` les cambia el nombre (`{ key: 'uuid', title: 'name', children: 'kids' }`).
- El slot `title` recibe el nodo de datos (todos sus campos, con `key` y `title` definidos según `fieldNames`).
- `defaultExpandAll` abre todos los nodos cuando no se proporciona `expandedKeys`.
- Sin datos, se muestra el slot `empty`, o `ispa.tree.empty`.

## Estado

- Con `selectable` en false no se selecciona nada y las filas no tienen `aria-selected`; en un árbol con casillas de verificación, un clic en una fila
  la marca.
- `expandedKeys`, `selectedKeys` y `checkedKeys` se pueden enlazar con `v-model:expandedKeys` y así sucesivamente, o dejar
  sin enlazar: en ese caso, el árbol conserva su propio estado.
- `select(selectedKeys, { selected, node, selectedNodes, event })`: al hacer clic en un nodo seleccionado, no queda nada seleccionado.
- `check(checkedKeys, { checked, node, checkedNodes })`: al marcar un padre se marcan todos los nodos que están debajo de él; un padre está
  marcado cuando lo están todos sus hijos, y marcado a medias cuando solo lo están algunos. Un nodo deshabilitado, y todo lo que hay debajo de él, conserva
  su estado cuando se hace clic en un padre; ese padre permanece marcado a medias hasta que el nodo deshabilitado también esté marcado, y un segundo
  clic desmarca los nodos que marcó el primero. Una clave marcada que no está en `treeData` (su nodo aún no se ha cargado) permanece en la lista.
  Una clave que el servidor ha eliminado nunca obtiene un nodo, y la persona no puede quitarla. Cuando el servidor rechace esas claves, descártalas cuando todo esté cargado:
  `checkedKeys = checkedKeys.filter((key) => allKeys.has(key))`.
- `expand(expandedKeys, { expanded, node })`.
- `node` es el nodo de datos envuelto: sus campos, `key`, `title` y `dataRef` (el propio nodo de datos, que
  una página puede cambiar).

## Carga

Con `loadData(node)`, se puede abrir un nodo que no tiene hijos y no es `isLeaf: true`: el nodo muestra un indicador de carga y
`aria-busy`, y `loadData` se llama una vez para él. La página pone los hijos en `treeData` cuando los tiene. Un nodo que
ya tiene hijos no se carga. Si la promesa se rechaza, el nodo se vuelve a cerrar y su fila muestra "Could not load" con un botón Retry. Un nodo que pierde sus hijos cuando
se actualizan los datos se vuelve a cargar.

En Blade, con `load-url` y un `name`, una clave de `checked-keys` cuyo nodo aún no se ha cargado se envía desde el principio, también sin script; cuando
llega el nodo, es su propia casilla la que decide. El árbol no puede saber bajo qué nodo está una clave así, en ningún paquete: desmarcar un padre que no está cargado
deja marcadas las claves guardadas que están debajo de él. Abre primero el nodo, o deja que el servidor las descarte. Sin `load-url`, una clave sin nodo no se envía.

## Teclado

El árbol lee las teclas solo mientras un nodo tiene el foco. Un campo o un botón en el slot `title` conserva sus propias teclas.

## Líneas y bloques

`showLine` dibuja una línea por el lado izquierdo de cada nivel. `blockNode` hace que la fila sea tan ancha como el árbol.

## Capa expresiva

No tiene ningún efecto expresivo propio: el conmutador sigue las duraciones del ajuste predefinido, que son más cortas, bajo `data-motion="expressive"`.
