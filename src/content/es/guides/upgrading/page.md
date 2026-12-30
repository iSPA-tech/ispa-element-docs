---
title: Actualización
description: Cómo se numeran las versiones de iSPA Element, qué acepta un rango de versiones y qué cambia después de la 2026.12.18.
---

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
- `ISwitch` en Svelte y Astro admite `textOff`. El tag `ispa-popconfirm` toma una pregunta con marcado de `<template data-part="title">` y `<template data-part="description">`.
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

## Elementos obsoletos

`variant="danger"` en un botón está obsoleto desde la versión 2026.12.17. Marca una acción destructiva con la prop `danger`: `<i-button danger>`. El valor antiguo sigue funcionando.
