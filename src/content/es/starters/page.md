---
title: Proyectos iniciales
description: Tres pequeñas aplicaciones para copiar y modificar, para Vue, React y Laravel Blade, con una lista, formularios y todos los estados de carga.
---

Un proyecto inicial (starter) es una pequeña aplicación que funciona desde el primer minuto: una lista de los miembros de un club inventado. Los tres proyectos iniciales tienen la misma lista y el mismo diálogo. Están en un solo repositorio, [element-starters](https://github.com/iSPA-tech/element-starters), con licencia MIT.

{% callout title="Sin inicio de sesión ni control de acceso" type="warning" %}
Un proyecto inicial no tiene ninguno de los dos. Añade ambos antes de publicarlo.
{% /callout %}

{% screenshot name="starters" alt="La lista de miembros con un campo de búsqueda, una tabla, números de página y un menú lateral" caption="El proyecto inicial de Laravel Blade. Los de Vue y React tienen el mismo aspecto." /%}

Los comandos copian un proyecto inicial en la carpeta nueva `my-app`. Si npm pregunta si puede instalar `degit`, responde que sí. El último comando muestra una dirección: ábrela en un navegador y verás la lista de miembros.

## Vue

Vue 3 con TypeScript, Vite y Tailwind CSS. Necesitas Node.js 22.12 o posterior.

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
npm ci
npm run dev
```

## React

React 19 con TypeScript, Vite y Tailwind CSS para el diseño de la página. Necesitas Node.js 22.12 o posterior.

```bash
npx degit iSPA-tech/element-starters/react my-app
cd my-app
npm ci
npm run dev
```

## Laravel Blade

Laravel 13 con SQLite, Blade y Alpine.js, sin Livewire. Necesitas PHP 8.3 o posterior con las extensiones `intl` y `pdo_sqlite`, Composer y Node.js 22.12 o posterior.

```bash
npx degit iSPA-tech/element-starters/laravel-blade my-app
cd my-app
composer install
composer setup
php artisan serve
```

`composer setup` crea lo que falte: `.env`, la base de datos y sus tablas con miembros inventados, y los estilos compilados. Conserva los datos que ya existan. `composer reset-database` borra todo y vuelve a cargar los miembros inventados.

## Qué obtienes

- Un diseño con navegación, un tema claro y otro oscuro, a partir de 360 px de ancho.
- Una lista con búsqueda y páginas. En un teléfono, la tabla muestra cada registro como etiquetas y valores.
- Alta y edición en un diálogo, y borrado con confirmación previa.
- Validaciones en los campos, también cuando el rechazo viene del servidor.
- Los estados vacío y de error, con un botón para volver a intentarlo, y en Vue y React el estado de carga.
- Pruebas en el navegador que abren la aplicación y la usan.

## Conecta tus propios datos

En los proyectos iniciales de Vue y React, todo lo relativo a los datos está en `src/api.ts`: los tipos, los registros inventados y las funciones que llaman las páginas. Conserva las funciones y sustituye su contenido por tus propias peticiones. El proyecto inicial de Laravel lee su base de datos a través de un controlador y un form request.

[De un proyecto inicial a tu propia aplicación](/guides/from-starter) recorre todos los pasos: tus datos, un inicio de sesión, tu nombre y tus colores, la publicación y las versiones posteriores. Para escribir tú una aplicación así, línea por línea, sigue un tutorial: [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react) o [Laravel Blade](/guides/first-crud-blade).

Para ver primero pantallas más grandes, abre las [aplicaciones de ejemplo](/showcase).
