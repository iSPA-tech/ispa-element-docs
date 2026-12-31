---
title: iSPA Element
description: Una biblioteca de componentes de código abierto para las pantallas en las que se trabaja, para Vue, Laravel Blade, React, HTML puro, Svelte, Astro, Shopify, Mendix, React Native y Flutter.
---

iSPA Element es una biblioteca de componentes de código abierto para Vue, Laravel Blade, React, HTML puro y más. Es gratuita, con licencia MIT, y no necesita iSPA CMS. El código fuente está en [github.com/iSPA-tech/ispa-element](https://github.com/iSPA-tech/ispa-element). Detrás de cada paquete hay un mismo conjunto de tokens de diseño, contratos de comportamiento y recetas de estilo, de modo que un componente se ve y se comporta igual en una aplicación Vue, en una vista de Laravel y en una página sin ningún framework. Los paquetes de React Native y Flutter siguen los mismos tokens y contratos con vistas nativas.

## Elige tu framework

La biblioteca tiene {% component-count platform="vue" /%} componentes. Vue los tiene todos y cada uno de los demás paquetes tiene una parte. Todos los paquetes siguen los mismos contratos y llevan el mismo número de versión:

| Framework | Componentes | Prioridad del proyecto |
| --- | --- | --- |
| [Vue](/getting-started/vue) | {% component-count platform="vue" /%}, todos | Primera |
| [Laravel Blade](/getting-started/blade) | {% component-count platform="blade" /%} | Primera |
| [React](/getting-started/react) | {% component-count platform="react" /%} | Segunda |
| [HTML](/getting-started/html) | {% component-count platform="html" /%} | Segunda |
| [Alpine.js](/getting-started/blade) | El comportamiento de los componentes Blade | Segunda |
| [Svelte](/getting-started/svelte) | {% component-count platform="svelte" /%} | Según lo necesiten los proyectos |
| [Astro](/getting-started/astro) | {% component-count platform="astro" /%} | Según lo necesiten los proyectos |
| [Shopify](/getting-started/shopify) | Bloques para el editor de temas | Según lo necesiten los proyectos |
| [React Native](/getting-started/react-native) | {% component-count platform="react-native" /%} | A su propio ritmo |
| [Flutter](/getting-started/flutter) | {% component-count platform="flutter" /%} | A su propio ritmo |

Para Mendix hay [widgets para Studio Pro](/getting-started/mendix). [Por dónde empezar](/getting-started/where-to-begin) ofrece un punto de partida para un proyecto Laravel existente, un proyecto nuevo de Vue, una aplicación React y una página sin framework.

## Prueba una aplicación completa

- [Gestión de biblioteca](/showcase/library), hecha con Vue: un mostrador de préstamos con préstamos, devoluciones, libros y lectores.
- [Proyectos y tareas](/showcase/projects), hecha con React: las tareas de un equipo pequeño, en lista y en tablero.
- [Inscripción a cursos](/showcase/courses), hecha con Laravel Blade: cursos, alumnos, un límite de plazas y una lista de espera. Necesita un servidor, así que la ejecutas en tu propio equipo.
- [Lista de administración](https://examples-element.ispa.tech/demo/admin-list/), hecha con Vue: una página con filtros, una tabla y un formulario de edición, en inglés y vietnamita.

Todos sus datos son inventados. Consulta [Aplicaciones de ejemplo](/showcase) para ver qué muestra cada una y su código fuente.

## Empieza con una página que funciona

Tres proyectos iniciales, para Vue, React y Laravel Blade, contienen una pequeña lista con búsqueda, páginas, edición en un diálogo y todos los estados de carga. Un comando copia uno:

```bash
npx degit iSPA-tech/element-starters/vue my-app
```

Un proyecto inicial no tiene inicio de sesión ni control de acceso. Consulta [Proyectos iniciales](/starters).

Para construir una página así desde una carpeta vacía, sigue un tutorial: [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react), [Laravel Blade](/guides/first-crud-blade) o [HTML puro](/guides/first-crud-html). Para añadir la biblioteca a un proyecto que ya tiene páginas, lee [Intégrala en un proyecto con su propio CSS](/guides/existing-project) o [Añádela a un proyecto Laravel](/guides/existing-laravel). Para una sola pantalla, copia un [patrón](/patterns).

## Qué incluye la biblioteca

La biblioteca se creó primero para pantallas de administración, así que las tablas, los formularios, los filtros, los diálogos y los mensajes recibieron la mayor parte del trabajo. Consulta [todos los componentes](/components).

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

## Formularios y datos que siguen siendo correctos

- **Respuestas que llegan tarde.** Un select que busca en un servidor no ofrece los resultados del texto anterior como respuesta al nuevo. Consulta [Búsqueda en el servidor](/guides/upgrading#busqueda-en-el-servidor).
- **Guardar dos veces.** Mientras el botón de envío está cargando, una segunda pulsación o Enter no envía nada. En un diálogo, OK sigue ocupado hasta que tu promesa se resuelva. Aun así, el servidor tiene que rechazar un duplicado que cause daño. Consulta [Formularios y diálogos que guardan](/getting-started/vue#formularios-y-dialogos-que-guardan).
- **Métodos de entrada.** El Enter que termina una palabra en vietnamita o en chino no elige además una opción, ni guarda, ni busca. Consulta [Métodos de entrada](/guides/upgrading#metodos-de-entrada).
- **Errores del servidor.** Vue coloca los errores de una respuesta 422 de Laravel en sus campos, Blade los lee de $errors, el error bag de Laravel, y React recibe el mensaje a través del elemento de formulario. Consulta [Muestra en un formulario los errores del servidor](/guides/server-errors).

## Teclado y accesibilidad

Los ejemplos de cada componente web se abren en Chromium y se comprueban solo con el teclado, con axe-core, en modo claro y oscuro, a 375px y con movimiento reducido. Un Safari instalado, iOS y lectores de pantalla como VoiceOver no forman parte de las comprobaciones. Consulta [Accesibilidad y movimiento](/guides/accessibility).

## Para agentes de programación

El paquete `@ispa-tech/element-contracts` tiene los nombres de todos los componentes para cada adaptador web. Una skill para Claude Code y Codex los consulta para la versión instalada. Este sitio también se sirve como Markdown y JSON, desde [llms.txt](https://element.ispa.tech/llms.txt). Consulta [Uso de iSPA Element con agentes de IA](/guides/ai-agents).

## Principios

- **El contrato primero.** Cada componente tiene un contrato que enumera sus props, slots, eventos, mapa de teclado, atributos ARIA y movimiento. Una prueba y un control en el navegador verifican el componente contra ese contrato, así que las tablas de la página de un componente reflejan lo que hace el código.
- **Tokens, no temas.** Los colores, las curvas y las duraciones son variables CSS en la web, y un objeto de tema en React Native y Flutter. Aplicas tu propia paleta asignando valores a unos pocos nombres semánticos. Consulta [Temas](/guides/theming).
- **Legible antes de JavaScript.** Cuando es un servidor el que escribe la página, como con Blade, Next.js, Astro y SvelteKit, el contenido está en el HTML antes de que se ejecute ningún script.
- **Sereno por defecto.** La capa expresiva, con más movimiento y profundidad, es opcional y hay que activarla. Consulta [Capa expresiva](/guides/expressive).
- **Accesible por defecto.** Los componentes web se comprueban en modo claro y oscuro, a 375px, solo con el teclado, con movimiento reducido y con axe. Los nativos tienen sus propias comprobaciones. Consulta [Accesibilidad y movimiento](/guides/accessibility).

## Antes de elegirla

- Todos los componentes están en fase beta. Están publicados y comprobados, pero sus nombres y su comportamiento todavía pueden cambiar de una versión a otra. Consulta [Estado y soporte](/support).
- Los paquetes son distintos. React, HTML, Svelte y Astro tienen los componentes que usa la mayoría de las páginas, pero no tienen, por ejemplo, menú, carga de archivos ni gráficos.
- Blade no tiene gráficos. React no tiene un componente de formulario que valide campos: muestra los errores que le entrega tu biblioteca de formularios.
- Una versión se compone del año, el mes y un contador; no es una versión semántica. Fija el número exacto y lee las [notas de actualización](/guides/upgrading) antes de cambiarlo.
- Las comprobaciones en el navegador se ejecutan en Chromium. Prueba en Safari y Firefox las páginas que te importen. Consulta [Compatibilidad con navegadores y límites conocidos](/guides/browser-support).
- Los componentes de Vue se pueden renderizar en un servidor desde la versión 2026.12.27, pero no se ha probado ninguna aplicación de Nuxt.

Todos los paquetes de una versión tienen el mismo número. Actualízalos juntos.

## Código abierto, licencia MIT

Puedes usarla en trabajos comerciales, modificarla y distribuirla. [Informa de un error](https://github.com/iSPA-tech/ispa-element/issues/new/choose) o lee [cómo contribuir](https://github.com/iSPA-tech/ispa-element/blob/main/CONTRIBUTING.md).
