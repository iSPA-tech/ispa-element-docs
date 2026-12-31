---
title: Por dónde empezar
description: Cuatro formas de empezar con iSPA Element, para un proyecto Laravel, una aplicación nueva de Vue, una pantalla CRUD en React y una página solo con HTML y JavaScript.
---

Busca la sección que describe tu caso y sigue sus pasos de principio a fin. Si no encaja ninguna, [Elige un paquete](/getting-started/packages) enumera todas las plataformas.

## Tengo un proyecto Laravel

Necesitas PHP 8.3 con `ext-intl`, Laravel 12 o 13, Tailwind CSS 4.2 y Alpine.js 3.13.

1. En tu proyecto, ejecuta `composer require ispa-tech/element-blade:2026.12.27`.
2. Sigue [Añádela a un proyecto Laravel existente](/guides/existing-laravel) hasta que funcione una página.
3. Haz una vez [Tu primer CRUD con Laravel Blade](/guides/first-crud-blade) en una carpeta vacía y copia de ahí. Algunos de sus pasos sustituyen archivos completos, así que no los sigas en tu proyecto.
4. Consulta lo que necesites después: [estilos](/getting-started/blade#configura-tailwind), [tabla y páginas](/getting-started/blade#una-pagina-de-registros-de-eloquent), [formulario y diálogo](/getting-started/blade#formularios-y-dialogos-que-guardan), [mensajes](/getting-started/blade#configura-el-layout), [validación](/guides/server-errors#blade).
5. Después define [tus colores](/guides/theming) y cambia las páginas de una en una.

**Límites.** Blade no tiene gráficos, y su select no puede cargar opciones de un servidor mientras la persona escribe. Si Laravel solo envía JSON o usa Inertia, elige el paquete de Vue o el de React.

## Empiezo una aplicación de administración nueva con Vue

Necesitas Node.js 22.12 o posterior.

1. Ejecuta `npm create vite@latest my-products -- --template vue-ts --no-interactive`.
2. Sigue [Tu primer CRUD con Vue](/guides/first-crud-vue). Empieza con este mismo comando.
3. Consulta lo que necesites después: [estilos](/getting-started/vue#configura-tailwind), [tabla](/components/table), [formulario y diálogo](/getting-started/vue#formularios-y-dialogos-que-guardan), [mensajes](/getting-started/vue#mensajes-preguntas-y-tema), [validación](/guides/server-errors).
4. Para la aplicación real, copia el [proyecto inicial de Vue](/starters#vue). Añade un layout, un menú y pruebas en el navegador.
5. Después, [De un proyecto inicial a tu propia aplicación](/guides/from-starter) añade tus datos, un inicio de sesión y tus colores.

**Límites.** Ni el tutorial ni el proyecto inicial tienen inicio de sesión. No se ha probado ninguna aplicación de Nuxt.

## Necesito una pantalla CRUD en React

Necesitas Node.js 22.12 o posterior para un proyecto nuevo, y React 18 o posterior en uno existente.

1. Para un proyecto nuevo, ejecuta `npm create vite@latest my-products -- --template react-ts --no-interactive` y sigue [Tu primer CRUD con React](/guides/first-crud-react). Empieza con este mismo comando.
2. En un proyecto existente, sigue [Primeros pasos con React](/getting-started/react) hasta que un botón tenga sus colores. Haz una vez el tutorial en una carpeta vacía y copia `src/api.ts`, `src/ProductDialog.tsx` y lo que necesites de `src/App.tsx`. Sus clases de diseño de página necesitan Tailwind CSS 4.
3. Consulta lo que necesites después: [estilos](/getting-started/react#carga-los-estilos), [tabla](/components/table), [formulario y diálogo](/getting-started/react#formularios-y-dialogos-que-guardan), [mensajes](/getting-started/react#mensajes-preguntas-y-tema), [validación](/guides/server-errors#react).
4. Después conecta tu API o continúa a partir del [proyecto inicial de React](/starters#react).

**Límites.** Ningún componente valida los campos de un formulario: lo haces tú o una biblioteca de formularios. No hay menú, dropdown, carga de archivos ni gráficos.

## Solo tengo HTML y JavaScript

Necesitas un editor de texto. Para el tutorial también necesitas Node.js 22.12 o posterior, porque incluye un pequeño servidor.

1. Guarda el [primer ejemplo](/getting-started/html#pruebalo) en un archivo y ábrelo en un navegador. Para esto no hace falta ningún comando.
2. Sigue [Tu primer CRUD con HTML puro](/guides/first-crud-html). Su primer comando es `mkdir my-products`.
3. Consulta lo que necesites después: [estilos](/guides/theming#asigna-la-paleta-de-un-sitio-sin-tailwind-css), [tabla](/components/table), [formulario y validación](/getting-started/html#formularios), [diálogo](/getting-started/html#dialogos), [mensajes](/guides/first-crud-html#5-escribe-el-script).
4. Después conecta tu API y copia más HTML de las [páginas de los componentes](/components).

**Límites.** El paquete no tiene ningún script para las páginas ni para los mensajes; el tutorial escribe ambos. No hay menú, dropdown, carga de archivos ni gráficos.

## Para los cuatro casos

- Tu proyecto tiene su propio CSS: lee [Intégrala en un proyecto con su propio CSS](/guides/existing-project) antes de cargar los estilos.
- Algo no se ve bien: [Solución de problemas](/guides/troubleshooting).
- Antes de publicar: [Compatibilidad con navegadores y límites conocidos](/guides/browser-support). La mayoría de las comprobaciones se ejecutan solo en Chromium.
