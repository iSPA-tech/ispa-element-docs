---
summary: "Campo que elige una o varias opciones de una lista, con búsqueda, tags, grupos de opciones y listas largas."
keyboard:
  - "Abre la lista; se desplaza a la opción habilitada siguiente o anterior"
  - "Abre la lista; elige la opción activa. Enter nunca envía el formulario que rodea al campo"
  - "Abre la lista, cuando no se puede escribir en el campo"
  - "Cierra la lista y conserva el valor"
  - "Cierra la lista y pasa al control siguiente"
  - "Salta dentro de la lista"
  - "multiple y tags: quita el último valor elegido cuando no hay texto escrito"
  - "Un solo valor con allowClear: lo borra mientras la lista está cerrada"
  - "Sin búsqueda: salta a la opción que empieza por las letras escritas"
reduced:
  - "Aparece al instante"
  - "Gira al instante"
---
# Select

Elige de una lista. `v-model` contiene el valor elegido; en los modos `multiple` y `tags`, un array.

## Opciones

- `options`: valores, `{ label, value, disabled }` o grupos `{ label, options: [...] }`. `fieldNames` cambia el nombre
  de esos campos (`{ label: 'name', value: 'id', options: 'children', groupLabel: 'title' }`).
- O coloca elementos `i-select-option` en el slot, dentro de `i-select-opt-group` o fuera de él. El select los lee y
  dibuja las filas él mismo, así que `v-for` y `v-if` funcionan como en cualquier elemento.
- Un objeto de opción también puede llevar `description` (una segunda línea) y `avatar` (la URL de una imagen, o `''` para las
  iniciales de la etiqueta). Consulta "Avatar y segunda línea" más abajo.
- Los valores deben ser únicos: el select encuentra cada opción por su valor.
- Cuando la página pasa una lista nueva mientras el select está abierto, la opción activa sigue activa mientras siga estando en la
  lista. Después de escribir texto nuevo, la primera coincidencia pasa a ser la activa.
- El slot `option` dibuja una fila a partir de los campos de la opción. El valor elegido muestra el contenido o la
  etiqueta de la propia opción.

## Avatar y segunda línea

Una opción con `description` o `avatar` se dibuja como una fila de dos líneas, de 48px de alto: una imagen redonda de 24px (las iniciales de las
dos primeras palabras de la etiqueta cuando `avatar` es `''`), la etiqueta y, debajo, la descripción en un tono atenuado. Todas las filas de la
lista comparten esa altura, así que una lista larga sigue dibujando solo las filas cercanas a la posición de desplazamiento. En el campo, el valor
elegido muestra solo la etiqueta; en los modos `multiple` y `tags`, un tag muestra además un avatar de 16px. El slot `option`, cuando
se proporciona, dibuja la fila completa como antes.

La opción resaltada recibe el nombre `label, description` (el `aria-label` de la opción, de modo que `aria-activedescendant` lee
ambas); la imagen es decorativa. El filtro predeterminado también busca en la etiqueta y en la descripción de estas opciones,
así que al escribir un nombre de usuario se encuentra a la persona. Para el selector de personas del panel de administración: la etiqueta es el nombre de la persona y la descripción, el
nombre de usuario. El `select` de Blade admite las mismas claves en su forma con búsqueda y en la múltiple; el `<select>` nativo que dibuja
sin `show-search`, `multiple` ni `mode="tags"` muestra solo la etiqueta.

## Búsqueda

`showSearch` permite que la persona escriba en el campo. La lista se filtra por `optionFilterProp` (de forma predeterminada, el
`value` de la opción; lo habitual es elegir `label`, y `children` es el texto de un
`i-select-option`). `filterOption` admite una función `(input, option)` para aplicar otra regla, o `false` para no filtrar:
en ese caso la página responde al evento `search` con opciones nuevas, para una búsqueda en el servidor. Elegir una opción o
cerrar la lista vacía el texto escrito sin emitir un evento `search`, así que la página restablece sus opciones en
`dropdownVisibleChange` cuando vuelve a necesitar la lista completa.

Sin `showSearch` no se puede escribir en el campo, y una letra salta a la opción que empieza por ella.

## Varios valores

`mode="multiple"` muestra los valores elegidos como tags y mantiene la lista abierta. `mode="tags"` además admite lo que la
persona escribe: Enter lo añade, y cada uno de los `tokenSeparators` termina un tag al escribir o al pegar.
`maxTagCount` muestra esa cantidad de tags y cuenta el resto. El slot `tagRender` dibuja un tag
(`{ label, value, closable, onClose }`).

## Nada que elegir

Cuando no hay opciones, la lista muestra la cadena `ispa.select.empty` ("No data"), el texto de `notFoundContent` o el
slot `notFoundContent`. Con `:not-found-content="null"` no se muestra ninguna lista; la lista aparece junto al campo cuando llegan
opciones mientras el select está abierto.

## Forma del valor

`undefined` y `null` significan que no hay nada elegido. Un texto vacío significa lo mismo, salvo que alguna opción tenga el valor `''`
("All"): en ese caso esa opción está elegida.

`labelInValue` hace que el valor sea `{ value, label }`, así que un valor que ya no está entre las opciones sigue mostrando una
etiqueta. `change` lleva el valor y la opción (o las opciones). Al borrar un select de un solo valor
se emite `undefined`.

## Listas largas

Por encima de 200 opciones, en el documento solo están las filas cercanas a la posición de desplazamiento, así que escribir en una lista de miles
de elementos sigue siendo rápido. En ese caso las opciones llevan `aria-setsize` y `aria-posinset`.

## Teclado y tecnologías de asistencia

El input es el combobox: `aria-expanded`, `aria-controls` y `aria-activedescendant` apuntan a la lista y
a su opción activa, y el foco nunca sale del campo. El propio input permanece vacío, así que un texto oculto (`value-text`) con las etiquetas de
todas las opciones elegidas lo describe (`aria-describedby`, después de un id que proporcione la página). El botón de borrar y los botones de los tags no son
paradas de tabulación: con el teclado se borra con Backspace o Delete. El botón de borrar ocupa el lugar de la flecha mientras el
puntero está sobre el campo, y siempre en una pantalla sin hover.

## En un formulario

Informa de los cambios y de las pérdidas del foco al elemento de formulario mediante la opción `formField` del plugin, igual que `i-input`. El mensaje que muestra el
elemento de formulario describe el input, después de las etiquetas elegidas. En un formulario deshabilitado, el select se ve y se comporta como deshabilitado. Dentro de un
elemento de formulario ocupa todo el ancho; en otros lugares es tan ancho como necesite, con un mínimo de
120px, salvo que una clase en el elemento raíz establezca un ancho.

El select de Blade con `multiple` o `mode="tags"` no envía nada cuando está vacío, así que un `x-ispa::form` que hace POST envía además
el campo oculto `_ispa_fields[]` con su nombre. Después de una petición fallida, un valor ausente significa entonces "vaciado" solo cuando ese
nombre está en los datos de entrada anteriores (old input); cuando se envió otro formulario de la página, el select conserva el valor que da la página. Un select
deshabilitado no tiene marcador. Un formulario GET y un `<form>` que escriba la propia página no envían nada adicional, y en ellos un valor ausente mantiene
el valor de la página. El código del servidor que guarde `$request->all()` debe dejar fuera `_ispa_fields`.

## Capa expresiva

Bajo `data-motion="expressive"`, el panel aparece con un fundido y un aumento de escala desde su ancla (`animate-pop-in`, 160ms), con el origen de la escala según `data-placement`, de modo que un panel que se haya volteado por encima de su ancla crece desde abajo. Bajo `data-look="expressive"` es una superficie esmerilada (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). No tiene animación de salida: al cerrarse se quita al instante, así que no queda ningún panel a medio desvanecer. Las primeras ocho opciones además aparecen con un fundido escalonado cada 15ms.
