---
title: Intégrala en un proyecto con su propio CSS
description: Qué ocurre junto a tu propia hoja de estilos, Bootstrap, otra versión de Tailwind, un modo oscuro, una Content Security Policy o un servidor que genera las páginas, y qué hacer en cada caso.
---

Cada apartado explica lo que ves, por qué ocurre y qué funciona. Los números proceden de pequeñas páginas de prueba con la versión 2026.12.27, en Chromium: los estilos calculados y el tamaño de cada elemento, con el conflicto y sin él.

Hay dos tipos de paquetes que se comportan de forma distinta:

| Paquetes | Su CSS | Junto a otro CSS |
| --- | --- | --- |
| Vue, Blade | Utilidades de Tailwind que genera tu compilación. Están en una capa de cascada | Una regla tuya fuera de una capa prevalece sobre ellas |
| React, HTML puro, Svelte, Astro, `element-css` | Archivos compilados con nombres de clase que empiezan por `ispa-`. No están en ninguna capa | Prevalecen sobre una regla para un elemento sin clase, como `button { … }` |

Para un proyecto con mucho CSS antiguo, el segundo tipo es el más sencillo. Para Laravel paso a paso, lee [Añádela a un proyecto Laravel existente](/guides/existing-laravel).

## Versiones de Tailwind

| Tu proyecto | Qué funciona |
| --- | --- |
| Tailwind CSS 4.2 o posterior | Todos los paquetes |
| Tailwind CSS 3 | React, HTML puro y `element-css`, como se indica abajo. Svelte y Astro no se probaron. Vue y Blade, solo después de la [actualización](https://tailwindcss.com/docs/upgrade-guide) |
| Sin Tailwind | Los paquetes compilados. Vue y Blade necesitan que añadas Tailwind, y su reset cambia tus páginas actuales |

**Con Tailwind 3,** importa la hoja de estilos de la biblioteca después de la tuya. A partir de la versión 2026.12.28, los archivos compilados pasan por una compilación con Tailwind 3:

```bash
npm install --save-exact @ispa-tech/element-html@2026.12.28
```

```js
import '../css/app.css'
import '@ispa-tech/element-html/element.css'
import '@ispa-tech/element-html'
```

En el orden inverso desaparecen líneas entre las filas. No instales `@ispa-tech/element-tokens`: necesita Tailwind 4, y `npm install` se detiene con `ERESOLVE`.

**Una versión anterior detiene la compilación** con "`@layer base` is used but no matching `@tailwind base` directive is present". Actualízala, o copia la hoja de estilos en tu carpeta pública y cárgala con un `<link>`.

### El plugin @tailwindcss/forms

Este plugin da estilo a todos los campos de una página.

| Paquete | Lo que ves | Qué hacer |
| --- | --- | --- |
| React, HTML puro y los demás compilados | Una casilla marcada es oscura y no tiene tu color | Carga el plugin con `strategy: 'class'`. Tus propios campos necesitan entonces sus clases, como `form-input` |
| Blade anterior a 2026.12.28 | Un select con dos flechas, un segundo contorno en un campo con el foco, o un checkbox y un radio sin contorno de foco | Actualiza el paquete |

En Tailwind 3, la opción está en `tailwind.config.js`: `plugins: [forms({ strategy: 'class' })]`. Con ella, los campos del paquete de HTML puro quedaron igual que sin el plugin.

## Orden del CSS

**Vue y Blade.** Primero va Tailwind, después los tokens y después tu propio `@theme`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";

@theme static {
  --color-primary: #1e3a8a;
}
```

Si tu `@theme` estuviera antes que los tokens, prevalecerían los valores de estos: tu botón se volvería cian, y también cada `bg-primary` de tus páginas antiguas. Las líneas con `@source` están en la guía de [Vue](/getting-started/vue#configura-tailwind) y en la de [Blade](/getting-started/blade#configura-tailwind).

**Paquetes compilados.** Con las reglas para elementos sin clase y con Bootstrap, el orden no cambió nada en los componentes. Tailwind CSS 3 es la excepción: ahí la hoja de estilos de la biblioteca va al final; consulta [Versiones de Tailwind](#versiones-de-tailwind). Tus colores en `:root { … }` prevalecen en los dos órdenes, pero no desde dentro de una capa; consulta [Temas](/guides/theming#asigna-la-paleta-de-un-sitio-sin-tailwind-css).

## Reglas para elementos sin clase

**Lo que ves:** botones con tu color antiguo, campos con dos bordes o una tabla con líneas que el componente no tiene.

**Vue y Blade.** Tu regla está fuera de una capa, así que prevalece. Con cuatro reglas para `button`, `input`, `table` y `th, td`, cambiaron 98 de los 270 elementos de una página de Blade. Esto es lo que se probó:

| Dónde están tus reglas | Elementos de los componentes que cambian |
| --- | --- |
| Fuera de una capa, como antes | 98 de 270 |
| En `@layer base` | 43 de 270. Una utilidad prevalece solo cuando el componente define esa propiedad |
| Dentro de un contenedor `:where(.old-pages) { … }` | 0 de 270 |

Usa el contenedor. Está en [Un proyecto con su propio CSS](/getting-started/packages#un-proyecto-con-su-propio-css) y, para un proyecto con Tailwind, en el [paso 3 de la guía de Laravel](/guides/existing-laravel#tus-reglas-para-elementos-sin-clase).

**Paquetes compilados.** Las mismas cuatro reglas cambiaron 0 de 1369 elementos, tanto antes como después de la hoja de estilos de la biblioteca. Las reglas con más especificidad sí los alcanzan:

```css
form button { background: #a8326b; }
input[type="text"] { border: 2px solid #a8326b; }
```

Pon tu hoja de estilos en una capa. Las reglas que no están en una capa prevalecen entonces sobre ella, y las de los componentes no están en ninguna:

```css
@import url("/css/site.css") layer(site);
```

Después de esto, los componentes quedaron sin cambios. Carga de esta manera todo tu CSS y no solo una parte, para que tus reglas conserven el orden entre ellas. Tus valores para los colores de la biblioteca, como `--color-primary`, son la excepción: déjalos en un archivo fuera de la capa, o no tendrán efecto. Una regla con `!important` sigue prevaleciendo.

## Bootstrap

Probado con Bootstrap 5.3.

**React y HTML puro funcionan junto a él.** Dentro de los componentes solo cambiaron detalles, como la leyenda de un grupo de chips, que ocupa todo el ancho. Los elementos sin clase que pones dentro de un componente, como una etiqueta o un enlace, tienen el aspecto que define Bootstrap.

**Vue y Blade no pueden compartir una página con él.** Cambiaron 26 de los 62 elementos de una página de Vue. Un botón primario se volvió azul y los botones perdieron sus esquinas redondeadas. En el sentido contrario, un `collapse` de Bootstrap abierto se volvió invisible.

La causa son los nombres. Tanto Bootstrap como Tailwind tienen `bg-primary`, `px-3`, `collapse` y `container`, y Bootstrap escribe muchos de los suyos con `!important`. Poner Bootstrap en una capa no ayudó: siguieron cambiando 23 de los 62 elementos, y Bootstrap perdió el ancho de su `container`.

Lo que funciona es una sola hoja de estilos por página. En Laravel, crea `resources/css/element.css` con las líneas de Tailwind y de la biblioteca, y deja Bootstrap en `app.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Añade el archivo a `input` en `vite.config.js` y deja que el layout elija:

```blade
@vite([request()->routeIs('customers.*') ? 'resources/css/element.css' : 'resources/css/app.css', 'resources/js/app.js'])
```

**El límite:** la navegación de la página nueva tampoco tiene Bootstrap, así que necesita una segunda versión. Una aplicación con una sola página para todo, como con Vue Router, no puede separar los dos. En ese caso, usa un paquete compilado.

## Modo oscuro

Los componentes se oscurecen con `class="dark"` o `data-theme="dark"` en `<html>`, y con nada más. Puede que tus páginas lo hagan de otra manera:

| Tus páginas | Lo que ves | Qué hacer |
| --- | --- | --- |
| Solo tienen modo claro | Con `<x-ispa::theme-head />`, una persona con un equipo en modo oscuro ve componentes oscuros en una página clara | Omite `theme-head` y el selector de tema. Conserva `dark-variant.css` |
| Usan `dark:` y siguen la configuración del equipo | Páginas oscuras con componentes claros. Con `dark-variant.css`, tu propio `dark:` deja de seguir al equipo | Importa `system-dark.css` en lugar de `dark-variant.css`. O conserva `dark-variant.css` y deja que `theme-head` defina el tema |
| Ponen ellas mismas `class="dark"`, con un `@custom-variant dark` | Ningún problema, mientras `theme-head` no esté presente. Definiría un segundo tema junto al tuyo | Omite `dark-variant.css`, `theme-head` y el selector de tema |
| Usan otro nombre, como `data-bs-theme` de Bootstrap | Componentes claros en una página oscura | Define `data-theme` con el mismo script |

[Temas](/guides/theming#modo-oscuro) tiene el script para la cabecera (head) de una página y los colores.

## Content Security Policy

Esto es lo que necesitan los paquetes. Las infracciones se contaron con la política como cabecera de la respuesta, mientras se usaban botones, diálogos, selects, switches y mensajes.

| Paquete | `script-src` | `style-src` |
| --- | --- | --- |
| Vue y React, renderizados en el navegador | `'self'` | `'self'` |
| HTML puro | `'self'` | `'self'`, y `style-src-attr 'unsafe-inline'` para el marcado con un atributo `style` |
| Vue, React y Next.js, renderizados en un servidor | `'self'`, y lo que necesite tu framework para sus propios scripts | `'self'`, y `style-src-attr 'unsafe-inline'` |
| Blade con `@alpinejs/csp` | `'self'`, y un nonce para `theme-head` | `'self'`, y `style-src-attr 'unsafe-inline'` |
| Blade con el Alpine habitual | `'self' 'unsafe-eval'`, y un nonce para `theme-head` | `'self'`, y `style-src-attr 'unsafe-inline'` |

### Blade sin unsafe-eval

**Lo que ves:** la página está ahí, pero ningún botón, switch ni select hace nada. La consola menciona `unsafe-eval`.

**La causa:** la versión habitual de Alpine.js ejecuta como JavaScript el texto de atributos como `x-on:click`, y la política lo prohíbe.

**Qué hacer:** usa la versión de Alpine para políticas estrictas. A partir de la versión 2026.12.28, los componentes del paquete de Blade funcionan con ella. Es una elección que haces tú; con la versión habitual no cambia nada.

```bash
npm install --save-exact @alpinejs/csp
```

```js
import Alpine from '@alpinejs/csp'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

Esta versión también limita las expresiones que escribes tú:

| Funciona | No funciona |
| --- | --- |
| `open = true`, `save($event)`, `a ? b : c` | Dos instrucciones con `;`, funciones flecha, `?.`, `??`, plantillas literales (template literals) |
| `x-data="{ open: false }"` | Un método dentro de `x-data="{ … }"` |
| `$dispatch('x')`, `$ispaToast.success('Saved')` | `window`, `JSON`, `Math`, `fetch` |

Pon el resto en `Alpine.data('name', () => ({ … }))` en tu script. Para un valor que viene de PHP, escribe `{{ \IspaTech\Element\Blade\Js::from($value) }}`: `@js` de Laravel escribe `JSON.parse(…)` para una lista, algo que esta versión no conoce. La [guía del paquete](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/csp.md) tiene la tabla completa.

Si sigues con la versión habitual, la política necesita `'unsafe-eval'` en `script-src`. No se probó con esta versión un proyecto en el que Livewire arranca Alpine.

En Laravel, un middleware escribe la política. Crea `app/Http/Middleware/ContentSecurityPolicy.php`:

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

class ContentSecurityPolicy
{
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = Vite::useCspNonce();
        $response = $next($request);

        $response->headers->set('Content-Security-Policy', implode('; ', [
            "default-src 'self'",
            "script-src 'self' 'nonce-{$nonce}'",
            "style-src 'self' 'nonce-{$nonce}'",
            "style-src-attr 'unsafe-inline'",
            "img-src 'self' data:",
        ]));

        return $response;
    }
}
```

Añádelo en `bootstrap/app.php`, dentro de `withMiddleware`:

```php
$middleware->web(append: [\App\Http\Middleware\ContentSecurityPolicy::class]);
```

Si tu layout tiene el componente del tema, dale el nonce. Sin él, el tema guardado se aplica solo después de que la página se haya mostrado, o nunca:

```blade
<x-ispa::theme-head :nonce="Vite::cspNonce()" />
```

`<x-ispa::strings />` no necesita un nonce, porque contiene datos y ningún script. Añade los hosts que usen tus páginas, como uno para las fuentes. Esta política es para los archivos compilados: `npm run dev` carga desde otra dirección.

**Tus propios atributos `onclick` dejan de funcionar** con esta política, porque un nonce no los cubre. En Laravel Breeze ocurre con el enlace "Log Out", que entonces termina en una página de error. En `resources/views/layouts/navigation.blade.php`, sustituye su `onclick="…"` en los dos lugares:

```blade
x-on:click.prevent="$el.closest('form').submit()"
```

### Atributos de estilo

**Lo que ves** sin `style-src-attr 'unsafe-inline'`: un diálogo de Blade que solo es tan ancho como su texto, 171 px en lugar de 400 px. En HTML puro, barras de progreso, selects y estrellas con un tamaño incorrecto.

**La causa:** el marcado tiene un atributo `style` para los tamaños que tú eliges, y la política lo bloquea. Un estilo que un script define más tarde sí se permite, y por eso Vue y React en el navegador no necesitan nada. Las páginas de Vue y React generadas en un servidor también tenían esos atributos. En la prueba se veían igual después de que el script arrancara.

Un atributo `style` no ejecuta ningún script, así que este permiso es mucho más limitado que `'unsafe-inline'` para los scripts.

## Páginas generadas en un servidor

**Blade** genera cada componente ya terminado. La página se puede leer antes de que Alpine arranque.

**Next.js.** Con Next.js 16 se creó una página del App Router con botones, campos, un select, una tabla y un diálogo. El HTML del servidor contenía los componentes, y el navegador lo reutilizó sin ningún mensaje. Los componentes con funciones necesitan `'use client'`; consulta [Next.js](/getting-started/react#next-js).

**Vue.** A partir de la versión 2026.12.27, los componentes se pueden renderizar con `renderToString`.

- **Lo que ves:** `Hydration completed but contains mismatches`, cuando la página tiene un diálogo.
- **La causa:** un diálogo se inserta en `<body>`, y Vue entrega esa parte por separado.
- **Qué hacer:** escríbela en la página, antes de `</body>`:

```js
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

export async function render() {
  const context = {}
  const html = await renderToString(createSSRApp(App), context)

  return `<!doctype html><html lang="en"><body><div id="app">${html}</div>${context.teleports?.body ?? ''}</body></html>`
}
```

Añade tu hoja de estilos y tu script como antes. Con una versión anterior, o con un paquete que todavía dice `document is not defined`, actualiza primero.

## Al cambiar de año

**Lo que ves:** en enero, `npm update` o `composer update` no encuentran nada nuevo.

**La causa:** el primer número de una versión es el año. El rango `^2026.12.28` no acepta ninguna versión de 2027.

**Qué hacer:** escribe números exactos y cambia todos los paquetes de iSPA Element a la vez, después de leer [Actualización](/guides/upgrading#un-rango-con-acento-circunflejo-termina-con-el-ano).

## Límites conocidos

**Para esto no hay solución:**

- Vue y Blade no funcionan con Tailwind CSS 3, ni en la misma página que Bootstrap.
- Blade necesita `style-src-attr 'unsafe-inline'` en una Content Security Policy, también con `@alpinejs/csp`.

**Esto no se probó:**

- Firefox y Safari. Todos los resultados de esta página proceden de Chromium.
- Nuxt, SvelteKit y las páginas que un servidor envía por partes (streaming).
- Svelte y Astro junto a otro CSS y con una política. Su CSS tiene la misma forma que el de React y HTML puro.
- El nonce de Next.js. La prueba permitió los scripts en línea con `'unsafe-inline'`.
- Los componentes que cargan algo externo, como un video o un mapa, con una política. Necesitan su dirección en `frame-src` o `img-src`.
- `@tailwindcss/forms` con el paquete de Vue.
- El modo oscuro de Bootstrap (`data-bs-theme`) junto con `data-theme`.

## Siguientes pasos

- [Añádela a un proyecto Laravel existente](/guides/existing-laravel): el recorrido completo, con una tabla, un formulario y un diálogo.
- [Un proyecto con su propio CSS](/getting-started/packages#un-proyecto-con-su-propio-css): el contenedor para un proyecto sin Tailwind.
- [Temas](/guides/theming): tus colores, en modo claro y oscuro.
- [Solución de problemas](/guides/troubleshooting): otros fallos, según lo que ves.
