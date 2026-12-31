---
title: Primeros pasos con Blade y Alpine
description: Usa los componentes como componentes anónimos de Blade en una aplicación Laravel, con Alpine.js para el comportamiento.
---

El adaptador de Blade convierte los componentes en componentes anónimos de Blade (`<x-ispa::button>`) con las mismas props, el mismo marcado y las mismas clases que los componentes de Vue (`<i-button>`). El comportamiento procede de Alpine.js, a través de `@ispa-tech/element-alpine`.

Necesitas PHP 8.3 con `ext-intl`, Laravel 12 o 13, Tailwind CSS 4.2 con `@ispa-tech/element-tokens` y Alpine.js 3.13. Un proyecto nuevo de Laravel ya trae Tailwind CSS y Vite.

Esta página explica la configuración y las opciones. Para construir una página completa desde un proyecto vacío, sigue [Tu primer CRUD con Laravel Blade](/guides/first-crud-blade), o copia el [proyecto inicial de Blade](/starters#laravel-blade).

## Instalación

```bash
composer require ispa-tech/element-blade:2026.12.28
npm install --save-exact alpinejs @ispa-tech/element-alpine@2026.12.28 @ispa-tech/element-tokens@2026.12.28
```

Los tres paquetes necesitan el mismo número. El más reciente está al principio de las [versiones publicadas](https://github.com/iSPA-tech/ispa-element/releases), allí con una `v` que debes omitir. Fíjalo y guarda `composer.lock` y el lockfile de npm en el repositorio. Los números no son versiones semánticas. `2026.12.28` es el año, el mes y un contador, así que un rango con `^` acepta todas las versiones posteriores del año, y las vistas de una versión están escritas para el script de esa misma versión. Actualízalos juntos, después de leer [Actualización](/guides/upgrading).

El proveedor de servicios se descubre automáticamente.

## Configura Tailwind

En el archivo CSS principal, añade los tokens y haz que Tailwind lea las vistas del paquete y la lista de clases del plugin de Alpine (las rutas son relativas a ese archivo CSS):

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Si tu proyecto ya tiene páginas y CSS, lee primero [Un proyecto con su propio CSS](/getting-started/packages#un-proyecto-con-su-propio-css): estas líneas cambian el aspecto de los elementos sin clase.

La línea de `dark-variant.css` hace que la variante `dark:` de Tailwind siga el tema de la página. Sin ella, una página oscura en un equipo configurado en modo claro conserva líneas de tabla blancas y tags claros. Omítela si tu proyecto declara su propia variante `dark`.

Estas dos líneas `@source` son suficientes a partir de la versión 2026.12.28. En una versión anterior, un selector de fecha mostraba sus días en una sola columna, a menos que una tercera línea nombrara `element-blade/src`. Ahora puedes borrar esa línea.

La última línea `@source` abarca la interfaz que el plugin de Alpine construye desde JavaScript. Consérvala aunque las vistas de Blade contengan la mayoría de esas mismas clases: sin ella, el diálogo de `$ispaConfirm` y `x-ispa-confirm` se abre en la esquina superior izquierda de la página, con el ancho justo de su texto y sobre un fondo mucho más tenue.

Cada ruta se calcula desde la carpeta del archivo CSS que contiene la línea `@source`. Desde `resources/css/app.css`, la raíz del proyecto está dos niveles más arriba, de ahí `../../`. Si tu archivo CSS es `resources/app.css`, la raíz está un nivel más arriba, así que escribe `../vendor/...` y `../node_modules/...`. Una ruta que no apunta a ningún sitio no hace fallar la compilación. Los componentes simplemente aparecen sin estilos.

## Configura Alpine

En el archivo JavaScript principal:

```js
import Alpine from 'alpinejs'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

Si en cambio cargas Alpine como un script estático, carga antes el archivo IIFE del plugin. Este se registra por sí mismo cuando Alpine arranca:

```html
<script defer src="/vendor/element-alpine.iife.js"></script>
<script defer src="/vendor/alpine.min.js"></script>
```

Pon `<x-ispa::strings />` una sola vez en el layout. Escribe, en el idioma de la aplicación, los textos que necesita la interfaz construida con JavaScript (los botones OK y Cancel de `$ispaConfirm` y el botón de descartar de `$ispaNotify`). Sin él, esos textos están en inglés.

## Configura el layout

Este es un layout completo. Guárdalo como `resources/views/components/layout.blade.php` y úsalo en una página como `<x-layout title="Posts">`. Si ya tienes un layout, añade las líneas que empiezan por `<x-ispa::`, el último bloque y las clases de `<body>`:

```blade
@props(['title'])
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title }}</title>
    <x-ispa::theme-head />
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-bg text-ink">
    <header class="flex items-center justify-between px-4 py-3">
        <a href="/">{{ config('app.name') }}</a>
        <x-ispa::theme-switch variant="toggle" />
    </header>
    <main class="px-4 py-6">
        {{ $slot }}
    </main>
    <x-ispa::strings />
    <x-ispa::toast />
    @if (session('status'))
        <div x-data x-init="$ispaToast.success(@js(session('status')))"></div>
    @endif
</body>
</html>
```

`theme-head` aplica el tema guardado antes de que se pinte la página por primera vez, y `bg-bg text-ink` colorean la página en los dos temas. El último bloque muestra como toast el mensaje flash de una redirección, como `->with('status', 'Saved.')`.

## Usa un componente

En este ejemplo, `$periods` y la ruta `posts.create` representan los tuyos:

```html
<x-ispa::alert variant="success" title="Saved" dismissible>Your changes are saved.</x-ispa::alert>

<x-ispa::segmented model-value="week" :options="$periods" aria-label="Period" x-model="period" />

<x-ispa::button variant="primary" href="{{ route('posts.create') }}">Write a post</x-ispa::button>
```

- Las props son las props del contrato de cada componente, escritas en kebab case: `native-type`, `model-value`.
- Los atributos adicionales (`class`, `wire:*`, `x-*`, `data-*`) se fusionan en el elemento raíz.
- Cada componente renderiza su estado final en el servidor. La página se puede leer y usar antes de que Alpine arranque.
- `segmented`, `switch` y un `alert` que se pueda descartar vinculan su valor con `x-model` en la etiqueta y emiten `change` (o `close`).
- Pon un `<x-ispa::toast />` en el layout y después lanza un mensaje con `$ispaToast.success('Saved')`.
- No hay router: `to` (una cadena) y `href` en `button` y `stat-tile` crean un enlace normal.

{% callout title="Conflictos de nombres con x-model" type="warning" %}
Con `x-model` en un componente, no des a la variable de la página el mismo nombre que la propiedad del propio componente en ese mismo elemento: `open` en dropdown, popover, popconfirm y tooltip, y `value` en los controles de formulario. La expresión vincularía el componente consigo mismo. Usa nombres como `isOpen` o `selected`.
{% /callout %}

## Formularios y diálogos que guardan

Mientras un botón de envío de un formulario está en `loading`, el formulario no se vuelve a enviar: otro botón de envío, la tecla Enter en un campo y `requestSubmit()` no hacen nada.

El botón OK de un modal cierra el diálogo al instante. Para guardar antes, pasa la promesa de la petición a `wait`. Hasta que la promesa se resuelve o se rechaza, el botón OK está ocupado y la persona no puede cerrar el diálogo:

```html
<div x-data="{ save: () => fetch('/tags/12', { method: 'POST' }).then((answer) => { if (! answer.ok) throw answer }) }">
  <x-ispa::button x-on:click="$dispatch('ispa-dialog-open', { id: 'rename' })">Rename</x-ispa::button>

  <x-ispa::modal id="rename" title="Rename the tag" x-on:ispa-ok="$event.detail.wait(save())">
    The new name is shown to everyone.
  </x-ispa::modal>
</div>
```

El diálogo se cierra cuando la promesa se cumple y sigue abierto cuando se rechaza, así que muestra tú el error. `fetch` no rechaza la promesa ante un estado de error, y por eso el ejemplo lanza una excepción. Con `ok-form`, el formulario se envía cuando la promesa se cumple.

**Un formulario que Laravel valida.** Envíalo con OK y vuelve a abrir el diálogo después de un rechazo. Aquí `posts.store` es tu propia ruta:

```blade
@php($refused = \IspaTech\Element\Blade\Support::refused('add-post'))

<x-ispa::button id="add-button" x-data x-on:click="$dispatch('ispa-dialog-open', { id: 'add' })">Add a post</x-ispa::button>

<x-ispa::modal id="add" title="Add a post" ok-text="Save" ok-form="add-form" opener="add-button" :open="$refused">
    <x-ispa::form id="add-form" form-key="add-post" method="post" :action="route('posts.store')" send-once>
        <x-ispa::form-item name="title" label="Title" html-for="title">
            <x-ispa::input id="title" name="title" />
        </x-ispa::form-item>
    </x-ispa::form>
</x-ispa::modal>
```

- `Support::refused('add-post')` es true cuando el formulario con ese `form-key` se envió y volvió rechazado. `$errors->any()` no basta: también abre este diálogo cuando se rechazó otro formulario de la página.
- El campo muestra por sí solo su mensaje y lo que se escribió. No escribes `@error` ni `old()`.
- Después de un rechazo, Cancel solo cierra el diálogo, y el texto rechazado sigue en él cuando se vuelve a abrir. [El diálogo del tutorial](/guides/first-crud-blade#6-escribe-el-dialogo) tiene la línea que lo corrige, y un solo diálogo para añadir y editar.

**Enviar una sola vez.** Desde la versión 2026.12.25, `send-once` en un formulario deja pasar el primer envío y detiene los siguientes hasta que la página se sustituye: un doble clic, Enter después de un clic, otro botón de envío, `requestSubmit()`. El botón presionado conserva su nombre y su valor. `send-once="5000"` permite volver a enviar el formulario después de cinco segundos, para una descarga o una respuesta que deja la página en su sitio. No detiene `form.submit()` y no aporta idempotencia en el servidor.

**Formularios con los mismos nombres de campo.** Laravel guarda los datos de entrada anteriores (old input) en una sola lista plana, así que un error bag con nombre no basta para separar dos formularios. `form-key` sí lo hace: después de una petición rechazada, solo el formulario que se envió muestra sus errores y lo que se escribió. El controlador se queda como está, pero tiene que redirigir con los datos de entrada, como hace `$request->validate()`.

```blade
<x-ispa::form method="post" :action="route('requests.reject', $request)" :form-key="'reject-'.$request->id" send-once>
    <x-ispa::form-item name="reason" label="Reason">
        <x-ispa::input name="reason" />
    </x-ispa::form-item>
    <x-ispa::button native-type="submit">Reject</x-ispa::button>
</x-ispa::form>
```

**Un drawer** funciona como un modal, con los mismos eventos y `ok-form`. Usa un modal para una pregunta o un formulario cortos, y un drawer para más campos o para ver detalles junto a la lista.

**Errores, diálogos y subidas.** `error-bag` indica qué error bag lee un formulario, para `validateWithBag`. Un diálogo que está abierto después de una recarga admite `opener`, el id del control que recibe el foco cuando se cierra. Un control de subida con `action` rechaza el envío mientras un archivo todavía se está subiendo. El repositorio tiene [una guía con un controlador y una vista](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/forms.md).

**Un formulario que envía tu script.** `$ispaErrors` muestra los errores de una respuesta 422 en los elementos de formulario; consulta [Muestra los errores del servidor en un formulario](/guides/server-errors#un-formulario-blade-que-envia-un-script).

## Búsqueda en un servidor

`x-ispa::select` filtra las opciones que están en la página. Con `remote`, pregunta a tu aplicación mientras una persona escribe:

```blade
<x-ispa::select name="student_id" :remote="route('students.options')" :remote-map="['value' => 'id', 'label' => 'name']" />
```

Esto empieza con la versión 2026.12.28 y está desactivado sin `remote`. La ruta tiene que decir quién puede ver los registros. [Elige entre muchos registros en Blade](/guides/blade-remote-select) tiene la ruta, el formulario de edición y la comprobación en el servidor.

## Pregunta antes de una acción

Blade no tiene una etiqueta `confirm`; el plugin de Alpine proporciona el diálogo. Pon `x-ispa-confirm` en un botón de envío o en un enlace. El clic pregunta primero: Cancel lo detiene y OK lo deja pasar. Añade `.danger` para que el botón OK sea rojo. El elemento debe estar dentro de un componente de Alpine, así que añade `x-data` si no lo está: sin él, el clic pasa y no se pregunta nada.

```blade
<x-ispa::button native-type="submit" x-data x-ispa-confirm.danger="'Delete this post?'">Delete</x-ispa::button>
```

En un script, `$ispaConfirm` devuelve una promesa que se resuelve con `true` al presionar OK y con `false` al presionar Cancel o Escape:

```html
<button type="button" x-data x-on:click="await $ispaConfirm({ title: 'Publish now?', content: 'Readers see it at once.', okText: 'Publish' }) && publish()">Publish</button>
```

Las opciones son `title`, `content`, `okText`, `cancelText`, `danger` y `confirmText`. No son las opciones del `confirm()` de Vue: no existen `okType`, `onOk` ni `onCancel`. El foco empieza en OK y, con `danger`, en Cancel, para que Enter no elimine nada. Para una pregunta pequeña junto a un botón, usa `popconfirm`.

## Una página de registros de Eloquent

El `data-source` de una tabla recibe un paginador tal como es:

```blade
<x-ispa::table row-key="id" :columns="[['key' => 'title', 'title' => 'Title', 'dataIndex' => 'title']]" :data-source="$posts" />
```

Con `$posts = Post::paginate(10)`, el total, el tamaño de página y el parámetro de página salen del paginador, y los enlaces conservan los demás parámetros de la consulta. Una clave `pagination` que indiques tú tiene prioridad. `simplePaginate()` y `cursorPaginate()` no tienen total: la tabla muestra las filas sin números de página, así que pon `{{ $posts->links() }}` debajo.

Esto funciona a partir de la versión 2026.12.26. En una versión anterior, un paginador muestra diez filas vacías: pasa `$posts->items()` con `:pagination="['total' => $posts->total(), 'pageSize' => $posts->perPage()]"`.

En un teléfono, una tabla puede mostrar cada registro como etiquetas y valores: añade `stack`; consulta [Una tabla en un teléfono y en un drawer](/guides/responsive-table).

## Componentes en una celda de tabla

`@ispaCell('key')` genera las celdas de una columna con cualquier código Blade, con `$record`, `$value`, `$index` y las variables de la página. `{{ }}` escapa como de costumbre. Las etiquetas de Blade dentro de una cadena o de una closure no se compilan, así que no escribas `'<x-ispa::button>'` en `cells`.

```blade
<x-ispa::table :columns="[['key' => 'name', 'title' => 'Name', 'dataIndex' => 'name'], ['key' => 'actions', 'title' => 'Actions']]" :data-source="$people">
    @ispaCell('actions')
        <x-ispa::button href="{{ route('people.edit', $record['id']) }}">Edit {{ $record['name'] }}</x-ispa::button>
    @endIspaCell
</x-ispa::table>
```

## Funciones que reciben un callback en Vue

Las props que reciben una función en Vue tienen un equivalente en Blade: las closures de `cells` en `table`, `load-url` en `tree` y `disabled-dates` en los selectores de fecha. El comentario de cabecera de cada vista de Blade indica cuál. El componente `chart` y el gráfico pequeño de stat tile no están disponibles en Blade.

## Contenido incrustado y la imagen de YouTube

`<x-ispa::embed>` crea el reproductor de un video o el mapa solo después de que el visitante presione el botón. De forma predeterminada todavía se hace una petición antes: un video de YouTube incrustado sin un `poster` propio muestra la imagen del video, y el navegador la carga desde `i.ytimg.com` junto con la página. A partir de la versión 2026.12.21, una página puede desactivarlo, cuando su aviso de privacidad o sus reglas de consentimiento exijan que no se envíe nada a un tercero antes de que el visitante actúe.

Para un solo contenido incrustado:

```blade
<x-ispa::embed src="https://youtu.be/VIDEO_ID" title="Welcome film" :youtube-poster="false" />
```

Para todo el sitio, publica el archivo de configuración con `php artisan vendor:publish --tag=ispa-element-config` y define lo siguiente en `config/ispa-element.php`:

```php
'embed' => [
    'youtube_poster' => false,
],
```

Un archivo de configuración publicado anteriormente no tiene la entrada `embed`; añádela. Vuelve a ejecutar `php artisan config:cache` si el sitio guarda su configuración en caché. El atributo de una etiqueta prevalece sobre el ajuste, así que un contenido incrustado concreto puede seguir mostrando la imagen con `youtube-poster`.

La opción abarca solo esta imagen. Un `poster` con una dirección en otro host, y `:facade="false"`, siguen contactando con ese host al cargar la página. Un contenido incrustado de una página que no sea un video ni un mapa no tiene fachada (facade), a menos que la etiqueta establezca `:facade="true"`. Consulta la [guía de privacidad de contenido incrustado](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/embed-privacy-migration.md) para saber qué revisar antes de activarla.

## Idioma, números e iconos

Los textos siguen el idioma de la aplicación (se incluyen `en` y `vi`). Para cambiar la redacción, publícalos:

```bash
php artisan vendor:publish --tag=ispa-element-lang
```

`count` y `stat-tile` dan formato a los números en el servidor según la configuración regional de la aplicación, con el mismo resultado que `Intl.NumberFormat` en el navegador.

Los iconos son un mapa que asocia cada nombre con un trazado SVG (de 24 por 24). El paquete incluye los iconos que usan sus propios componentes. Añade más en `config/ispa-element.php`:

```bash
php artisan vendor:publish --tag=ispa-element-config
```

## Extras de Alpine para las páginas del sitio

El plugin de Alpine también registra directivas que son útiles fuera de los componentes:

| Nombre | Para qué sirve |
| --- | --- |
| `x-ispa-reveal` | Marca como pendiente un elemento situado por debajo de la parte visible de la página, y después como revelado cuando entra en la vista al desplazarse. Aplica estilos al estado de espera con utilidades `not-print:data-[reveal=pending]:` para que una página impresa nunca tenga una sección oculta. |
| `x-ispa-count` | Da formato a un número según el idioma de la página y hace un conteo ascendente la primera vez que entra en la vista. El modificador `.odometer` hace rodar las columnas de dígitos. |

Si usas el plugin sin el paquete de Blade, añade su lista de clases como fuente de Tailwind:

```css
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Esta ruta también es para `resources/css/app.css`. Sigue la misma regla que la anterior.
