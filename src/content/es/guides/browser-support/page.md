---
title: Compatibilidad con navegadores y límites conocidos
description: Los navegadores que necesitan los paquetes web, qué se prueba en cada navegador, qué no ha probado nadie y qué no hace la biblioteca.
---

Esta página trata sobre la versión 2026.12.28. Mantiene separadas tres cosas: lo que necesita un paquete, lo que se probó y lo que no.

## Lo que necesitan los paquetes

| Paquete | Navegadores |
| --- | --- |
| React, HTML puro, Astro, Svelte y el CSS compilado | Chrome 114, Firefox 128, Safari 17 o posteriores |
| Vue y Blade | Como mínimo, los [navegadores de Tailwind CSS 4](https://tailwindcss.com/docs/compatibility) |

Estas son las versiones más antiguas para las que está escrito el código. No son una lista de navegadores en los que se hayan probado todos los componentes.

En un collapse de HTML puro cuyos paneles comparten un `name`, solo queda abierto un panel a la vez a partir de Chrome 120, Firefox 130 y Safari 17.2. En versiones anteriores, pueden quedar abiertos varios.

## Qué se prueba

Las pruebas son automáticas. Firefox y WebKit son las compilaciones de la herramienta de pruebas Playwright. WebKit es el motor de Safari, no Safari en sí.

| Comprobaciones | Chromium | Firefox | WebKit |
| --- | --- | --- | --- |
| Todos los ejemplos de Vue, React, Blade, HTML y Svelte: claro y oscuro, 375 px, teclado, movimiento reducido, axe | En cada cambio | No | No |
| Lo que envían los campos y los formularios, como fechas escritas, respuestas tardías y envíos dobles | En cada cambio | Antes de publicar la versión | Antes de publicar la versión |
| Diálogos superpuestos: foco, Tab, Escape | En cada cambio | Antes de publicar la versión | Antes de publicar la versión |
| Una tabla en un cuadro estrecho y el hook de formulario de React | En cada cambio | Antes de publicar la versión | Antes de publicar la versión |

Las ejecuciones en Firefox y WebKit encontraron una sola diferencia: el paso con Shift+Tab en Firefox, descrito más abajo. Seis casos de la segunda fila, como los de la caché de páginas, se ejecutaron solo en Chromium.

Los [proyectos iniciales](/starters), las [aplicaciones de ejemplo](/showcase) y los tutoriales de este sitio solo se probaron en Chromium. La excepción es el tutorial de [HTML puro](/guides/first-crud-html), cuya página terminada también se probó en Firefox y WebKit.

## Lo que no se probó

- Un Safari instalado y cualquier navegador en un iPhone o un iPad.
- Lectores de pantalla, como VoiceOver y NVDA.
- Los teclados y métodos de entrada de un sistema operativo, como Telex, UniKey y Gboard. Sus eventos se imitaron en las pruebas.
- Los gestores de contraseñas y el autocompletado de un navegador. También se imitaron.
- Los paquetes de React Native y Flutter en un teléfono real. Se probaron en simuladores.
- Una aplicación Nuxt. Los componentes solo se renderizaron con el renderizador de servidor de Vue.

"No probado" no significa "roto". Prueba las páginas que te importan con los navegadores y dispositivos de tus usuarios, y [informa de lo que encuentres](https://github.com/iSPA-tech/ispa-element/issues/new/choose).

## Límites conocidos

**Navegadores**

- En Firefox, Shift+Tab desde el primer control del diálogo superior sale del diálogo durante un paso y va a la barra de herramientas del navegador. Un `<dialog>` nativo hace lo mismo. No se llega a la página de detrás.

**Componentes**

- Solo Vue tiene todos los componentes. React, HTML puro, Astro y Svelte no tienen menu, dropdown, upload ni chart. Blade no tiene chart. Cada [página de componente](/components) indica sus plataformas.
- React tiene un hook para formularios, `useIspaForm`, y ningún componente de formulario; consulta [Formularios en React](/guides/react-form). HTML, Svelte y Astro comprueban los campos con lo que tiene el navegador.
- Un select puede obtener sus opciones de un servidor mientras una persona escribe en Vue, React y Blade, no en HTML, Svelte ni Astro.
- Un selector de fecha lee solo el formato que muestra, a menos que indiques otros, algo que pueden hacer Vue, React y Blade; consulta [Fechas y horas](/guides/dates#otros-formatos-para-escribir).
- El ancho de una columna de tabla es un único número para todos los anchos de pantalla. En Vue, React y Blade, una tabla estrecha puede [apilarse o plegar columnas](/guides/responsive-table); en los demás paquetes se desplaza.
- Livewire no tiene soporte oficial. Dentro de un componente de Livewire, un select o un switch necesita `wire:ignore`; consulta [los límites de la guía de Laravel](/guides/existing-laravel#limites-conocidos).

**Formularios**

- Un botón ocupado y `send-once` detienen la mayoría de los envíos dobles. `form.submit()` en un script los esquiva. Donde un duplicado cause daño, el servidor tiene que rechazarlo.
- En Vue, un envío desde un script mientras todavía se está componiendo una palabra envía el texto anterior a esa palabra.

**Proyectos**

- Los paquetes de Vue y Blade necesitan Tailwind CSS 4.2. El CSS compilado también funciona junto a Tailwind CSS 3; consulta [Versiones de Tailwind](/guides/existing-project#versiones-de-tailwind).
- En Vue, los estilos de un componente vienen de tu compilación de Tailwind, para todo el paquete. No hay una entrada con los estilos de componentes sueltos, como sí lo es `/styled` para [React](/getting-started/react#solo-los-estilos-que-usas).
- Una versión es el año, el mes y un contador, no una versión semántica. [Actualización](/guides/upgrading) enumera lo que cambia.
