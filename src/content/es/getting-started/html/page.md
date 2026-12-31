---
title: Primeros pasos con HTML puro
description: Usa los componentes en cualquier página con una hoja de estilos y un script, sin framework ni paso de compilación.
---

`@ispa-tech/element-html` es una hoja de estilos y un script para páginas sin framework: un sitio estático, un tema de PHP o de WordPress, una página con htmx, un informe. Tiene {% component-count platform="html" /%} componentes. La página no necesita paso de compilación, ni Tailwind CSS, ni un reset de CSS.

Para construir una página completa desde una carpeta vacía, sigue [Tu primer CRUD con HTML puro](/guides/first-crud-html).

## Pruébalo

Guarda esto como un archivo y ábrelo en un navegador:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>iSPA Element</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@2026.12.27/dist/element.css" />
    <script src="https://cdn.jsdelivr.net/npm/@ispa-tech/element-html@2026.12.27/dist/element.iife.js" defer></script>
  </head>
  <body>
    <span class="ispa-badge ispa-badge--success ispa-badge--md">Paid</span>

    <ispa-copy-button value="ORDER-1042" label="Copy the order number"></ispa-copy-button>

    <ispa-popconfirm question="Delete this order?" ok-text="Delete" danger>
      <button type="button" class="ispa-button ispa-button--danger ispa-button--base" id="delete">Delete</button>
    </ispa-popconfirm>

    <script>
      // The click arrives only after the question was answered with OK.
      document.querySelector('#delete').addEventListener('click', (event) => {
        event.target.textContent = 'Deleted'
      })
    </script>
  </body>
</html>
```

Mantén la versión en la dirección, para que una nueva publicación no cambie tu página antes de que la hayas probado.

## Instalación

**En tu propio servidor.** Descarga una vez el paquete de npm y copia sus dos archivos en tu sitio, aquí en la carpeta `assets`:

```bash
npm install --save-exact @ispa-tech/element-html@2026.12.27
cp node_modules/@ispa-tech/element-html/dist/element.css node_modules/@ispa-tech/element-html/dist/element.iife.js assets/
```

La página los carga entonces desde allí:

```html
<link rel="stylesheet" href="/assets/element.css" />
<script src="/assets/element.iife.js" defer></script>
```

**Con un bundler:**

```bash
npm install --save-exact @ispa-tech/element-html
```

```js
import '@ispa-tech/element-html'
import '@ispa-tech/element-html/element.css'
```

| Archivo | Con gzip | Qué contiene |
| --- | --- | --- |
| `element.css` | 28 kB | Los tokens, claros y oscuros, y los estilos de todos los componentes |
| `element.iife.js`, o `element.js` como módulo | 48 kB | El comportamiento. Carga uno de los dos. |

## Cómo funcionan los componentes

Tú escribes el marcado, así que el contenido está en la página antes de que se ejecute el script. Hay cuatro tipos:

| Tipo | Componentes | Sin el script |
| --- | --- | --- |
| Solo clases | Button, badge, tag, card, steps, timeline, progress, statistic, pagination, checkbox, radio, switch, rating y otros | Igual, pero el botón de cerrar de un tag o un badge no hace nada y un botón ocupado sigue respondiendo a los clics |
| Un elemento nativo con algo de ayuda | Modal y drawer (`<dialog>`), popover, collapse (`<details>`), campo de texto, campo numérico | Se abren y envían su valor. Faltan la zona oscura, el bloqueo del desplazamiento y los botones de un campo. |
| Una etiqueta HTML que envuelve elementos nativos | Select con búsqueda, selectores de fecha y hora, slider, tabs, table, tree, lightbox, popconfirm | Los elementos nativos funcionan: el select y el calendario del navegador, una lista sencilla, enlaces a las imágenes |
| Una etiqueta HTML que genera su propio contenido | Botón de copiar, tooltip, código QR, count, countdown | No se genera. Un código QR, un count y un countdown muestran lo que hayas escrito dentro de la etiqueta. |

Sin el script, un popconfirm no pregunta nada y el botón hace su trabajo al instante. Vuelve a preguntar en el servidor antes de eliminar algo que no se pueda recuperar.

Copia el marcado de las [páginas de componentes](/components): elige HTML como plataforma y abre el código de un ejemplo. Cada componente admite una clase para la variante y otra para el tamaño, y cada parte que cambia con una elección también tiene su propia clase.

## El estado viene de los atributos

Un componente no tiene ninguna clase para "deshabilitado" o "activado". Sigue los atributos que usan los lectores de pantalla:

| Atributo | En | Aspecto |
| --- | --- | --- |
| `disabled` | Botón, campo | Atenuado |
| `aria-busy="true" aria-disabled="true"` | Botón | Ocupado. Conserva el foco e ignora las pulsaciones. |
| `aria-invalid="true"` | Campo | Un borde rojo |
| `checked` | Checkbox, radio, switch, chip, estrella | Activado |
| `aria-pressed="true"` | Botón de alternancia | Activado |
| `aria-current="page"` | Enlace de la paginación | La página mostrada |
| `hidden` | Cualquier componente | No se muestra |

## Formularios

El valor es siempre el del campo nativo que hay dentro. Un formulario lo envía por `name`, y de él salen los eventos habituales `input` y `change`.

Después de que un script establezca un valor, o cambie el marcado dentro de una etiqueta, llama a `refresh()` en la etiqueta. De lo contrario, seguirá mostrando lo anterior:

```js
const city = document.querySelector('#city')
city.value = 'hue'
city.closest('ispa-select').refresh()
```

Un `<ispa-form>` alrededor de un `<form>` comprueba los campos con las reglas del navegador y escribe el mensaje debajo del campo:

```html
<ispa-form>
  <form method="post" action="/subscribe">
    <div class="ispa-form-item ispa-form-item--vertical ispa-form-item--default">
      <label class="ispa-form-item__label ispa-form-item__label--vertical" for="mail">Email</label>
      <div class="ispa-form-item__body">
        <span class="ispa-input ispa-input--base ispa-input--default ispa-input--full">
          <span class="ispa-input__field ispa-input__field--base ispa-input__field--default">
            <input class="ispa-input__input" type="email" id="mail" name="email" required data-value-missing="Enter your email" />
          </span>
        </span>
        <div class="ispa-form-item__help ispa-form-item__help--default"></div>
      </div>
    </div>
    <button type="submit" class="ispa-button ispa-button--primary ispa-button--base">Send</button>
  </form>
</ispa-form>
```

Aun así, el servidor tiene que comprobar lo que recibe.

Mientras un botón de envío de un formulario tiene `aria-busy="true"`, el script no permite que el formulario se vuelva a enviar: otro botón de envío, la tecla Enter en un campo y `requestSubmit()` no hacen nada. Quita el atributo cuando el trabajo haya terminado. `form.submit()` no se detiene.

Desde la versión 2026.12.25, una fecha u hora que no se puede leer permanece en su campo con el motivo, y el formulario no se envía. Una página que envía mediante un script escucha `ispa:text-error` y guarda solo mientras el motivo está vacío.

## Diálogos

Un botón abre un diálogo con dos atributos, sin ningún script tuyo. Un navegador que todavía no los conozca obtiene lo mismo del script del paquete:

```html
<button type="button" class="ispa-button ispa-button--default ispa-button--base" commandfor="terms" command="show-modal">
  Terms
</button>
```

`command="close"` cierra el diálogo con el `value` del botón, y `command="request-close"` lo cancela. La [página del modal](/components/modal) tiene el marcado completo.

## Eventos

Los eventos de las etiquetas se propagan hacia arriba (bubbling) y sus nombres empiezan por `ispa:`. En algunos de ellos la página puede responder más tarde: el botón permanece ocupado hasta que se resuelve la promesa.

```js
document.querySelector('#publish').addEventListener('ispa:confirm', (event) => {
  event.detail.wait(fetch('/publish', { method: 'POST' }))
})
```

El [readme del paquete](https://github.com/iSPA-tech/ispa-element/tree/main/packages/html#readme) enumera todas las etiquetas con sus atributos y eventos.

## Contenido que llega más tarde

Una parte de la página que htmx, una transición de página o tu propio script añada más tarde funciona sin ninguna llamada.

## Textos e idioma

Los textos de las etiquetas están en inglés. `data-ispa-texts` proporciona otras palabras, para toda la página en `<html>` o en una sola etiqueta. Las claves están en la tabla de la sección Textos de la página de cada componente:

```html
<html lang="vi" data-ispa-texts='{"ispa.datepicker.today": "Hôm nay", "ispa.popconfirm.cancel": "Hủy"}'>
```

Las fechas, los números y los nombres de los meses siguen a `lang`.

## Modo oscuro y tus colores

Pon `data-theme="dark"` en `<html>`. Los componentes no siguen por sí solos la configuración del sistema operativo. La hoja de estilos tampoco colorea la página que rodea a los componentes. [Temas](/guides/theming) muestra ambas cosas.
