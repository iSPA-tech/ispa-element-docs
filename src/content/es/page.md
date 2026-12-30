---
title: Primeros pasos con iSPA Element
description: Una biblioteca de componentes de código abierto para interfaces de administración, sitios web y aplicaciones móviles, para Vue, Laravel, React, Astro, Svelte, Shopify, Mendix, HTML puro, React Native y Flutter.
---

iSPA Element es una biblioteca de componentes de código abierto (MIT) para interfaces de administración, sitios web y aplicaciones móviles, publicada en [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Todos los paquetes se basan en un mismo conjunto de tokens de diseño, contratos de comportamiento y recetas de estilo, de modo que un componente se ve y se comporta igual en una aplicación Vue, en una vista de Laravel y en una página sin ningún framework. Los paquetes de React Native y Flutter siguen los mismos tokens y contratos con vistas nativas.

## Por dónde empezar

{% quick-links %}

{% quick-link title="Elige un paquete" icon="lightbulb" href="/getting-started/packages" description="Qué necesita cada paquete, cuántos componentes tiene y en qué se diferencian." /%}

{% quick-link title="Componentes" icon="plugins" href="/components" description="Todos los componentes, con ejemplos en vivo, props, mapa de teclado y ARIA." /%}

{% quick-link title="Vue" icon="installation" href="/getting-started/vue" description="Todos los componentes, dentro de la compilación de Tailwind de tu aplicación." /%}

{% quick-link title="Blade + Alpine" icon="presets" href="/getting-started/blade" description="Componentes para vistas de Laravel, con Alpine para el comportamiento." /%}

{% quick-link title="React y Next.js" icon="installation" href="/getting-started/react" description="Componentes con estilos compilados, para componentes de cliente y de servidor." /%}

{% quick-link title="HTML puro" icon="presets" href="/getting-started/html" description="Una hoja de estilos y un script, sin paso de compilación." /%}

{% quick-link title="Astro" icon="installation" href="/getting-started/astro" description="HTML puro desde el servidor, solo con los estilos que necesita cada página." /%}

{% quick-link title="Svelte y SvelteKit" icon="installation" href="/getting-started/svelte" description="Componentes para Svelte 5, con bindings y acciones de formulario." /%}

{% quick-link title="Shopify" icon="presets" href="/getting-started/shopify" description="26 bloques para el editor de temas, dentro de una app propia." /%}

{% quick-link title="Mendix" icon="presets" href="/getting-started/mendix" description="Widgets conectables para Studio Pro." /%}

{% quick-link title="React Native" icon="installation" href="/getting-started/react-native" description="Componentes nativos para Android e iOS, con o sin Expo." /%}

{% quick-link title="Flutter" icon="installation" href="/getting-started/flutter" description="Widgets para aplicaciones Material, aplicaciones Cupertino y aplicaciones que no usan ninguno de los dos." /%}

{% /quick-links %}

## Qué incluye la biblioteca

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

## Principios

- **El contrato primero.** Cada componente tiene un contrato que enumera sus props, slots, eventos, mapa de teclado, atributos ARIA y movimiento. Una prueba y un control en el navegador verifican el componente contra ese contrato, así que las tablas de la página de un componente reflejan lo que hace el código.
- **Tokens, no temas.** Los colores, las curvas y las duraciones son variables CSS en la web, y un objeto de tema en React Native y Flutter. Aplicas tu propia paleta asignando valores a unos pocos nombres semánticos. Consulta [Temas](/guides/theming).
- **Legible antes de JavaScript.** Cuando es un servidor el que escribe la página, como con Blade, Next.js, Astro y SvelteKit, el contenido está en el HTML antes de que se ejecute ningún script.
- **Sobrio por defecto.** La capa expresiva, con más movimiento y profundidad, es opcional y está desactivada hasta que la actives. Consulta [Capa expresiva](/guides/expressive).
- **Accesible por defecto.** Los componentes web se comprueban en modo claro y oscuro, a 375px, solo con el teclado, con movimiento reducido y con axe. Los nativos tienen sus propias comprobaciones. Consulta [Accesibilidad y movimiento](/guides/accessibility).

{% callout title="Versiones" %}
Las versiones se numeran por calendario: el año, el mes y el número de versiones publicadas en ese mes, como `2026.12.24`. Todos los paquetes de una versión tienen el mismo número. Actualízalos juntos.
{% /callout %}
