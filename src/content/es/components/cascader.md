---
summary: "Campo que elige una ruta en un árbol de opciones, con una columna por nivel, búsqueda y varias rutas a la vez."
keyboard:
  - "Abre el menú; pasa a la opción habilitada siguiente o anterior de la columna"
  - "Abre la rama y pasa a su columna"
  - "Vuelve a la columna del nivel superior"
  - "Primera y última opción habilitada de la columna"
  - "Abre el menú; elige la opción resaltada (una rama se abre, una hoja se elige y se cierra el menú; con changeOnSelect una rama también se elige; con multiple se marca, también si es una rama)"
  - "Igual que Enter cuando no se puede escribir en el campo"
  - "Cierra el menú y conserva el valor"
  - "Cierra el menú y pasa al control siguiente"
  - "Con multiple: quita la última ruta elegida cuando no hay texto escrito"
  - "Un solo valor: borra el valor cuando no hay texto escrito, con allowClear"
reduced:
  - "Aparece al instante"
  - "Gira al instante"
---
# Cascader

`v-model` contiene una ruta de valores (`[2, 22]`); con `multiple`, un array de rutas.

## Opciones

- `options`: `{ label, value, disabled, children }`. `fieldNames` cambia el nombre de los campos (`{ label: 'name', value: 'id', children: 'kids' }`).
- `change(value, selectedOptions)` entrega las opciones tal como las escribió la página, una por cada nivel de cada ruta.
- El campo muestra la ruta elegida con ` / ` entre las etiquetas; una copia oculta describe el input con ella.

## Cómo se elige

- Hay una columna por cada nivel abierto. Un clic en una rama la abre; un clic en una hoja elige la ruta y cierra el menú.
- `changeOnSelect` hace que una rama también sea una opción: al hacer clic en ella se elige y se abre su columna, y el menú sigue abierto hasta que se elige una hoja.
- Una opción deshabilitada no se puede elegir ni abrir, y tampoco nada de lo que tiene debajo: ni en una búsqueda ni al marcar una opción superior.
- `multiple`: cada fila tiene una casilla de verificación. Marcar una rama marca todas las hojas habilitadas que tiene debajo. Cuando todas las hojas de una rama están
  marcadas, el valor contiene la propia rama (`[2]`); si se desmarca una de sus hojas, contiene las demás. Las
  rutas elegidas se muestran como tags. Una ruta que no está en `options` (todavía no cargada) no tiene tag y permanece en el valor.
- Al borrar, el valor queda vacío (`undefined`, `[]` con `multiple`) y se emite `change` sin opciones.

## Búsqueda

Con `showSearch`, al escribir se listan las rutas cuyas etiquetas contienen el texto (`Japan / Osaka`), sin distinguir mayúsculas de minúsculas. Enter elige la
ruta resaltada. Mientras un método de entrada está componiendo, sus teclas no eligen nada, y `search` espera a que termine o a una pausa de 400 ms. `showSearch` puede ser `{ filter(inputValue, path) }`; la ruta es un array con las opciones. Con
`changeOnSelect`, también se listan las ramas. Cuando no hay coincidencias se muestra `notFoundContent`.

## Capa expresiva

El menú surge desde el campo y adopta la superficie esmerilada bajo los atributos opcionales, igual que el select.
