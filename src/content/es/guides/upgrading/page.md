---
title: Actualización
description: Cómo se numeran las versiones de iSPA Element, qué acepta un rango de versiones y qué cambia después de la 2026.12.18.
---

Una actualización tiene cuatro pasos:

1. Lee las secciones de esta página sobre las versiones que hay entre la tuya y la nueva. Primero están los cambios más recientes y después los anteriores, en su orden.
2. Haz commit de tu trabajo, para poder volver atrás.
3. Pon **todos** los paquetes de iSPA Element en exactamente el mismo número, con la herramienta de abajo o a mano.
4. Compila, ejecuta tus pruebas y revisa las páginas con formularios, diálogos y fechas. La mayoría de los cambios de comportamiento están ahí.

En un proyecto Laravel con Blade, el paquete de Composer y los paquetes de npm van juntos. La herramienta solo cambia los paquetes de npm:

```bash
composer require ispa-tech/element-blade:<version>
npm install --save-exact @ispa-tech/element-alpine@<version> @ispa-tech/element-tokens@<version>
php artisan view:clear
npm run build
```

Si el proyecto también tiene `@ispa-tech/element-contracts`, o la skill para agentes de programación, actualízalos al mismo número.

## Actualizar con la herramienta

A partir de la versión 2026.12.26, `@ispa-tech/element-codemod` mantiene sincronizada la versión de iSPA Element de un proyecto y de sus workspaces. Ejecútalo en la carpeta del proyecto:

```bash
npx @ispa-tech/element-codemod check                            # what the project has, and where the numbers disagree
npx @ispa-tech/element-codemod upgrade --version 2027.1.1 --dry-run   # what would change, and what to act on; nothing is written
npx @ispa-tech/element-codemod upgrade --version 2027.1.1       # writes package.json and prints the install command
# run the printed install command yourself: it writes the lock file
npx @ispa-tech/element-codemod verify
git diff                                                        # review, test, commit: the tool commits nothing
```

`2027.1.1` representa la versión a la que pasas. Escríbela sin ceros iniciales: `2027.01.01` se rechaza.

- La actualización fija `dependencies`, `devDependencies` y `optionalDependencies` en el número exacto. Solo cambia los archivos `package.json` y no ejecuta ninguna instalación. Hasta que ejecutes el comando que imprime, `check` indica que el archivo de bloqueo está desactualizado.
- `undo` restaura los archivos `package.json`. Restaurar el archivo de bloqueo te toca a ti, con git o con otra instalación.
- Solo se informa de esto, nunca se cambia: `peerDependencies`; las entradas `workspace:`, `file:`, `link:`, de git, de URL, de alias y `catalog:`; `overrides` y `resolutions`; el paquete de Composer `ispa-tech/element-blade`; el paquete de Flutter `ispa_element`; los archivos de bloqueo.
- Los cambios sin commit en un manifiesto o en un archivo de bloqueo, o una carpeta sin git, detienen la actualización. `--allow-dirty` sigue adelante.
- El código de salida `0` significa que todo está bien, `1` que algo no coincide y `2` que la herramienta se negó o falló.

El [readme del paquete](https://github.com/iSPA-tech/ispa-element/tree/main/packages/codemod#readme) tiene las demás opciones, como `--offline`, `--json` y `--report`.

## Cambios en 2026.12.28

Nada del código de una aplicación web tiene que cambiar. Los ajustes nuevos están desactivados hasta que los uses. Mira los dos primeros puntos si tienes pruebas, y la última parte si tienes una aplicación para teléfono.

- **La lista de un select** tiene el nombre de la etiqueta de su campo, en Vue, React y Blade. Antes tenía el placeholder. Una prueba que busque `getByLabel('Country')` puede encontrar dos elementos: usa `getByRole('combobox', { name: 'Country' })`.
- **El mensaje de debajo de un campo** empieza 2 px más abajo, y 6 px más abajo en Blade. Las capturas de las pruebas pueden diferir.
- **Blade y el paquete de npm `@ispa-tech/element-alpine`** tienen que actualizarse a la vez, porque las vistas nuevas necesitan el script nuevo.

**Novedades, si las quieres:**

| Qué | Dónde | Lee |
| --- | --- | --- |
| Una tabla que muestra etiquetas y valores en un cuadro estrecho: `stack`, `fold`, `label`, `caption` | Vue, React, Blade | [Una tabla en un teléfono y en un drawer](/guides/responsive-table) |
| Un hook para formularios: `useIspaForm` | React | [Formularios en React](/guides/react-form) |
| Solo los estilos que usas: `@ispa-tech/element-react/styled` | React | [Solo los estilos que usas](/getting-started/react#solo-los-estilos-que-usas) |
| Un select que consulta tu aplicación: `remote` | Blade | [Elige entre muchos registros en Blade](/guides/blade-remote-select) |
| Los errores de una respuesta 422 en los campos: `$ispaErrors` | Blade | [Muestra los errores del servidor en un formulario](/guides/server-errors#un-formulario-blade-que-envia-un-script) |
| Otros formatos para escribir: `inputFormats` | Vue, React, Blade | [Fechas y horas](/guides/dates#otros-formatos-para-escribir) |
| Sin `'unsafe-eval'`, con `@alpinejs/csp` | Blade | [Blade sin unsafe-eval](/guides/existing-project#blade-sin-unsafe-eval) |
| `destroyOnClose` en un modal | React | [Formularios y diálogos que guardan](/getting-started/react#formularios-y-dialogos-que-guardan) |
| `routeLinks` para el router de tu aplicación | React, Vue | [Next.js](/getting-started/react#next-js) |
| El nivel del título de un alert: `headingLevel` | Vue, React, Svelte, Astro, Blade | [Alert](/components/alert) |

**Trabajo propio que puedes quitar:**

- Blade: la línea `@source` de `element-blade/src`, y la regla de CSS que daba a un checkbox y a un radio su contorno de foco junto a `@tailwindcss/forms`.
- Blade: un campo de búsqueda con botones de opción en lugar de un select para muchos registros.
- React: tu propio estado para los valores, los mensajes y el botón ocupado de un formulario.
- Vue, React, Blade: una segunda lista de tarjetas para teléfonos junto a la tabla.
- Tailwind CSS 3 con `element-css`: una copia de la hoja de estilos en la carpeta pública.

### React Native y Flutter

No cambió ningún nombre. Estas partes se comportan de otra manera, así que búscalas en tu aplicación:

| Parte | Antes | Ahora | En tu código |
| --- | --- | --- | --- |
| Popconfirm cuya acción falla, en los dos | Se cerraba, lo que parecía un éxito | Sigue abierto, para que la persona pueda volver a intentarlo | Muestra tú el error. Quita el código que lo volvía a abrir |
| Popconfirm con `danger`, Flutter | El foco empezaba en OK | Empieza en Cancel | Una prueba que presiona Enter para eliminar tiene que cambiar |
| Modal mientras se ejecuta el trabajo de OK, en los dos | Cancel y Atrás lo cerraban, aunque el trabajo todavía podía terminar bien | No hacen nada hasta que termina | Pon un límite de tiempo a tu petición. En React Native, define `open` para cerrarlo de todos modos; en Flutter, usa `Navigator.pop` |
| Campo numérico, React Native | Un botón podía guardar el número anterior | Una pulsación en un botón del paquete toma primero el número escrito | Para un `Pressable` propio, llama a `Keyboard.dismiss()` en `onPressIn` |
| Campo numérico, Flutter | Se perdía la coma decimal | `12,5` es 12.5 | Quita un `parser` que hayas escrito solo para la coma |
| Selector de fecha con un valor en UTC, Flutter | La respuesta era una hora local con la misma hora de reloj | La respuesta está en UTC, con el día y la hora que se mostraban | Mira abajo |
| Editable text que recibe otro valor mientras se edita, en los dos | El texto se podía guardar en el registro nuevo | La edición termina | Da a cada registro su propia `key` |

**Si tu aplicación Flutter corregía ella misma la zona horaria,** revisa ese código. Cuando das a `IDatePicker` o a `IRangePicker` un valor en UTC, la respuesta ahora es correcta tal como llega:

```dart
// Give and take UTC. No correction is needed any more.
IDatePicker(value: meeting, showTime: true, onChanged: (picked) => setState(() => meeting = picked));
```

| Tu corrección | Con la versión 2026.12.28 |
| --- | --- |
| `DateTime.utc(picked.year, picked.month, picked.day, picked.hour, picked.minute)` | Sigue siendo correcta. Puedes quitarla |
| `picked.toUtc().add(picked.timeZoneOffset)` | Sigue siendo correcta, porque el desfase de un valor en UTC es cero. Puedes quitarla |
| `picked.toUtc().add(DateTime.now().timeZoneOffset)` | **Ahora es incorrecta.** Mueve la hora una segunda vez. Quítala |

Un valor en hora local da una respuesta en hora local, como antes. Para mostrar un instante en UTC en el reloj de la persona, pasa `value.toLocal()`, y envía `picked.toUtc()`.

Estos cambios se probaron en simuladores de iOS y Android. No se probaron en un teléfono real, con un teclado vietnamita real ni con un lector de pantalla.

## Cambios en 2026.12.27

Nada de tu código tiene que cambiar. Una prueba quizá sí: mira los dos primeros puntos.

- **El mes y el año en la cabecera de un calendario se nombran según lo que muestran**, como "December" y "2026", en Vue, React, HTML y Blade. "Choose a month" y "Choose a year" son ahora su descripción. Una prueba que busque estos botones por el nombre antiguo tiene que usar el nuevo.
- **Un botón de enlace se subraya bajo el puntero** y conserva su color. En el tema oscuro, el color anterior tenía muy poco contraste.
- **Vue en un servidor.** El select, el auto-complete, el cascader, el dropdown, el popover, el popconfirm, el tooltip y los selectores de fecha y hora detenían un servidor, como con Nuxt, con `document is not defined`. Ahora se pueden renderizar en el servidor, y la página reutiliza ese HTML en el navegador. Un panel abierto, un diálogo y un drawer se siguen renderizando solo en el navegador.
- **Formularios de Vue.** Un clic en Cancel ya no se pierde cuando el foco estaba en un campo no válido. El mensaje aparece cuando la pulsación ha terminado, así que no puede desplazar el botón.
- **Diálogos de Blade.** Un modal o un drawer que vuelve del servidor con campos rechazados empieza con el foco en el primero de ellos. Un elemento con `autofocus` sigue teniendo prioridad.
- **Listeners de Blade.** Un listener tuyo con un nombre que el propio componente usa, como `x-on:ispa-dialog-open.window` en un modal, ya no desactiva el del componente. Se ejecutan los dos.
- **Preguntas en Blade.** `x-ispa-confirm` también recibe un objeto, para un título, un texto y las palabras de los botones: `x-ispa-confirm.danger="{ title: 'Delete this post?', content: 'It cannot be restored.', okText: 'Delete' }"`.
- **Formularios de Blade.** El marcado del slot `help` de un elemento de formulario se interpreta como HTML.
- **Blade en el tema oscuro.** Los campos elegidos, las barras, los puntos y los iconos de estado son más claros, para que destaquen sobre una card.
- **Pantallas táctiles.** Un toque en un toast o en una notificación ya no los deja en la página para siempre, en Vue, React y Blade.

## Cambios en 2026.12.26

### Métodos de entrada

Esto trata del texto que un método de entrada compone antes de que sea definitivo, como Telex en vietnamita o pinyin.

- **Cuando Enter o Escape solo terminan una palabra, no hacen nada más**, tampoco en Safari, que envía esa tecla después de que la palabra haya terminado. Antes, esa tecla podía elegir una opción, añadir un tag, tomar una sugerencia, guardar un texto editado, confirmar un diálogo, buscar, cambiar la página de una paginación o cerrar una lista, un selector, un popover, un tooltip o un diálogo. Esto vale para Vue, React, Svelte, HTML puro, Astro y Blade con Alpine.
- **La búsqueda espera a la palabra.** En Vue, React y Blade, un select, un auto-complete y un cascader ya no llaman a `search` (`onSearch`) en cada paso. La llamada llega cuando la palabra está terminada, o cuando el texto lleva 400 ms sin cambiar, una vez por cada texto. Una respuesta al texto anterior no se toma con Enter.
- En Vue, el texto de un input o de un textarea ya no se pierde cuando una persona sale del campo en medio de una palabra y el navegador no termina antes la composición.
- Un nombre se encuentra por sus letras, sin importar cómo estén guardados sus signos diacríticos: "Đặng" encuentra un nombre guardado con los signos separados (NFD). `confirmText` y `optionsFor` comparan del mismo modo. El texto se transmite tal como se escribió.

Queda una limitación en Vue: un envío desde un script, como `requestSubmit()`, mientras todavía se está componiendo una palabra en el campo con el foco, envía el texto anterior a ella.

### Formularios

**`validate()` de un formulario de Vue ya no se resuelve con el valor anterior** mientras el campo con el foco contenga un texto que representa otro valor: un número fuera de sus límites, un texto que no es un número, un color que aún no se ha tomado o un tag que no se ha introducido. Se rechaza con una entrada para el campo, "Finish typing in this field first", y deja el texto como está. Un envío lee primero ese texto, como antes.

### Confirm en Blade y Alpine

`$ispaConfirm({ danger: true })` y `x-ispa-confirm.danger` empiezan con el foco en Cancel, como hace `confirm` en Vue y React. Antes, el foco estaba en OK, así que Enter confirmaba la acción destructiva. Una prueba o un script que pulse Enter para confirmar tiene que pulsar OK.

### Árboles cuyos hijos se cargan más tarde

Una clave guardada cuyo nodo no está cargado sigue marcada cuando se desmarca su padre, a menos que el árbol sepa dónde está. El nuevo `parentKeys` (`parent-keys` en Blade) indica el padre de cada una de esas claves: el padre se muestra entonces marcado a medias, y desmarcarlo quita la clave. `data-unplaced` en el árbol es el número de claves marcadas que el árbol no puede situar. Consulta la página de [tree](/components/tree).

Además: el árbol de Astro ahora envía una clave marcada cuyo nodo no está en `items`, cuando antes la omitía, y los árboles de HTML puro, Astro y Svelte vuelven a dibujar sus filas cuando se restablece el formulario.

### Tablas

- En Vue y Blade, un control que recibe el foco ya no queda oculto detrás de una columna fija. El `scroll-padding` que hayas añadido para ello ya no es necesario.
- En Blade, `data-source` admite un paginador de Laravel. Antes dibujaba diez filas vacías. Consulta [Primeros pasos con Blade](/getting-started/blade#una-pagina-de-registros-de-eloquent).

### El tema al arrancar

`element-vue` y `element-react` exportan `applyTheme` y `readTheme`, así que la línea de arranque no necesita ninguna importación de `@ispa-tech/element-core`. La importación antigua sigue funcionando.

### Campos de código y de contraseña en Alpine

`ispaOtp` e `ispaPasswordStrength` siguen un restablecimiento de su formulario.

### Atrás, recarga y autocompletado

Un navegador que vuelve a abrir una página pone los valores anteriores en los campos del HTML del servidor y no envía ningún evento por ello. Un campo podía entonces mostrar un valor y enviar otro. Ahora decide la parte que tiene el valor:

- En HTML, Astro, Svelte, Blade sin `x-model`, y en Vue y React con solo un valor predeterminado, se toma el valor restaurado.
- En Vue con `v-model`, React con `value` y Blade con `x-model`, el campo vuelve a mostrar el valor de la página.
- Un switch, un select o un selector de Blade, y cualquier otro control que envía a través de un input oculto, empieza con el valor del servidor.

No se emite `input` ni `change` por ello, así que no esperes ninguno después de Atrás. Una página que se abre de la forma habitual se comporta como antes.

En Blade, el texto que un gestor de contraseñas o una persona rápida introduce antes de que hayan arrancado los scripts ahora cuenta y se puede borrar. En Vue con `v-model` y React con `value`, el valor de la página sigue sustituyendo ese texto, como hacen estos frameworks con un campo nativo.

## Números de versión

Todos los paquetes llevan el mismo número, `YYYY.M.N`: el año, el mes y un contador que aumenta con cada publicación de ese mes. El mes y el contador no llevan cero inicial. `2027.1.1` es una versión; `2027.01.01` no lo es, y npm la rechaza.

Instala con el mismo número los paquetes que uses.

## Un rango con acento circunflejo termina con el año

Los gestores de paquetes leen la primera parte de una versión como el número de versión principal (major). Por eso, un rango como `^2026.12.18` acepta todas las versiones posteriores de 2026 y ninguna de 2027:

| Rango | Acepta `2027.1.1` |
|---|---|
| `^2026.12.18` | No |
| `~2026.12.18` | No |
| `>=2026.12.18` | Sí |
| `^2026.12.18 \|\| ^2027.1.0` | Sí |

Después de la primera publicación de un año nuevo, cambia el rango a mano, en `package.json` para npm y en `composer.json` para `ispa-tech/element-blade`. Lee antes esta página: un año nuevo no significa por sí mismo un cambio incompatible, y un cambio de comportamiento siempre figura aquí.

## Cambios en 2026.12.19

Esta versión cambia un comportamiento. La 2026.12.20 solo cambió el paquete de Flutter.

**Reglas de formulario.** En Vue, una regla que solo dice `required` vuelve a aceptar un número, un booleano, una lista, una fecha o un objeto. De la 2026.12.11 a la 2026.12.18, un valor así se rechazaba cuando el elemento de formulario tenía `label` o `name`, también cuando la regla decía `required: false`; consulta [Solución de problemas](/guides/troubleshooting). Un `type` que hayas añadido como solución alternativa puede quedarse.

## Cambios en 2026.12.21

Estos son cambios de comportamiento. Ninguno elimina una prop, un evento ni un slot.

**Popconfirm, cuando el manejador de confirmación devuelve una promesa que se rechaza.** En React, HTML puro, Svelte, Astro, Alpine y Blade, el panel ahora permanece abierto y se puede volver a pulsar OK, como ya ocurría en Vue. Una página que dependía de que el panel se cerrara tras un fallo debe cerrarlo por sí misma.

**Popconfirm para una acción destructiva.** En React, HTML puro, Svelte, Astro, Alpine y Blade, el foco ahora empieza en Cancel y vuelve a Cancel después de un rechazo. Una confirmación normal sigue empezando en OK. Una prueba que pulse Enter justo después de abrir una confirmación destructiva ahora la cancela.

**Popconfirm que se cierra y se vuelve a abrir mientras hay una respuesta pendiente.** La respuesta tardía ya no cierra el panel nuevo ni pone fin a su espera (Vue, React, Alpine, Blade).

**Campos obligatorios en Vue.** Un control dentro de un `i-form-item` obligatorio ahora tiene `aria-required="true"`: input, textarea, number input, select, auto-complete, cascader, OTP input y colour input. Un `aria-required` que pases tú tiene prioridad.

**Rangos de fecha y hora escritos.** Un rango nuevo escrito sobre uno antiguo ya no se intercambia de inmediato cuando la primera fecha u hora queda desordenada respecto del valor antiguo del otro extremo. Espera en su campo hasta que escribas el otro extremo o salgas del control, y entonces el par se ordena. En cambio, un rango de horas con `autoSwap` en `false` rechaza el par. Mientras un par está rechazado en HTML puro, Svelte, Astro, Alpine o Blade, el formulario no envía ninguno de los dos extremos, así que un servidor que interprete un campo ausente como "sin cambios" debería exigir ambos. Esto cambia `IRangePicker` en Vue y React, `ITimeRangePicker` en React y en Vue con `auto-swap`, `<ispa-picker>` con dos campos de entrada (también en Svelte y Astro) y los selectores de Alpine y Blade con un rango. Una prueba que escriba un extremo y espere que los dos se intercambien al pulsar Enter debe escribir el otro extremo, o mover el foco fuera del control, antes de leer el valor.

**Escape en los selectores con escritura en React.** En `IDatePicker`, `ITimePicker`, `IRangePicker` e `ITimeRangePicker`, Escape ahora descarta el texto escrito. Antes, el campo lo conservaba y lo confirmaba cuando el foco salía.

**Los selectores de React son componentes `forwardRef`.** `typeof IDatePicker` ahora es `'object'` y ya no `'function'`, y lo mismo ocurre con los otros tres selectores. El código que llame a uno de ellos como función, o que compruebe que es una función, tiene que renderizarlo como elemento.

**Switch en carga.** En Vue, React y Blade, un switch en carga ya no tiene el atributo `disabled`. Tiene `aria-disabled="true"` y `aria-busy="true"`, conserva el foco del teclado y ninguna pulsación lo cambia. Tiene el mismo aspecto y el formulario recibe el mismo valor que antes. El CSS o las pruebas que buscan `:disabled` o `[disabled]` en un switch en carga dejan de coincidir. Usa `[aria-busy="true"]` en su lugar.

**El foco después de cerrar un diálogo.** Un modal, drawer, lightbox o confirm devuelve el foco en más casos en los que antes se perdía:

- Un diálogo abierto desde un dropdown, un popover o un popconfirm que ya se ha cerrado devuelve el foco al botón de ese panel.
- Cuando el botón que abrió el diálogo está en carga, deshabilitado o eliminado, el foco espera en el elemento más cercano que lo rodea. Ese elemento tiene `tabindex="-1"` durante ese tiempo.
- Con diálogos superpuestos, el foco vuelve al control de la página que abrió el de más abajo, sea cual sea el orden de cierre.

Una página o una prueba que esperaba el foco en el body después de un diálogo así ahora encuentra un elemento distinto.

Un diálogo abierto con el ratón, o mediante un clic enviado por un script, ahora también devuelve el foco al botón pulsado en Safari. Después de una pulsación con un puntero, el botón no muestra contorno de foco.

**Diálogos superpuestos.** Cada diálogo que está debajo del de arriba tiene ahora el atributo `inert` hasta que vuelve a estar encima. Esto afecta a modales, drawers, confirms, lightboxes y a la command palette.

**Un Escape cierra solo la capa superior.** Un popover, un dropdown o el panel de un selector que siga abierto debajo de un diálogo modal ya no recibe la tecla. Primero se cierra el diálogo, y el panel se cierra con el siguiente Escape.

**Action bar.** Mientras se muestra, `IActionBar` en React, Svelte y Blade asigna a `--ispa-action-bar-offset`, en el elemento raíz, su altura más su separación, de modo que un elemento fijado a la parte inferior de la ventana pueda situarse por encima. Cuando la barra se cierra con el foco dentro, el foco vuelve al lugar de donde venía.

**Árbol vacío.** En React, Svelte y Astro, `ITree` sin nodos ahora dice "No data". Pasa `empty` para tu propio contenido, o rellena el slot `empty` en Astro. En Blade, `<x-ispa::tree>` hace lo mismo y su slot `empty` sustituye el texto. Traslada a ese lugar el mensaje que tu página muestre para un árbol vacío, o la página mostrará dos.

**Select deshabilitado en React.** Un `ISelect` deshabilitado ahora se ve deshabilitado, y su caja tiene `aria-disabled`.

**Resumen de valoraciones.** En inglés ahora dice "1 star" y "1 review" en React, React Native, Svelte, Astro y Blade. Una prueba que busque "1 stars" debe cambiar. Una página que proporcione sus propios textos debe añadir las claves `ispa.rating-summary.star` e `ispa.rating-summary.review`.

**Archivos de idioma de Blade.** Las claves `tree.empty`, `timepicker.next_day`, `timepicker.swapped`, `timepicker.end_before_start`, `rating_summary.review` y `rating_summary.star` son nuevas. Una página que haya publicado estos archivos debe añadirlas.

**Lista de clases de Alpine.** `dist/classes.txt` ahora enumera también las clases que el plugin cambia desde JavaScript. Los proyectos que siguen la guía de Blade no necesitan ningún cambio.

**Formularios en Vue: cuándo se emite `finish`.** `finish` se emite solo para valores que todas las reglas aceptaron. Cuando un valor cambia durante la comprobación (escrito, o modificado por la página o por una regla), incluso si después vuelve a ser el de antes, el formulario comprueba de nuevo todos los campos antes de responder. Por lo tanto, las reglas, también las que consultan a un servidor, pueden ejecutarse más de una vez en un mismo envío. El formulario inicia como máximo 10 rondas adicionales, sin contar las provocadas por la escritura, y espera 60 segundos en total a que los valores dejen de cambiar. A eso se suma el tiempo que tarden las reglas.

**Formularios en Vue: la página debe tratar `outOfDate`.** Cuando el formulario alcanza uno de esos límites, o no puede leer o comparar un valor, emite `finishFailed` con `outOfDate: true`. Entonces `errorFields` es `[]`, o contiene lo que las reglas hubieran rechazado hasta ese momento. Con `[]`, el formulario no muestra nada: no hay ningún mensaje, el resumen de errores queda vacío y el foco no se mueve. Trátalo en la página:

```vue
<script setup lang="ts">
import { reactive } from 'vue'
import { IButton, IForm, IFormItem, IInput, IToast, message, type ValidateErrorInfo } from '@ispa-tech/element-vue'

const model = reactive({ title: '' })
const rules = { title: [{ required: true }] }

function save(values: Record<string, unknown>) {
  // Send `values`, not `model`.
}

function onFinishFailed({ outOfDate }: ValidateErrorInfo) {
  // Refused fields show their messages in the form. With `outOfDate` the form may show nothing.
  if (outOfDate) message.warning('The form changed while it was being checked. Please submit again.')
}
</script>

<template>
  <i-toast />
  <i-form :model="model" :rules="rules" @finish="save" @finish-failed="onFinishFailed">
    <i-form-item label="Title" name="title"><i-input v-model="model.title" /></i-form-item>
    <i-button native-type="submit" variant="primary">Save</i-button>
  </i-form>
</template>
```

**Formularios en Vue: lo que una regla hace con su valor.** `finish` entrega los valores del modelo, que son los que las reglas juzgaron. Durante un envío, y durante un `validate()` mientras un envío está esperando, cada `validator` y cada `transform` recibe su propia copia de una lista, un objeto simple o una fecha, así que lo que cambie en esa copia se descarta. Escribe en el modelo el valor corregido, por ejemplo `model.name = value.trim()`. Un `Map`, un `Set` y una instancia de una clase no se copian.

**Formularios en Vue: envíos que se solapan.** Cada envío se responde una sola vez. Un `validate()` que se solape con él ya no hace que falle con `outOfDate: true`, así que una página que guarda tanto en su manejador de `submit` como en `finish` ahora guarda dos veces. Un envío más reciente, `resetFields()` o la eliminación del formulario ponen fin a un envío en espera, que entonces no emite nada: una página que quita su estado de carga en `finish` y `finishFailed` también debe quitarlo cuando restablece el formulario. `resetFields()` y la eliminación del formulario también rechazan con `outOfDate: true` un `validate()` en espera de esos campos.

## Novedades en 2026.12.21

Estas son adiciones. Un rango de horas sin las opciones nuevas sigue intercambiando las dos horas sin mostrar ningún mensaje.

- `ITimeRangePicker` en React e `ispaTimePicker` con `range` en Alpine admiten `allowOvernight`, que conserva un final anterior al inicio y muestra "Next day", y `autoSwap`: `true` intercambia las dos horas y muestra "Swapped", `false` rechaza el par.
- `ISwitch` en Svelte y Astro admite `textOff`. La etiqueta `ispa-popconfirm` admite una pregunta con marcado de `<template data-part="title">` y `<template data-part="description">`.
- Los selectores de fecha, hora y rango en React admiten un `ref`, que entrega el primer campo.
- `<x-ispa::embed :youtube-poster="false">` en Blade no carga la imagen del video desde i.ytimg.com. La opción de configuración `ispa-element.embed.youtube_poster` hace lo mismo para todo el sitio. El comportamiento predeterminado no cambia: la imagen se muestra.
- En un servidor de desarrollo (`NODE_ENV` es `development`), `IButton` en Vue y React escribe una advertencia en la consola cuando recibe un `variant` o un `size` que no conoce. Las pruebas y las compilaciones de producción no muestran nada.
- Con los colores forzados de Windows (alto contraste), los botones, campos de texto, selects, diálogos, casillas de verificación, radios, switches, deslizadores, líneas de progreso, pestañas y controles segmentados mantienen visibles sus bordes y estados en Vue, React, HTML puro y el CSS compilado. Con los colores normales no cambia nada.

## Limitaciones conocidas en 2026.12.21

- En Firefox, Shift+Tab desde el primer control del diálogo superior sale de ese diálogo durante un paso. Así es como el propio navegador trata un `<dialog>` modal.
- El comportamiento de los diálogos superpuestos se probó mediante automatización en Chromium, Firefox y WebKit. No se probó en un Safari instalado, en iOS ni con VoiceOver.
- Cuando se rechaza un rango de horas, React y Vue siguen enviando el valor inicial en un formulario nativo. Los demás adaptadores no envían nada.

**Para quienes escriben pruebas.** Una prueba de Playwright que pulse algo dentro de un diálogo cuyo marcado está dentro de otro diálogo inerte tiene que pulsar con `page.mouse`. Playwright considera inerte todo lo que está dentro de un elemento inerte, y el navegador no.

## Novedades en 2026.12.22

En esta versión no cambia ningún componente y no hace falta ningún cambio de código. Las partes nuevas son para agentes de programación y para herramientas que leen los datos de los componentes; consulta [Usar iSPA Element con agentes de IA](/guides/ai-agents).

- El registro de componentes de `@ispa-tech/element-contracts` abarca todos los contratos de componentes de los seis adaptadores web. Antes abarcaba nueve componentes.
- `registry/catalog.json` es el archivo que se debe leer primero. `registry/lookup.json` encuentra un componente a partir de uno de sus nombres, y `registry/groups.json` contiene los grupos.
- Cada entrada indica hasta dónde se comprobaron sus nombres.
- En el repositorio de la biblioteca hay una skill para agentes destinada a Claude Code y Codex.

**Para herramientas que leen el registro.** El número de esquema sigue siendo 1, pero dos cosas pueden detener a un lector estricto: `example` puede ser `null`, y los manejadores nativos, como `onclick` en Svelte, pasaron de `api.events` a `api.native_handlers`. Se corrigieron algunos valores erróneos de las entradas antiguas.

## Novedades en 2026.12.23

No hace falta ningún cambio de código. Algunas pantallas y pruebas pueden verse distintas:

- Un stat tile coloca el símbolo de la moneda en el lado en que lo escribe la configuración regional, como `$187,268`, en todos los adaptadores. Un importe negativo se lee `-$187,268`.
- En un drawer con `extra` en su cabecera, la última acción ya no queda debajo del botón de cerrar.
- Las casillas de verificación de fila de la tabla de React están centradas en su fila, y su nombre accesible incluye la fila, como "Select row: Pear".
- `IFormItem` en Vue vincula su etiqueta con su control también fuera de un `IForm`. Varios controles en un mismo elemento de formulario pasan a ser un grupo que toma el nombre de la etiqueta.
- En Blade, la etiqueta de un elemento de formulario está conectada con un select nativo.

**Tipos en Vue.** `@ispa-tech/element-vue` exporta `FormRule`, `NamePath`, `TableColumn` y `MenuClick`:

```ts
import type { FormRule, TableColumn } from '@ispa-tech/element-vue'
```

**Para quienes escriben pruebas.** Hay que actualizar una prueba que busque una casilla de verificación de fila de la tabla de React por el nombre exacto "Select row". Actualiza las capturas (snapshots) que contengan una moneda.

**Para agentes de programación.** La skill encuentra un componente a partir de una descripción en inglés o vietnamita, conoce los errores comunes y tiene recetas y 20 patrones de pantalla. El registro compara 30 componentes entre los adaptadores, frente a los 14 anteriores. Consulta [Usar iSPA Element con agentes de IA](/guides/ai-agents).

## Cambios en 2026.12.24

No se elimina ninguna prop, evento ni slot. Se pueden apreciar estos cambios de comportamiento:

**Fechas y horas escritas en Vue.** Un formulario ya no envía la fecha anterior mientras el campo muestra un texto que no es una fecha, como `31/02/2027`. `IForm` rechaza el envío y `validate()`, `finishFailed` nombra el campo con el motivo, y el campo recibe el foco. Un formulario nativo se detiene de la misma manera. También se rechaza un rango con un extremo vacío. Esto se cumple sin ninguna regla en el elemento de formulario. Una página que guarda sin un formulario puede escuchar el nuevo evento `textError`.

**Una pulsación fuera de un selector de Vue lee el texto escrito.** Antes descartaba el texto y restauraba el valor anterior. Escape sigue restaurando el valor anterior. Una elección en el panel que necesita **OK** se sigue descartando si no se pulsa.

**Partes de una fecha que el formato no muestra.** El texto escrito en un selector las conserva a partir del valor, en todos los adaptadores web: `6 May` escrito sobre una fecha de 2024 con el formato `D MMM` se queda en 2024, y una hora escrita conserva su día. Antes, el año o el día de hoy ocupaban su lugar. Sin un valor, siguen siendo los de hoy.

**Tamaño de página en Blade.** Después de un nuevo tamaño de página, la lista va a la página 1. Escribe `keep-on-resize="page"` para conservar el número de la página, o `"item"` para conservar el primer elemento que se ve en pantalla. Los valores predeterminados de los demás adaptadores son los mismos que antes, y `keepOnResize` los cambia.

**Botones circulares que solo tienen un icono.** Ahora son círculos de verdad, también mientras cargan. Eran más anchos que altos. Puedes quitar un ancho que hayas añadido para corregirlo. En HTML puro, añade la clase `ispa-button--icon-only`.

**`parseDate` del paquete core.** Lee nombres de meses y rechaza un texto que puede corresponder a dos fechas distintas, como `111 2026` con el formato `DM YYYY`.

Novedades de esta versión:

- Vue: [errores del servidor](/guides/server-errors) en los campos de un formulario, `afterClose` para `confirm()` y `headingLevel` para `IResult`.
- React: `IToast` con `message`, `IConfirm` con `confirm()`, `IThemeSwitch`, `okType` para `IModal`, y `sortOrder` y `defaultSortOrder` para las columnas de `ITable`.
- Para agentes de programación: el registro compara 53 componentes entre los adaptadores, y la skill tiene 23 patrones de pantalla.

Si proporcionas tus propias traducciones, añade `ispa.datepicker.choose`, `ispa.rangepicker.incomplete` e `ispa.timepicker.incomplete`.

## Cambios en 2026.12.25

No se elimina ninguna prop, evento ni slot. Esta versión trata de lo que envía un formulario, así que cambian varios comportamientos. Lee la lista antes de actualizar, y actualiza juntos todos los paquetes de iSPA Element de un proyecto. Con Blade, eso significa el paquete de Composer `ispa-tech/element-blade` y el script de npm `@ispa-tech/element-alpine`: una vista nueva con un script antiguo, o al revés, conserva los fallos antiguos.

### Selectores de fecha y hora

- **Una pulsación fuera confirma la elección.** Con un selector que necesita **OK** (un rango o una fecha con `show-time`, una hora, un rango de horas), una pulsación en cualquier lugar fuera, también en la página vacía, ahora confirma una elección completa y válida y después hace su propio trabajo. Un par incompleto se rechaza: permanece en los campos con el motivo y el formulario no se envía. Antes, la elección se descartaba. Escape sigue restaurando el valor anterior. Un botón Cancel de tu página solo lo restaura si él mismo vuelve a escribir el valor anterior. Un dedo que desplaza una pantalla táctil no le hace nada al panel abierto.
- **Una fecha que no se puede leer detiene el envío**, en Vue, React, Svelte, Astro, HTML puro, Alpine y Blade. Un texto como `31/02/2027`, un día bloqueado o un solo extremo de un rango permanece en el campo con el motivo, y el valor antiguo no se envía en su lugar, tampoco con `novalidate`. Una página que envía sin un formulario escucha el motivo: `textError` (Vue), `onTextError` (React), `ontexterror` (Svelte), el evento `ispa:text-error` (HTML y Astro) o `text-error` (Alpine y Blade), y guarda solo mientras el motivo está vacío.
- Las vistas de Blade publicadas de los cuatro selectores siguen deteniendo el formulario, pero no muestran ningún mensaje. Publícalas de nuevo, y también la vista de upload si la publicaste: sin su nueva línea, muestra el motivo de una subida en curso solo en su región de alerta.

### Otros campos

- **Los tags escritos se conservan.** En un select con `mode="tags"` (Vue y Blade), un texto que se escribió sin pulsar Enter se convierte en un tag cuando la persona sale del campo, y en un envío. Escape lo descarta.
- **Un campo de color rechaza un texto erróneo.** Un formulario de Vue lee el texto de `IColorInput` e `IInputNumber` cuando se envía. Un texto que no es un color ahora impide el envío, mientras que antes se enviaba el color anterior.
- **El árbol y el grupo de chips conservan las claves desconocidas.** En Vue, React, Svelte y React Native, una clave marcada cuyo nodo u opción no está cargado permanece en el valor. Por lo tanto, una clave que tu servidor haya eliminado se vuelve a enviar en cada guardado. Si el servidor rechaza claves desconocidas, descártalas cuando todo esté cargado: `checked = checked.filter((key) => allKeys.has(key))`.

- **Un upload en Vue indica los archivos que descarta.** Cuando la página pone otra lista en `fileList` mientras `beforeUpload` todavía revisa un archivo, ese archivo no se añade. Ahora se nombra debajo del control, y `reject` lo recibe con el motivo `replaced`. Si tu página carga su lista tarde, deshabilita el control de subida hasta que la lista esté disponible.

### Formularios en Blade

- **Un formulario se rechaza mientras hay una subida en curso**, cuando el control de subida tiene un `action`. Antes, el formulario se enviaba sin el archivo. Un botón con `formnovalidate` todavía lo envía.
- **Un restablecimiento (reset) también restaura los valores de Alpine.** Un reset ahora restablece todos los controles, incluido un valor que venía de `x-model`. Un manejador de `reset` de tu página se ejecuta primero, y lo que escribe se queda. Lo que escriba tiene que ser distinto del valor que tiene el control; para vaciar un formulario en todos los casos, usa un botón que no sea de reset.

### Búsqueda en el servidor

Un campo cuyas opciones vienen de un servidor ya no ofrece resultados antiguos como respuesta a un texto nuevo. Pasa `optionsFor` (`options-for` en Vue), el texto al que responden las opciones: solo así el campo reconoce también una respuesta tardía, una petición fallida y el tiempo que pasa antes de que se envíe una petición. Sin él, el campo solo puede comparar los arrays que recibe. Consulta la página de [select](/components/select).

### Tema

Un tema que se elige en una pestaña ahora se muestra en las demás pestañas abiertas del sitio. Un selector que sigue al sistema ya no guarda `system` por encima de la elección hecha en otra pestaña.

### Textos nuevos

Un proyecto con sus propias traducciones, o con archivos de idioma de Blade publicados, añade estas claves, en inglés y en vietnamita: `toast.label`, `datepicker.blocked`, `datepicker.invalid`, `datepicker.choose`, `rangepicker.incomplete`, `timepicker.invalid`, `timepicker.incomplete`, `upload.wait` y `upload.cancel`. En los paquetes web que no son Blade, las claves empiezan por `ispa.`. Vue tiene además `ispa.upload.rejected_replaced`.

### También visible

- En Vue y Blade, una opción con descripción se llama "Binh Tran binh.tran", sin la coma que tenía. Una prueba que busque el nombre exacto tiene que cambiar.
- Los mensajes de toast de Vue, React y Blade están en una región llamada "Messages" mientras haya alguno.
- La `ITable` de React vuelve a la página 1 cuando cambia la ordenación.

### Novedades de esta versión

- Blade: [`send-once`, `form-key` y `error-bag`](/getting-started/blade#formularios-y-dialogos-que-guardan) en `x-ispa::form`, `@ispaCell` en una tabla y `opener` en un modal y en un drawer.
- React: `onSearch`, `filterOption` y `optionsFor` en `ISelect`, y `afterClose` para `confirm()`.
- Para agentes de programación: la skill tiene guías breves sobre el doble envío, los formularios con los mismos nombres de campo, las celdas de tabla y más, y las encuentra por palabras en inglés o vietnamita.

### Limitaciones conocidas

`form.submit()` en un script y un botón con `formnovalidate` se saltan las comprobaciones anteriores. `send-once` y un botón ocupado le ahorran al servidor la mayoría de los dobles clics, pero no aportan idempotencia: donde un duplicado cause daño, el servidor tiene que rechazarlo.

## Elementos obsoletos

`variant="danger"` en un botón está obsoleto desde la versión 2026.12.17. Marca una acción destructiva con la prop `danger`: `<i-button danger>`. El valor antiguo sigue funcionando.
