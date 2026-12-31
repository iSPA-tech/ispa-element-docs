---
summary: "Campo que elige una o varias opciones de una lista, con búsqueda, tags, grupos de opciones y listas largas."
keyboard:
  - "Abre la lista; se desplaza a la opción habilitada siguiente o anterior"
  - "Abre la lista; elige la opción activa. Enter nunca envía el formulario que rodea al campo"
  - "Abre la lista, cuando no se puede escribir en el campo"
  - "Cierra la lista, descarta el texto escrito y conserva el valor"
  - "Cierra la lista y pasa al control siguiente; en el modo tags, el texto escrito se convierte en un tag"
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

La opción recibe su nombre de sus dos líneas, la etiqueta y después la descripción, así que `aria-activedescendant` lee ambas; la
imagen es decorativa. El filtro predeterminado también busca en la etiqueta y en la descripción de estas opciones,
así que al escribir un nombre de usuario se encuentra a la persona. Para el selector de personas del panel de administración: la etiqueta es el nombre de la persona y la descripción, el
nombre de usuario. El `select` de Blade admite las mismas claves en su forma con búsqueda y en la múltiple; el `<select>` nativo que dibuja
sin `show-search`, `multiple` ni `mode="tags"` muestra solo la etiqueta.

## Búsqueda

`showSearch` permite que la persona escriba en el campo. La lista se filtra por `optionFilterProp` (de forma predeterminada, el
`value` de la opción; lo habitual es elegir `label`, y `children` es el texto de un
`i-select-option`). `filterOption` admite una función `(input, option)` para aplicar otra regla, o `false` para no filtrar:
en ese caso la página responde al evento `search` con opciones nuevas, para una búsqueda en el servidor. Elegir una opción o
cerrar la lista vacía el texto escrito sin emitir un evento `search`, así que la página restablece sus opciones en
`dropdownVisibleChange` cuando vuelve a necesitar la lista completa. El valor elegido conserva la etiqueta de su opción cuando la siguiente respuesta no la incluye.

### Una búsqueda en un servidor

```vue
<script setup>
const answer = ref({ query: '', people: [] })
let latest = 0
async function search(query) {
  const request = ++latest
  loading.value = true
  try {
    const people = await api.people(query)
    if (request === latest) answer.value = { query, people }
  } catch {
    // The person has to hear of it, and nothing old may look like a result.
    if (request === latest) answer.value = { query, people: [] }
  } finally {
    if (request === latest) loading.value = false
  }
}
</script>

<i-select show-search :filter-option="false" :options="answer.people" :options-for="answer.query" :loading="loading" @search="search" />
```

`optionsFor` es el texto al que responden las `options`. Mantén ambos en un solo valor, para que cambien juntos. Mientras la persona haya escrito otro texto, las
opciones siguen visibles pero están deshabilitadas: Enter, las flechas y un clic no toman un resultado de la búsqueda anterior como si fuera de la nueva, y Enter no envía
el formulario. Cuando `optionsFor` coincide con el texto escrito, la primera opción es la activa: después de una respuesta, también cuando es el mismo array que había antes, y de inmediato cuando se
corrige un error de escritura. Los espacios alrededor del texto no cuentan.

- Una respuesta que llega demasiado tarde, una espera antes de la petición y una petición cancelada no necesitan nada más: las opciones son de otro texto.
- Después de una petición fallida, establece una lista vacía para el texto e indica en `notFoundContent` que ha fallado. Con la lista anterior y el texto anterior, las
  opciones permanecen deshabilitadas hasta la siguiente respuesta.
- Una página que no busca por debajo de cierto número de caracteres también establece una lista vacía para un texto así, e indica en `notFoundContent` cuántos necesita.
  De lo contrario, la persona solo ve filas deshabilitadas.
- Una función `filterOption` recibe el texto sin los espacios que lo rodean, y la opción tal como la entregó la página.
- Después de una elección, y cuando la lista se cierra, el campo vuelve a quedar vacío sin una búsqueda. Entonces se pueden elegir las opciones de la última búsqueda, y también las de `''`.
- Los valores que ya están elegidos no se tocan, y en el modo `tags` se puede añadir en cualquier momento el propio texto, o la opción listada que tenga exactamente ese nombre.

Sin `optionsFor`, el select se guía por lo que ve. Después de escribir texto nuevo, ninguna opción está activa hasta que la página pasa un array `options` nuevo, así que Enter
no elige nada, salvo en el modo `tags`, donde elige el propio texto; y mientras `loading` es true y las opciones son las mismas que antes, también están deshabilitadas. Eso no cubre una página que construye un array
`options` nuevo en cada renderizado y no activa `loading` mientras espera para enviar la petición, ni una respuesta tardía, ni una petición fallida. Pasa `optionsFor` en esos casos. Lo
mismo vale para una página que construye el array en su plantilla, como con `:options="rows.map(…)"`: cada redibujado crea un array nuevo con las filas anteriores, que parece
una respuesta.
Con `filterOption` en true o como función, el select filtra por sí mismo y nada de esto se aplica.

### Opciones de un servidor en Blade

`remote` es la dirección que da las opciones. El combobox le pide las primeras opciones cuando se abre la lista y, después, las del texto escrito. La página no escribe
ningún script, y el formulario envía el id.

```blade
<x-ispa::select name="student_id" placeholder="Name or email" allow-clear
    :remote="route('students.options')" :remote-map="['value' => 'id', 'label' => 'name', 'description' => 'email']"
    :value="$enrolment->student_id"
    :options="fn (array $ids) => Student::whereKey($ids)->get(['id as value', 'name as label'])" />
```

```php
Route::get('students/options', function (Request $request) {
    Gate::authorize('viewAny', Student::class);
    $text = $request->validate(['q' => 'nullable|string|max:80'])['q'] ?? '';

    return Student::where('name', 'like', '%'.addcslashes($text, '%_\\').'%')->orderBy('name')->orderBy('id')->simplePaginate(20, ['id', 'name', 'email']);
})->middleware(['auth', 'throttle:120,1'])->name('students.options');
```

- **El primer valor.** `options` como función recibe los valores elegidos y da sus opciones: las del registro, o las de la última petición cuando el formulario vuelve con
  errores. No se llama cuando no hay nada elegido. Los valores de la última petición vienen del navegador, así que aplica a la función los mismos límites que a la ruta. Un valor sin opción se muestra tal cual.
- **La petición** es un `GET` con el texto escrito en `q`, o en el parámetro de `remote-param`, junto a los parámetros que la dirección ya tiene. Indica `Accept: application/json`,
  así que Laravel responde con un estado y no con una redirección a la página de inicio de sesión. El navegador envía sus cookies al mismo origen.
- **La respuesta** es una lista, o un objeto con la lista en `data`, como la escribe un paginador o un API resource. Un elemento tiene `value` y `label`, y puede tener `description` y `disabled`.
  `remote-map` indica otras claves, con puntos para las anidadas; `items` y `next` indican la lista y la dirección de la página siguiente. Se muestra una segunda línea cuando el mapa tiene `description`.
- **Más páginas.** Con `next_page_url` o `links.next`, la página siguiente se añade cuando la persona llega al final de la lista. Solo se usan los parámetros de esa dirección, así que puede faltarle el texto
  y puede haberla escrito una aplicación detrás de un proxy. Ordena la consulta por algo único, como el id al final.
- `debounce` son 300 ms sin pulsar una tecla; `min-length` pide antes ese número de caracteres y lo indica. Mientras se pide un texto nuevo, las opciones anteriores se ven atenuadas y no se pueden elegir. Una respuesta anterior
  que llega la última se descarta, también cuando el servidor siguió trabajando después de cancelarse la petición.
- Una petición fallida lo indica en la lista; Enter o una pulsación sobre la línea vuelve a intentarlo. Textos: `element.select.loading`, `error` y `short` de los archivos de idioma.
- Todos los nombres se escriben como texto, nunca como HTML.
- Para una dirección que depende de otro campo, vincula `x-bind:data-remote` en el select. El valor elegido se conserva: vacíalo con `x-model` cuando ya no encaje.
- Quién puede ver las opciones, y cuántas peticiones puede enviar una persona, lo tiene que decidir la ruta. La ruta también tiene que comprobar el id enviado: una persona puede enviar cualquiera.
- No vale para `mode="tags"` ni para grupos. Sin JavaScript, el campo muestra su primer valor y lo envía.

### Texto de un método de entrada

Un teclado Telex vietnamita o un teclado pinyin puede componer una palabra antes de que sea definitiva. Durante ese tiempo, el campo muestra el texto y el select filtra sus propias
opciones con él, en todos los paquetes web.

- `search` (`onSearch` en React) no sigue cada paso. Lleva el texto cuando la composición termina, al instante, o cuando el texto lleva
  400 ms sin cambiar en medio de ella. Cada texto llega una vez. En Android, la mayoría de los teclados componen cada palabra, también en inglés: una persona que escribe `heron` y espera obtiene resultados.
- Después de esa pausa, la respuesta se lista, y se puede elegir con Enter cuando la composición ha terminado, o con una pulsación.
- Lo que un servidor encontró para el texto anterior no se toma con Enter, tampoco cuando esa respuesta llega durante la composición.
- Una tecla que pertenece al método de entrada (Enter, Escape, las flechas) no elige nada, no añade ningún tag y no cierra nada, y un separador termina un tag solo cuando la
  composición ha terminado.
- Las letras se comparan por lo que son y no por cómo se guardan sus signos diacríticos: "Đặng" encuentra un nombre cuyos signos se guardan separados, como en un nombre de archivo de macOS. El texto en sí
  se transmite tal como se escribió. `optionsFor` se compara del mismo modo.
- En Vue y Blade los signos cuentan: `dang` no encuentra "Đặng". React, HTML, Svelte y Astro sí lo encuentran. Una función `filterOption` puede decidir otra cosa.

React: `onSearch` informa de lo que se escribe y se borra. No hay ningún evento de apertura ni de cierre, y el botón de borrar y una elección vacían el texto sin
`onSearch`; en Vue, el botón de borrar emite `search` con un texto vacío. Una página que quiera recuperar la lista completa después de una elección la carga en `onChange`.

Sin `showSearch` no se puede escribir en el campo, y una letra salta a la opción que empieza por ella.
En Svelte, Astro y HTML, el select filtra sus propias opciones y no tiene búsqueda en un servidor.

## Varios valores

`mode="multiple"` muestra los valores elegidos como tags y mantiene la lista abierta. `mode="tags"` además admite lo que la
persona escribe: Enter lo añade, y cada uno de los `tokenSeparators` termina un tag al escribir o al pegar.
Una persona que escribe un tag y sigue adelante sin pulsar Enter quiere ese tag. Por eso el texto escrito se convierte en uno, sin los espacios que lo rodean, cuando el foco sale del
campo, cuando una pulsación junto al campo cierra la lista y en un envío que deja el foco en el campo, como `requestSubmit()` (Vue y Blade). Un
texto que coincide con el nombre de una opción toma esa opción. Un tag que ya está elegido se mantiene, y el texto desaparece. El nombre de una opción deshabilitada se descarta, como antes:
no hay ningún mensaje para ello. Escape descarta el texto, una pulsación sobre una opción toma la opción en su lugar, y otra ventana que pase al frente no cambia
nada. Con la pulsación que sale del campo, el valor cambia de inmediato y el tag se dibuja cuando la pulsación ha terminado, para que ningún botón se aparte
de debajo del puntero. En el modo `multiple`, el texto es solo una búsqueda y se descarta.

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

La lista toma su nombre del campo (Vue, React, Blade): su `aria-label`; si no, el texto de su `<label>`; si no, el placeholder.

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
