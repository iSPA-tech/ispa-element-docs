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
  clic desmarca los nodos que marcó el primero. Una clave marcada que no está en `treeData` (su nodo aún no se ha cargado) permanece en la lista, salvo que
  `parentKeys` indique que está debajo del nodo que se desmarca: consulta "Claves marcadas que no están cargadas". `unplacedKeys` en la información son
  las claves marcadas de las que nada dice dónde están (Vue, React).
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
llega el nodo, es su propia casilla la que decide. Sin `load-url`, una clave sin nodo no se envía; sin un `name`, solo está en la lista del evento `check`.

## Claves marcadas que no están cargadas

Un árbol que carga sus hijos contiene claves guardadas cuyos nodos no tiene. No puede saber bajo qué nodo está una clave así, y nunca descarta una que no
conoce. **Sin `parentKeys`, desmarcar un padre que no está cargado deja marcadas las claves guardadas que están debajo de él, y se vuelven a enviar.** En un árbol de
permisos, eso es un permiso que la persona cree haber quitado. `data-unplaced` en el árbol es el número de estas claves, y no está cuando no hay ninguna.

`parentKeys` es el padre de cada clave marcada que no está cargada, `{ 'books.write': 'books' }`. Un padre que tampoco está cargado necesita también una entrada. Con él:

- el padre se muestra marcado a medias antes de abrirlo;
- un clic que desmarca el padre, o un nodo superior, quita la clave. Una clave bajo un nodo deshabilitado se queda;
- una clave sin entrada, o con una que no lleva a ningún nodo, se queda y cuenta en `data-unplaced`. Una clave que el servidor ha eliminado es una de estas;
- donde un nodo está cargado, cuenta el propio árbol y no la entrada, así que una entrada antigua no hace daño después de mover un nodo.

Para permisos en Laravel, una consulta da las entradas, y solo las de las claves marcadas van a la página:

```blade
<x-ispa::tree name="rights" checkable load-url="/rights/children" :tree-data="$roots"
  :checked-keys="$role->rights->pluck('id')->all()" :parent-keys="Right::pluck('parent_id', 'id')" />
```

```vue
<i-tree v-model:checked-keys="form.rights" checkable :tree-data="nodes" :load-data="load" :parent-keys="role.parentKeys" />
```

Lo que el árbol no conoce, no lo puede enviar ni mostrar:

- Marcar un padre que no está cargado envía solo la clave del padre. Representa todo lo que hay debajo, así que el servidor concede los permisos que hay debajo, o
  la página carga antes el nodo. Cuando el nodo se carga, sus hijos quedan marcados.
- No se sabe que un hijo deshabilitado que no está cargado está deshabilitado: el servidor comprueba lo que una persona puede cambiar.
- Una página que filtra `treeData` deja nodos fuera. Un padre cuyos hijos restantes están todos marcados está marcado, y representa también a los ocultos. Filtra
  el árbol solo para lectura, o envía las claves de las hojas.

Una página que no debe guardar mientras algo sea incierto entrega `parentKeys` y retiene el formulario mientras el árbol tenga `data-unplaced`.

En el paquete HTML y en lo que se construye sobre él, una clave así es `<input type="hidden" data-part="unloaded" name="rights" value="books.write">`, en el `<li>` de su
padre, o directamente en la etiqueta cuando no se conoce el padre. Los componentes de Svelte y Astro los escriben a partir de `parentKeys`. La página añade la casilla del nodo
sin `checked`: el árbol le da el estado del input.

## Teclado

El árbol lee las teclas solo mientras un nodo tiene el foco. Un campo o un botón en el slot `title` conserva sus propias teclas.

## Líneas y bloques

`showLine` dibuja una línea por el lado izquierdo de cada nivel. `blockNode` hace que la fila sea tan ancha como el árbol.

## Capa expresiva

No tiene ningún efecto expresivo propio: el conmutador sigue las duraciones del ajuste predefinido, que son más cortas, bajo `data-motion="expressive"`.
