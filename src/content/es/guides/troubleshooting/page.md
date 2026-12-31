---
title: Solución de problemas
description: Fallos fáciles de cometer con iSPA Element y difíciles de ver, cada uno con su causa y su solución.
---

Cada apartado de esta página es un fallo que puedes encontrar con una versión publicada. Primero se explica la causa y después la solución. Busca en esta página las palabras que ves en la pantalla o en la consola.

Antes de seguir buscando, comprueba dos cosas que explican muchos fallos: todos los paquetes de iSPA Element tienen [el mismo número](#dos-paquetes-de-i-spa-element-tienen-numeros-distintos), y la hoja de estilos de [tu framework](/getting-started/packages) está cargada.

## Un componente se renderiza sin estilos

**Vue.** Tailwind genera solo las clases que encuentra. Añade el paquete como fuente en el archivo CSS de entrada, con una ruta relativa a ese archivo:

```css
@source "../node_modules/@ispa-tech/element-vue/dist";
```

**Blade.** Las vistas del paquete y el plugin de Alpine son dos fuentes. Sin la segunda, el diálogo de `$ispaConfirm` se abre en la esquina de la página, estrecho y con un fondo atenuado muy tenue, porque sus clases se asignan desde JavaScript:

```css
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Antes de la versión 2026.12.28, un selector de fecha mostraba sus días en una sola columna con estas dos líneas. Actualiza el paquete.

Las rutas se cuentan desde `resources/css/app.css`. Laravel conserva las vistas compiladas, así que una página puede verse bien a partir de una compilación anterior aunque la línea source esté mal. Ejecuta `php artisan view:clear` antes de compilar y vuelve a comprobarlo.

**React.** Los estilos vienen de un archivo que la aplicación importa una vez, en su entrada: `import '@ispa-tech/element-css/all.css'`. Si importas los componentes desde `@ispa-tech/element-react/styled`, carga allí `tokens.css` en su lugar.

**HTML puro.** Con `@ispa-tech/element-html`, todos los estilos están en un solo archivo, `element.css`, así que comprueba que la página lo carga. Si usas solo `@ispa-tech/element-css`, cada componente que se usa mediante una clase, como `class="ispa-pagination"`, tiene su propio archivo, `@ispa-tech/element-css/<name>.css`. El script de `@ispa-tech/element-html` es necesario para los elementos personalizados, como `<ispa-dialog>`, y para algunos componentes que se usan mediante una clase: el botón de cerrar de un alert, un tag o un badge, los botones de un campo, el botón de alternancia y el estado ocupado que impide una segunda pulsación.

## Tailwind CSS 3 se detiene en `@layer base`

La compilación se detiene con "`@layer base` is used but no matching `@tailwind base` directive is present".

**Causa.** El CSS compilado hasta la versión 2026.12.27 usa `@layer base`, una capa en cascada de CSS. Tailwind CSS 3 toma ese nombre como propio.

**Solución.** Actualiza a la versión 2026.12.28 o posterior, cuyos archivos compilados pasan por una compilación así. Si no puedes, deja el archivo fuera de esa compilación: copia `node_modules/@ispa-tech/element-css/dist/all.css` en la carpeta pública de tu sitio y cárgalo con un `<link>`. Los paquetes de Vue y de Blade necesitan Tailwind CSS 4.2 en cualquier caso.

## `<i-button>` se muestra como texto plano y la consola dice "Failed to resolve component"

La etiqueta no está registrada. O bien no se ha instalado el plugin, o bien el nombre está mal escrito (`<i-buton>`). Vue renderiza entonces un elemento desconocido y solo avisa en desarrollo.

Importa el componente por su nombre en el archivo que lo usa, o instala el plugin una vez:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Importar por nombre también mantiene pequeño el bundle. En el ejemplo `vue-admin-list`, el JavaScript pesa 812 kB con el plugin y 319 kB con las importaciones por nombre, antes de comprimir (246 kB y 102 kB con gzip, versión 2026.12.17).

## Un botón tiene un aspecto incorrecto y nada avisa

`variant`, `size` y `shape` están tipados como cadenas, así que un valor incorrecto pasa la comprobación de tipos y la compilación. A partir de la versión 2026.12.21, un servidor de desarrollo escribe una advertencia en la consola en Vue y React cuando `variant` o `size` son desconocidos.

| Lo que está escrito | Lo que se renderiza | Escribe en su lugar |
|---|---|---|
| `variant="nonsense"` | El aspecto gris | Una variante de la [página de button](/components/button) |
| `size="small"`, `size="large"` | El tamaño base (32px) | `xs`, `sm`, `base`, `md` o `lg` |
| `type="primary"` | El aspecto predeterminado; `type` no es una prop | `variant="primary"` |
| `html-type="submit"` | Nada; el atributo se ignora | `native-type="submit"` |

Las dos últimas filas vienen de Ant Design Vue. El paquete `@ispa-tech/element-codemod` las reescribe.

## `message` o `confirm` no muestra nada

**Causa.** Falta el componente que los muestra. La llamada entonces no hace nada y la consola no dice nada.

**Solución.** Pon `<IToast />` y `<IConfirm />` una vez cerca de la raíz de la aplicación, en Vue y en React. En Blade, pon `<x-ispa::toast />` y `<x-ispa::strings />` en el layout.

## Un diálogo no se abre o no se cierra

| Lo que ves | Causa | Solución |
| --- | --- | --- |
| React: el diálogo sigue abierto después de Cancel, Escape u OK | Un modal y un drawer nunca se cierran por sí solos | Cambia `open` en `onClose`, y en `onOk` cuando haya terminado el trabajo |
| Vue: OK no cierra el diálogo, o ya no se puede cerrar | `confirm-loading` sigue en `true` | Ponlo en `false` cuando termine la petición, también si falla |
| Blade: el botón no hace nada | El botón está fuera de cualquier componente de Alpine | Añade `x-data` al botón y usa el `id` del diálogo en `$dispatch('ispa-dialog-open', { id: '…' })` |
| Blade: el diálogo se cierra antes de que termine la petición | OK cierra enseguida | Pasa la promesa a `$event.detail.wait(…)`; consulta [Formularios y diálogos que guardan](/getting-started/blade#formularios-y-dialogos-que-guardan) |
| Blade: después de un rechazo, la página vuelve sin el diálogo | La página se cargó de nuevo, con el diálogo cerrado | Define `:open`, como en [Tu primer CRUD con Laravel Blade](/guides/first-crud-blade#6-escribe-el-dialogo) |

## Una tabla con registros de un servidor no tiene páginas, o tiene páginas erróneas

**Causa.** Sin un `total`, una tabla toma sus registros como la lista completa y corta las páginas a partir de ellos. Diez registros son entonces una sola página.

**Solución.** Dale `total`, la página y el tamaño de página, y carga los registros cuando cambie la página. En Vue:

```html
<ITable :columns="columns" :data-source="rows" row-key="id"
  :pagination="{ current: page, pageSize: 20, total }" @change="({ current }) => load(current)" />
```

O desactiva las páginas de la tabla con `:pagination="false"` y pon un `IPagination` debajo, como hacen los [tutoriales](/guides/first-crud-vue). En Blade, pasa el propio paginador a `data-source`.

Cuando cambie un filtro, pide la página 1. Si no, la persona se queda en la página 4 de una lista que tiene una sola página.

## Una prueba encuentra dos elementos para la etiqueta de un select

**Causa.** A partir de la versión 2026.12.28, la lista abierta de un select tiene el nombre de su campo. `getByLabel('Country')` de Playwright encuentra entonces el campo y la lista.

**Solución.** Pide el campo: `getByRole('combobox', { name: 'Country' })`.

## Una fecha está desfasada un día

**Causa.** Un día se convirtió en un instante en UTC, con `toISOString()` o con `new Date('2027-03-01')`.

**Solución.** Conserva un día como el texto `2027-03-01`; consulta [Fechas y horas](/guides/dates).

## Recargar una página responde 404

**Causa.** En una aplicación que se ejecuta en el navegador, `/members` no es ningún archivo del servidor.

**Solución.** Haz que el servidor web responda a las direcciones desconocidas con `index.html`. El servidor de desarrollo de Vite lo hace por sí solo, así que el fallo solo aparece en el sitio publicado.

## Laravel responde 419 a `fetch`

**Causa.** La petición no lleva token CSRF.

**Solución.** Envía el propio formulario, `new FormData(form)`: `<x-ispa::form>` escribe el token en él. Para una petición sin formulario, pon `<meta name="csrf-token" content="{{ csrf_token() }}">` en el layout y envía su valor como la cabecera `X-CSRF-TOKEN`.

## Aparece el mensaje del propio navegador en lugar del mensaje del formulario

Un formulario con `type="email"` o `required` en un control nativo lo comprueba primero el navegador. El navegador muestra su propio globo en el idioma del navegador, el formulario no se envía y `finishFailed` no se dispara, así que los mensajes de tus reglas nunca aparecen.

Añade `novalidate` al formulario. La biblioteca comprueba entonces las reglas, muestra tu mensaje debajo del campo y lo vincula con el campo para los lectores de pantalla:

```html
<i-form :model="model" :rules="rules" novalidate @finish="save">
```

En ninguno de los dos casos se envían datos erróneos.

## Un campo numérico obligatorio dice que está vacío y el formulario no se envía

Esto afecta al paquete de Vue en las versiones de la 2026.12.11 a la 2026.12.18. Un elemento de formulario que tiene un `label` o un `name`, y una regla que solo dice `required`, rechaza un valor que no sea texto: un número, un booleano, una lista, una fecha o un objeto. Una regla con `required: false` hace lo mismo. El elemento muestra el mensaje de la regla, o "is not a string", aunque el campo tenga un valor.

Hasta que puedas actualizar a la versión 2026.12.19 o posterior, indica en la regla el tipo del valor:

```ts
discount: [{ required: true, type: 'number', message: 'Enter a discount' }]
```

Usa `type: 'boolean'`, `'array'`, `'date'` u `'object'` para los demás tipos de valor.

## Se envía un formulario y no pasa nada

A partir de la versión 2026.12.21, un formulario en Vue puede abandonar un envío. Entonces emite `finishFailed` con `outOfDate: true`, y cuando ninguna regla ha rechazado nada, `errorFields` es `[]` y el formulario no muestra nada. La causa habitual es una regla que vuelve a cambiar un campo en cada ronda, por ejemplo al escribir en el modelo un contador, la hora o `status = 'checking'`. Un valor que no se puede leer ni comparar, porque un getter o un `format()` que contiene lanza una excepción, termina el envío de la misma manera, y la consola indica cuál es el error.

Mantén ese tipo de estado fuera de los campos del formulario y gestiona el evento:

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

## Un rango de fechas u horas escrito intercambia su lugar con el valor anterior

Esto afecta a las versiones hasta la 2026.12.19, en el selector de rango de fechas y en un selector de rango de horas que intercambia las dos horas. Cuando escribes un rango nuevo sobre uno anterior, un inicio posterior al final anterior (o un final anterior al inicio anterior) se intercambia en cuanto presionas Enter, de modo que el valor anterior ocupa el lugar del que escribiste.

Actualiza a la versión 2026.12.21 o posterior. En ella, el primer valor espera en su campo hasta que escribes el otro.

## Las reglas de formulario fallan en Vitest con "Schema is not a constructor"

Esto afecta a las versiones hasta la 2026.12.17. Actualiza a la versión 2026.12.18 o posterior. Si todavía no puedes actualizar, haz que Vite procese los paquetes en la configuración de Vitest:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```

## Enter elige o guarda mientras escribo en vietnamita

**Causa.** Con Telex, pinyin y otros métodos de entrada, Enter puede ser la tecla que termina una palabra. Las versiones hasta la 2026.12.25 pueden tomarlo como un Enter de la página: elige una opción, añade un tag, guarda o busca.

**Solución.** Actualiza a la versión 2026.12.26 o posterior. En tu propio manejador de teclado, ignora esa tecla. Safari la envía después de que la palabra haya terminado, así que comprueba también el código de la tecla:

```ts
if (event.isComposing || event.keyCode === 229) return
```

## Una búsqueda empieza tarde, o nunca, en un teléfono

**Causa.** Muchos teclados de teléfono componen cada palabra, también en inglés, así que el texto cuenta como no terminado mientras se escribe. A partir de la versión 2026.12.26, un select, un auto-complete y un cascader de Vue, React y Blade llaman a `search` cuando la palabra está terminada, o cuando el texto lleva 400 ms sin cambiar. Por eso es normal una breve espera.

`IInput` de Vue no emite su valor, `input` ni `change` hasta que la palabra está terminada. Una búsqueda vinculada a él empieza solo entonces.

**Solución.** Para una lista de opciones que viene de un servidor, usa el evento `search` de un [select](/components/select) o de un [auto-complete](/components/auto-complete) en lugar de una búsqueda propia. Un gestor propio que solo espera a `compositionend` no muestra nada a quien se detiene en medio de una palabra: busca también cuando el texto lleve un momento sin cambiar.

## `await form.validate()` se rechaza con "Finish typing in this field first"

**Causa.** A partir de la versión 2026.12.26, el campo con el foco de un formulario de Vue contiene un texto que todavía no es su valor: un número fuera de sus límites, un texto que no es un número, un color que aún no se ha tomado o un tag que no se ha introducido. Resolver la promesa te entregaría el valor anterior. El texto se queda y el campo no muestra ningún error.

**Solución.** Trata el rechazo como un "todavía no" y no guardes nada. La entrada está en `errorFields`:

```ts
try {
  const values = await form.value.validate()
  await save(values)
} catch {
  // Nothing to save yet.
}
```

Para guardar lo que ha escrito una persona, usa un envío del formulario: un envío lee primero ese texto. El mensaje tiene la clave de texto `ispa.form.unfinished`.

## Dos paquetes de iSPA Element tienen números distintos

**Causa.** Se actualizó un solo paquete. Todos los paquetes de una versión llevan el mismo número y están escritos unos para otros: `@ispa-tech/element-react` pide exactamente su propia versión de `@ispa-tech/element-css`, así que npm se detiene con `ERESOLVE`, y las vistas de Blade de una versión con el script de otra pueden conservar fallos antiguos.

**Solución.** Pon todos los paquetes en un mismo número. A partir de la versión 2026.12.26, la herramienta muestra dónde difieren y los fija; consulta [Actualización](/guides/upgrading#actualizar-con-la-herramienta):

```bash
npx @ispa-tech/element-codemod check
```

Del paquete de Composer `ispa-tech/element-blade` solo informa. Cambia ese con `composer require ispa-tech/element-blade:<version>`.
