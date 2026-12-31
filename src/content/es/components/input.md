---
summary: "Campo de texto de una sola línea con botón opcional para borrar, contador de caracteres, conmutador de contraseña, botón de búsqueda y texto adjunto antes o después."
keyboard:
  - "Emite pressEnter; un campo de búsqueda emite además search con su texto"
  - "Se desplaza al campo siguiente: los botones de borrar y de búsqueda no son paradas de tabulación"
  - "En el botón de mostrar contraseña: muestra u oculta la contraseña; el foco permanece en el botón"
  - "Con una sugerencia visible, el botón de la dirección que tiene el foco la coloca en el campo"
reduced:
  - "Cambia de estado al instante"
---
# Input

Un campo de texto de una sola línea. `v-model` contiene su texto.

## Valor y eventos

- `update:modelValue` lleva el texto.
- `change` e `input` llevan el evento nativo, en cada pulsación de tecla: una página que
  lee `$event.target.value` sigue funcionando.
- Mientras un método de entrada está componiendo (Telex vietnamita, pinyin), no se emite nada hasta que termina la composición. El campo conserva el
  texto que se está componiendo cuando se vuelve a renderizar, y un Enter que confirma la composición no cuenta como búsqueda. Un campo que pierde el foco
  en medio de una palabra emite el texto tal como está. En React, `onChange` se ejecuta con cada pulsación de tecla, como hace React, y `onPressEnter`
  y `onSearch` dejan fuera el Enter del método de entrada.
  Limitación en Vue: un envío en medio de una composición con el foco todavía en el campo, como con `requestSubmit()` en un script, envía el texto anterior a ella.
- Un teclado sin composición (UniKey, el teclado vietnamita de macOS en algunos campos) corrige una palabra borrando y escribiendo: cada paso es
  un evento propio. Una página que busca con `input` espera un momento, o descarta las respuestas de textos anteriores.
- El texto nunca se reescribe a otra forma de Unicode: lo que se pegó es lo que se envía.
- `pressEnter` lleva el evento de teclado. Con `type="search"`, Enter, el botón de búsqueda y el botón de borrar
  emiten además `search` con el texto.
- `defaultValue` es el texto inicial cuando no hay ningún valor enlazado.

## Partes

- `allowClear`: un botón que vacía el campo, visible mientras el campo tiene un valor y se puede editar.
- `showCount`: el número de caracteres, contados como los cuenta una persona (un emoji es uno), y el límite cuando hay
  `maxlength`.
- `type="password"`: un botón muestra y oculta la contraseña y mantiene el cursor de texto donde estaba. Su nombre sigue siendo
  "Show password", y `aria-pressed` indica si la contraseña se ve.
  Con `visibilityToggle="false"` se omite.
- `type="search"`: el campo termina con un botón de búsqueda.
- Los slots `prefix` y `suffix` se sitúan dentro del campo. `addonBefore` y `addonAfter` (texto o slot) se adjuntan
  por fuera.

Los botones de borrar y de búsqueda no son paradas de tabulación: Tab va de un campo a otro, y con el teclado se borra seleccionando el texto
y eliminándolo, y se busca con Enter. El botón de contraseña sí es una parada de tabulación, porque ninguna tecla hace su trabajo.

## Sugerencia de correo electrónico

Con `type="email"` y `suggest`, el campo revisa lo que se ha escrito cuando pierde el foco. Si la parte que sigue a la última
`@` está a una o dos ediciones de un dominio de correo conocido (letras intercambiadas, que faltan, duplicadas o equivocadas; `gmial.com` en lugar de
`gmail.com`), una línea debajo del campo muestra `ispa.input.email-suggest`, con `{email}` como un botón que contiene la dirección
corregida completa. El botón la coloca en el campo y devuelve el foco al campo.

- Los dominios conocidos son `gmail.com`, `yahoo.com`, `yahoo.com.vn`, `outlook.com`, `hotmail.com`, `icloud.com` y
  `live.com`. `suggestDomains` sustituye la lista.
- No aparece ninguna línea para una dirección cuyo dominio está en la lista, un dominio que no se parece a ninguno de la lista (`company.vn`), un valor vacío ni un
  valor sin `@`.
- La línea está en una región dinámica (live region) de tipo polite que ya existe en la página antes de la primera sugerencia. Al escribir, la línea desaparece.
- Es una pista, nunca una regla: el campo no pasa a estado de error, no se valida nada y el formulario se envía igualmente con lo que
  se haya escrito. El helper `suggestEmailDomain` del paquete core hace la comparación.
- Con `suggest` activado, la fila del campo mantiene su altura y la línea de la sugerencia se coloca debajo de ella. Sin él no cambia nada.

## En un formulario

El campo informa al elemento de formulario que lo rodea de cada cambio y de cada pérdida del foco, mediante la opción `formField` del plugin.
Dentro de otro formulario, pasa como `formField` el hook de contexto del elemento de ese formulario; así se ejecutan las reglas del elemento y su estado de error colorea el campo. `status` (`error` o `warning`) establece el estado a mano
y prevalece sobre el elemento de formulario.
El mensaje que muestra el elemento de formulario describe el input nativo (`aria-describedby`).

## Atributos

`class` y `style` van al elemento raíz. Todo lo demás va al input nativo: `autocomplete`, `inputmode`,
`name`, `aria-*`, `data-*` y los listeners como `@keydown`.

## Tamaños

Una sola escala para todos los controles: `xs` 24px, `sm` 28px, `base` 32px (predeterminado), `md` 36px, `lg` 40px. Un input `base` es
tan alto como un botón `base`. Un tamaño desconocido se renderiza como `base`.

## Capa expresiva

Bajo `data-motion="expressive"`, el contorno de foco crece desde 0 durante `duration-fast` (150ms) en lugar de aparecer de golpe. Sin ese atributo no cambia nada.
