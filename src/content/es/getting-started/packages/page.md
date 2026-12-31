---
title: Elige un paquete
description: Qué paquete de iSPA Element se ajusta a tu proyecto, qué necesita y qué incluye.
---

Todos los paquetes parten de un mismo conjunto de tokens, contratos de comportamiento y recetas de estilo. Un botón tiene el mismo aspecto, el mismo comportamiento con el teclado y los mismos atributos ARIA en todas las plataformas web. En una aplicación móvil tiene el mismo aspecto, con el comportamiento táctil y los nombres para el lector de pantalla propios del teléfono. Lo que cambia es la forma de instalar cada paquete y cuántos componentes tiene.

## Cuál elegir

Usa el paquete del framework que ya usas. Cuando empieces algo nuevo:

- **Laravel genera el HTML de las páginas:** Blade. **Laravel u otro servidor solo responde con JSON:** Vue o React.
- **Una aplicación de administración con muchos tipos de pantallas:** Vue, porque es el único paquete con todos los componentes.
- **Una página sin paso de compilación,** como un sitio PHP o un informe: HTML puro.

Para empezar con algo que ya funciona, copia un [proyecto inicial](/starters). Para aprender paso a paso, construye tu primera lista con [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react), [Laravel Blade](/guides/first-crud-blade) o [HTML puro](/guides/first-crud-html).

## Según tu proyecto

| Tu proyecto | Paquete | Requisitos | Componentes |
| --- | --- | --- | --- |
| [Vue](/getting-started/vue) | `@ispa-tech/element-vue` | Vue 3.5, Tailwind CSS 4.2 | {% component-count platform="vue" /%} |
| [Laravel Blade](/getting-started/blade) | `ispa-tech/element-blade` y `@ispa-tech/element-alpine` | PHP 8.3 con `ext-intl`, Laravel 12 o 13, Alpine.js 3.13, Tailwind CSS 4.2 | {% component-count platform="blade" /%} |
| [Laravel Rust](/getting-started/laravel-rust) | El paquete de React, Svelte o Vue | Laravel for Rust, probado con el starter 0.5.0 | Los del paquete que elijas |
| [React, Next.js](/getting-started/react) | `@ispa-tech/element-react` y `@ispa-tech/element-css` | React 18 | {% component-count platform="react" /%} |
| [Una página sin framework](/getting-started/html) | `@ispa-tech/element-html` | Nada | {% component-count platform="html" /%} |
| [Astro](/getting-started/astro) | `@ispa-tech/element-astro` | Astro 5 | {% component-count platform="astro" /%} |
| [Svelte, SvelteKit](/getting-started/svelte) | `@ispa-tech/element-svelte` | Svelte 5.57 | {% component-count platform="svelte" /%} |
| [Un tema de Shopify](/getting-started/shopify) | Una extensión de app para temas, desde las versiones publicadas en GitHub | Una app de Shopify y un tema de Online Store 2.0 | 26 bloques |
| [Una aplicación Mendix](/getting-started/mendix) | Widgets, desde su propio repositorio | Studio Pro, probado en 11.11 | {% component-count platform="mendix" /%} widgets |
| [Una aplicación React Native](/getting-started/react-native) | `@ispa-tech/element-react-native` | React Native 0.81, React 19 | {% component-count platform="react-native" /%} |
| [Una aplicación Flutter](/getting-started/flutter) | `ispa_element`, desde pub.dev | Flutter 3.44 | {% component-count platform="flutter" /%} |
| [Tu propio marcado, sin Tailwind](/getting-started/css) | `@ispa-tech/element-css` | Nada | Solo estilos |
| [Tus propios componentes, con Tailwind](/getting-started/tokens) | `@ispa-tech/element-tokens` | Tailwind CSS 4.2 | Solo tokens |

Las versiones indicadas son las mínimas. Los paquetes de npm instalan por sí solos `@ispa-tech/element-core`, la lógica que comparten.

## Qué contiene cada paquete

| Paquete | Para qué sirve |
| --- | --- |
| `@ispa-tech/element-vue` | Plugin de Vue 3, resolver de importación automática y componentes. |
| `ispa-tech/element-blade` | Paquete de Composer con los componentes Blade para Laravel. |
| `@ispa-tech/element-alpine` | Plugin de Alpine.js 3: el comportamiento de los componentes Blade, además de las directivas reveal y count. |
| `@ispa-tech/element-react` | Componentes para React y para el App Router de Next.js. |
| `@ispa-tech/element-html` | Una hoja de estilos y un script para páginas sin framework. |
| `@ispa-tech/element-astro` | Componentes para Astro. |
| `@ispa-tech/element-svelte` | Componentes para Svelte 5 y SvelteKit. |
| `@ispa-tech/element-react-native` | Componentes para aplicaciones React Native en Android e iOS. |
| `ispa_element` | Los widgets de Flutter, en pub.dev. |
| `@ispa-tech/element-css` | Los estilos como CSS compilado, para páginas sin Tailwind. |
| `@ispa-tech/element-tokens` | Tokens de diseño `@theme` de Tailwind CSS 4: colores con valores claros y oscuros, colores de estado, colores para gráficos y movimiento. Solo CSS. |
| `@ispa-tech/element-contracts` | Contratos de comportamiento (estados, teclado, ARIA, movimiento) validados con un JSON Schema. Las páginas de los componentes se generan a partir de ellos. |
| `@ispa-tech/element-core` | Lógica en TypeScript, independiente de cualquier framework, que comparten los paquetes. |
| `@ispa-tech/element-codemod` | Busca los componentes de Ant Design Vue en un proyecto y los reescribe como componentes de iSPA Element. |
| [Extensión de app para temas](/getting-started/shopify) | 26 bloques para temas de Shopify. |
| [Widgets de Mendix](/getting-started/mendix) | Widgets conectables para aplicaciones web de Mendix. |

## Comprueba primero que estén tus componentes

Solo Vue tiene todos los componentes. Los paquetes sin Tailwind tienen los que usa la mayoría de las páginas: botones, formularios, selectores de fecha, tablas, diálogos, pestañas, estado y progreso. No tienen, por ejemplo, menú, dropdown, carga de archivos ni gráficos. Los toasts están disponibles en Vue, Blade, React, React Native y Flutter. El paquete de HTML solo tiene sus estilos, y [el tutorial de HTML puro](/guides/first-crud-html#5-escribe-el-script) muestra las pocas líneas de script que los acompañan.

Cada página de [Componentes](/components) indica bajo el título las plataformas del componente y muestra los ejemplos de la plataforma que elijas.

## Con Tailwind CSS o sin él

Los componentes de Vue y Blade llevan clases de utilidad de Tailwind, y tu propia compilación genera el CSS. Los demás paquetes web traen CSS compilado, con nombres de clase que empiezan por `ispa-`. Sus páginas no necesitan Tailwind ni un reset de CSS, y los estilos no cambian nada fuera de los componentes.

Un proyecto con Tailwind también puede usar los paquetes compilados, con una diferencia. Tailwind 4 coloca sus utilidades en una capa de cascada, y cualquier regla que no esté en una capa tiene prioridad sobre ellas. Por eso una utilidad no puede cambiar lo que el propio componente define, como el radio de un botón. Marca esa utilidad como importante:

```tsx
<IButton className="mt-4">The margin works, because the button sets none</IButton>
<IButton className="rounded-full!">The radius needs the exclamation mark</IButton>
```

Para los colores, define los [tokens](/guides/theming) en lugar de clases sueltas.

Los paquetes de React Native y Flutter no tienen CSS. Sus colores provienen de un objeto de tema.

## Añádelo a un proyecto existente

No hay que reescribir nada. Los componentes pueden convivir con los que ya tienes, y puedes cambiar una página cada vez.

1. **Revisa tu Tailwind CSS.** Vue y Blade necesitan la versión 4.2. Con la versión 3, [actualízalo primero](https://tailwindcss.com/docs/upgrade-guide) o usa un paquete con CSS compilado.
2. **Protege tus páginas actuales.** Tus propios estilos pueden cambiar los componentes, y `@import "tailwindcss"` restablece los encabezados, las listas y los botones de tus páginas. La [sección siguiente](#un-proyecto-con-su-propio-css) mantiene separadas ambas cosas.
3. **Instala y configura** como indica la guía de tu framework, y pon un botón en una página. Si tiene sus colores, la configuración es correcta.
4. **Decide quién define el tema.** Los componentes se oscurecen con `class="dark"` o `data-theme="dark"` en `<html>`. Si tu proyecto ya tiene un modo oscuro, haz que defina uno de los dos. Si declara su propia variante `dark`, omite `dark-variant.css`.
5. **Define tus colores** en los [tokens](/guides/theming), para que las partes antiguas y las nuevas se vean iguales.

Si el proyecto usa Ant Design Vue, `@ispa-tech/element-codemod` enumera sus componentes y reescribe muchos de ellos; consulta su [readme](https://github.com/iSPA-tech/ispa-element/tree/main/packages/codemod#readme).

### Un proyecto con su propio CSS

Dos cosas fallan sin aviso, porque ni la compilación ni el navegador las señalan:

- **Tus reglas para elementos sin clase llegan a los componentes.** Una regla como `button { … }`, `input { … }` o `table { … }` fuera de una capa de cascada tiene prioridad sobre las clases de los componentes, así que un botón de eliminar toma el color de tu marca y un campo acaba con dos bordes.
- **La configuración llega a tus páginas.** `@import "tailwindcss"` restablece encabezados, listas, botones y campos. `@ispa-tech/element-tokens` define un contorno de foco en todos los elementos. Los paquetes con CSS compilado no traen ese restablecimiento.

Pon dentro de un contenedor tus reglas actuales para elementos sin clase y deshaz allí el restablecimiento. Si esas páginas ya usan utilidades de Tailwind, omite la línea con `all: revert`: también quita las utilidades, y las páginas pierden su disposición.

```css
/* after the setup lines */
:where(.old-pages) {
  /* What the reset of Tailwind took away. */
  :where(:not(svg, svg *, img, video, canvas, iframe)) { all: revert; }

  /* Your rules for bare elements, moved in here unchanged. */
  * { box-sizing: border-box; }
  h2 { font-size: 1.3rem; }
  button { background: #a8326b; color: white; border-radius: 999px; }
}
```

Después pon `class="old-pages"` en las partes de la página que no tienen ningún componente de iSPA Element: la cabecera antigua y el `<main>` de las páginas antiguas. No lo pongas en las páginas nuevas. Las reglas para `html`, `body` y tus propias clases se quedan fuera, tal como están.

- No pongas la clase en `<body>`. Los diálogos, las preguntas y los mensajes se insertan al final de `<body>`, y tus reglas volverían a alcanzarlos.
- Haz una captura de cada página antigua antes y después. En un proyecto de prueba con tres páginas, 28 capturas resultaron idénticas después, en modo claro y oscuro, a 390 y 1280 px.

## Un botón en cada plataforma

**Vue**

```html
<i-button variant="primary" @click="save">Save</i-button>
```

**Blade**

```html
<x-ispa::button variant="primary" @click="save">Save</x-ispa::button>
```

**React**

```tsx
<IButton variant="primary" onClick={save}>Save</IButton>
```

**Astro**

```html
<IButton variant="primary" id="save">Save</IButton>
```

**Svelte**

```html
<IButton variant="primary" onclick={save}>Save</IButton>
```

**HTML puro**

```html
<button type="button" class="ispa-button ispa-button--primary ispa-button--base" id="save">Save</button>
```

**React Native**

```tsx
<IButton variant="primary" onPress={save}>Save</IButton>
```

**Flutter**

```dart
IButton(variant: IButtonVariant.primary, onPressed: save, child: const Text('Save'))
```

## Valores, eventos y contenido

Las tablas de las páginas de componentes usan los nombres del contrato. Así los escribe cada plataforma:

| Qué | Vue | Blade | React | Svelte | Astro y HTML puro |
| --- | --- | --- | --- | --- | --- |
| Valor | `v-model` | `model-value`, `x-model` | `value` y `onChange` | `bind:value` | El valor del campo nativo |
| Abrir un modal | `v-model` | `$dispatch('ispa-dialog-open', { id })` | `open` y `onClose` | `bind:open` | Un botón con `commandfor`, o `showModal()` |
| Evento | `@change` | `@change` | `onChange` | `onchange` | `addEventListener` |
| Contenido con marcado | Slot | Slot | Una prop, como `title` o `footer` | Snippet | Slot en Astro, tu propio marcado en HTML |
| Otros textos | `t` del plugin | Archivos de idioma de Laravel | `IspaProvider` | `setTexts` | `data-ispa-texts` |

Los dos paquetes para aplicaciones móviles:

| Qué | React Native | Flutter |
| --- | --- | --- |
| Valor | `value` y `onChange` | `value` y `onChanged` |
| Abrir un modal | `open` y `onClose` | `IModal.show` o `IModal.confirm` |
| Evento | `onPress`, `onChange` | `onPressed`, `onChanged` |
| Contenido propio | Una prop, como `title` o `footer` | Un widget como `child`, `title` o `footer` |
| Otros textos | `t` de `IspaProvider` | `t` de `IspaTheme` |

## Versiones

Todos los paquetes de npm, el paquete de Blade y el paquete de Flutter tienen el mismo número de versión: el año, el mes y el número de versiones publicadas en ese mes, como `2026.12.25`. Actualízalos juntos. `@ispa-tech/element-react` exige exactamente su misma versión de `@ispa-tech/element-css`, y npm se detiene con `ERESOLVE` cuando las versiones de tu proyecto no coinciden. Indica ambos en un solo comando:

```bash
npm install --save-exact @ispa-tech/element-react@latest @ispa-tech/element-css@latest
```

Una aplicación fija la versión exacta y guarda su lockfile en el repositorio. El número es el año, el mes y un contador, no una versión semántica: un rango con `^` acepta todas las versiones posteriores del mismo año, incluidas las que cambian el comportamiento, y ninguna del año siguiente. `--save-exact` escribe el número sin rango; con Composer, indica el número, como en `composer require ispa-tech/element-blade:<version>`.

El paquete de Flutter se actualiza con `flutter pub upgrade ispa_element`. La extensión de Shopify lleva el número de la versión a la que pertenece. Los widgets de Mendix tienen su propio número de versión.

## Navegadores

Esto se refiere a los paquetes web. Los compilados funcionan en Chrome 114, Firefox 128 y Safari 17, o versiones posteriores. Los paquetes de Vue y Blade necesitan como mínimo los [navegadores de Tailwind CSS 4](https://tailwindcss.com/docs/compatibility). La mayoría de las comprobaciones se ejecutan solo en Chromium. Prueba en Safari y Firefox las páginas que te importen antes de publicarlas. [Compatibilidad con navegadores y límites conocidos](/guides/browser-support) indica qué se probó y dónde.
