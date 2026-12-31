---
title: De un proyecto inicial a tu propia aplicación
description: Qué cambiar en un proyecto inicial, y en qué orden, hasta que sea tu aplicación. Tus datos, un inicio de sesión, tu nombre y tus colores, la publicación y las versiones posteriores.
---

Un [proyecto inicial](/starters) es una pequeña aplicación que funciona, con datos inventados y sin inicio de sesión. Esta página lo convierte paso a paso en una aplicación tuya. Después de cada paso el proyecto sigue funcionando, así que haz un commit en cada uno.

Si prefieres entender cada línea, construye uno desde una carpeta vacía: [con Vue](/guides/first-crud-vue), [con React](/guides/first-crud-react) o [con Laravel Blade](/guides/first-crud-blade).

## 1. Cópialo y ponlo bajo git

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
git init
git add .
git commit -m "Start from the Vue starter"
```

Escribe `react` o `laravel-blade` en lugar de `vue`. Después arráncalo como indica el README de la carpeta. Ese archivo también enumera para qué sirve cada archivo, y `AGENTS.md` dice lo mismo a un agente de programación.

## 2. Ponle tu nombre

| Qué cambiar | Vue y React | Laravel Blade |
| --- | --- | --- |
| Nombre en la página | Busca `Riverside Cycling Club` en `index.html` y `src` | `APP_NAME` en `.env` y en `.env.example` |
| Nombre del proyecto | `name` en `package.json` | `name` en `composer.json` y `package.json` |
| Menú | `src/components/MainMenu.vue` o `MainMenu.tsx` | `resources/views/components/navigation.blade.php` |

Las pruebas en el navegador también buscan algunos de estos textos. Cámbialos a la vez, para que las pruebas sigan avisándote cuando algo se rompa.

## 3. Incorpora tus datos

**Vue y React.** Solo `src/api.ts` sabe de dónde vienen los datos. Por encima de la línea `Mock` están los tipos, y por debajo los registros inventados y las funciones que llaman las páginas.

1. Cambia los tipos por los de tus registros y deja que `npm run build` te muestre cada sitio que ya no encaja.
2. Cambia las columnas de la lista y los campos del diálogo. En un teléfono, la tabla muestra las mismas columnas como etiquetas y valores. Si las filas pasan a tener otra altura, cambia también en la página las dos alturas del marcador de posición gris, para que nada salte después de la primera carga.
3. Sustituye todo lo que hay por debajo de la línea `Mock` por peticiones a tu servidor. El README del proyecto inicial tiene este código e indica qué tiene que responder el servidor.

Para los dos primeros pasos no necesitas ningún servidor.

Una segunda lista es una copia de la primera: la página, el diálogo, las funciones, la consulta en la dirección, la ruta y la línea en el menú. El README del proyecto inicial explica los pasos en "Where things are".

**Laravel Blade.** Sigue un registro a través de la aplicación: la migración, el modelo, las reglas de `app/Http/Requests`, el controlador y las vistas. Cámbialos en este orden y ejecuta `composer test` después de cada uno. `composer reset-database` borra todos los datos y crea las tablas de nuevo.

**Comprueba en el servidor.** Las comprobaciones de la página ayudan a la persona que escribe. Cualquiera puede enviar una petición sin usar la página, así que el servidor tiene que comprobar cada valor otra vez.

## 4. Añade un inicio de sesión

Los proyectos iniciales no tienen ninguno, porque depende de tu servidor. Hacen falta tres cosas, y ocultar un botón no es ninguna de ellas:

1. La persona demuestra quién es.
2. El servidor rechaza toda petición sin sesión iniciada.
3. El servidor comprueba en cada acción si esta persona puede hacerla.

**Laravel Blade.** Los [starter kits de Laravel](https://laravel.com/docs/starter-kits) traen un inicio de sesión para un proyecto nuevo, y [Authentication](https://laravel.com/docs/authentication) explica cómo escribir uno pequeño. Protege las rutas de `routes/web.php` con el middleware `auth`. Después escribe quién puede hacer qué en `authorize()` de los form requests y en las [policies](https://laravel.com/docs/authorization). La eliminación no tiene form request, así que compruébala en el controlador.

**Vue y React.** El inicio de sesión pertenece a tu API:

- Si Laravel es la API, [Sanctum](https://laravel.com/docs/sanctum) mantiene la sesión en una cookie, así que no queda ningún token en el navegador. En otro caso, sigue la documentación de tu servidor.
- Añade lo que necesite tu inicio de sesión, como una cabecera, en la función `send` de `src/api.ts`. Allí también ves el estado 401: envía a la persona a la página de inicio de sesión.
- Cierra las páginas a los visitantes con una [guardia de navegación de Vue Router](https://router.vuejs.org/guide/advanced/navigation-guards.html), o con el [middleware de React Router](https://reactrouter.com/how-to/middleware) si usas uno de sus modos que lo tienen. Esto es por comodidad de la persona. La protección está en el servidor.

La propia página de inicio de sesión necesita dos campos y un botón de la biblioteca. Pon a los campos `autocomplete="username"` y `autocomplete="current-password"`, para que un gestor de contraseñas pueda rellenarlos.

## 5. Usa tus colores

Define los tokens al final del archivo CSS, `src/style.css` o `resources/css/app.css`. El README de tu proyecto inicial tiene un ejemplo que puedes copiar. Los componentes y las utilidades como `bg-surface` los leen, en modo claro y en oscuro. [Temas](/guides/theming) enumera todos los nombres.

Comprueba el contraste después de cada cambio: el texto necesita 4.5:1 sobre su fondo, en los dos temas.

## 6. Quita lo que no necesites

Borra la página que no uses junto con su línea en el router y en el menú. En los proyectos de Vue y React, los parámetros `?fail=1` y `?empty=1` desaparecen con los datos inventados.

Cambia las pruebas en el navegador a la vez que las páginas. Abren la aplicación, la usan con el teclado y la revisan con axe, también a 390 px. Pocas otras pruebas encuentran tanto con tan poco trabajo.

## 7. Publícalo

**Vue y React.** `npm run build` escribe los archivos finales en `dist/`. Cualquier servidor web puede servirlos; [la guía de Vite](https://vite.dev/guide/static-deploy.html) recoge los más comunes. Hay dos ajustes que es fácil olvidar:

- Una dirección como `/members` no es un archivo. El servidor tiene que responder a las direcciones desconocidas con `index.html`; de lo contrario, una recarga da un 404.
- El proxy de `vite.config.ts` solo funciona durante el desarrollo. En producción, el servidor web pasa `/api` a tu API.

**Laravel Blade.** Sigue [Deployment](https://laravel.com/docs/deployment) de Laravel. Define `APP_ENV=production` y `APP_DEBUG=false`, apunta el servidor web a `public/`, ejecuta `npm run build` y `php artisan migrate --force`, y no añadas los datos inventados.

Antes de que la use la primera persona real: el inicio de sesión funciona, una petición sin sesión se rechaza, la base de datos tiene una copia de seguridad que has restaurado una vez y has probado las páginas principales en los navegadores de tus usuarios. Los proyectos iniciales solo se probaron en [Chromium](/guides/browser-support).

## 8. Pasa a una versión posterior

Todas las versiones de un proyecto inicial son exactas, así que nada cambia por sí solo. Para actualizar iSPA Element:

1. Lee [Actualización](/guides/upgrading) para las versiones que hay entre la tuya y la nueva.
2. Haz commit de tu trabajo y cambia todos los paquetes de iSPA Element a un mismo número. `npx @ispa-tech/element-codemod check` muestra lo que tienes, y la misma página explica `upgrade`.
3. En un proyecto de Laravel, ejecuta además `composer require ispa-tech/element-blade:<version>` y `php artisan view:clear`.
4. Compila, ejecuta las pruebas y revisa tus páginas más importantes.

Un proyecto inicial copiado no tiene ningún vínculo con el original. Las versiones nuevas del proyecto inicial no llegan a tu aplicación, y no necesitas ninguna: desde el primer cambio, es tu código.
