---
title: Solución de problemas
description: Fallos fáciles de cometer con iSPA Element y difíciles de ver, cada uno con su causa y su solución.
---

Cada apartado de esta página es un fallo que puedes encontrar con una versión publicada. Primero se explica la causa y después la solución.

## Un componente se renderiza sin estilos

**Vue.** Tailwind genera solo las clases que encuentra. Añade el paquete como fuente en el archivo CSS de entrada, con una ruta relativa a ese archivo:

```css
@source "../node_modules/@ispa-tech/element-vue/dist";
```

**Blade.** Las vistas y el plugin de Alpine son dos fuentes. Sin la segunda, el diálogo de `$ispaConfirm` se abre en la esquina de la página, estrecho y con un fondo atenuado muy tenue, porque sus clases se asignan desde JavaScript:

```css
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Las rutas se cuentan desde `resources/css/app.css`. Laravel conserva las vistas compiladas, así que una página puede verse bien a partir de una compilación anterior aunque la línea source esté mal. Ejecuta `php artisan view:clear` antes de compilar y vuelve a comprobarlo.

**HTML puro.** Un componente que se usa mediante una clase, como `class="ispa-pagination"`, obtiene sus estilos de `@ispa-tech/element-css/<name>.css`. El script de `@ispa-tech/element-html` es necesario para los elementos personalizados, como `<ispa-dialog>`, y para algunos componentes que se usan mediante una clase: el botón de cerrar de un alert, un tag o un badge, los botones de un campo, el botón de alternancia y el estado ocupado que impide una segunda pulsación.

## `<i-button>` se muestra como texto plano y la consola dice "Failed to resolve component"

La etiqueta no está registrada. O bien no se ha instalado el plugin, o bien el nombre está mal escrito (`<i-buton>`). Vue renderiza entonces un elemento desconocido y solo avisa en desarrollo.

Importa el componente por su nombre en el archivo que lo usa, o instala el plugin una vez:

```ts
import { IButton } from '@ispa-tech/element-vue'
```

Importar por nombre también mantiene pequeño el bundle. En el ejemplo `vue-admin-list`, el JavaScript pesa 814 kB con el plugin y 345 kB con las importaciones por nombre, antes de comprimir (250 kB y 110 kB con gzip).

## Un botón tiene un aspecto incorrecto y nada avisa

`variant`, `size` y `shape` están tipados como cadenas, así que un valor incorrecto pasa la comprobación de tipos y la compilación. A partir de la versión 2026.12.21, un servidor de desarrollo escribe una advertencia en la consola en Vue y React cuando `variant` o `size` son desconocidos.

| Lo que está escrito | Lo que se renderiza | Escribe en su lugar |
|---|---|---|
| `variant="nonsense"` | El aspecto gris | Una variante de la [página de button](/components/button) |
| `size="small"`, `size="large"` | El tamaño base (32px) | `xs`, `sm`, `base`, `md` o `lg` |
| `type="primary"` | El aspecto predeterminado; `type` no es una prop | `variant="primary"` |
| `html-type="submit"` | Nada; el atributo se ignora | `native-type="submit"` |

Las dos últimas filas vienen de Ant Design Vue. El paquete `@ispa-tech/element-codemod` las reescribe.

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

Esto afecta a las versiones hasta la 2026.12.19, en el selector de rango de fechas y en un selector de rango de horas que intercambia las dos horas. Cuando escribes un rango nuevo sobre uno anterior, un inicio posterior al final anterior (o un final anterior al inicio anterior) se intercambia en cuanto pulsas Enter, de modo que el valor anterior ocupa el lugar del que escribiste.

Actualiza a la versión 2026.12.21 o posterior. En ella, el primer valor espera en su campo hasta que escribes el otro.

## Las reglas de formulario fallan en Vitest con "Schema is not a constructor"

Esto afecta a las versiones hasta la 2026.12.17. Actualiza a la versión 2026.12.18 o posterior. Si todavía no puedes actualizar, haz que Vite procese los paquetes en la configuración de Vitest:

```ts
test: { server: { deps: { inline: [/@ispa-tech/] } } }
```
