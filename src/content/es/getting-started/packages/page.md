---
title: Elige un paquete
description: Qué paquete de iSPA Element se ajusta a tu proyecto, qué necesita y qué incluye.
---

Todos los paquetes parten de un mismo conjunto de tokens, contratos de comportamiento y recetas de estilo. Un botón tiene el mismo aspecto, el mismo comportamiento con el teclado y los mismos atributos ARIA en todas las plataformas web. En una aplicación móvil tiene el mismo aspecto, con el comportamiento táctil y los nombres para el lector de pantalla propios del teléfono. Lo que cambia es la forma de instalar cada paquete y cuántos componentes tiene.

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

## Comprueba primero que estén tus componentes

Solo Vue tiene todos los componentes. Los paquetes sin Tailwind tienen los que usa la mayoría de las páginas: botones, formularios, selectores de fecha, tablas, diálogos, pestañas, estado y progreso. No tienen, por ejemplo, menú, dropdown, carga de archivos ni gráficos. Los toasts están disponibles en Vue, Blade, React Native y Flutter.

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
npm install @ispa-tech/element-react@latest @ispa-tech/element-css@latest
```

El paquete de Flutter se actualiza con `flutter pub upgrade ispa_element`. La extensión de Shopify lleva el número de la versión a la que pertenece. Los widgets de Mendix tienen su propio número de versión.

## Navegadores

Esto se refiere a los paquetes web. Los compilados funcionan en Chrome 114, Firefox 128 y Safari 17, o versiones posteriores. Los paquetes de Vue y Blade necesitan como mínimo los [navegadores de Tailwind CSS 4](https://tailwindcss.com/docs/compatibility). Las comprobaciones de cada versión se ejecutan en Chromium. Prueba en Safari y Firefox las páginas que te importen antes de publicarlas.
