---
title: Demostraciones
description: Aplicaciones creadas con iSPA Element que puedes abrir y usar, con su código fuente.
---

Estas aplicaciones se ejecutan en tu navegador. Usan los paquetes publicados, sus datos son inventados y no tienen servidor ni cuentas. Lo que cambies se queda en tu navegador.

## Library Management

Un mostrador de préstamos para una biblioteca pequeña, hecho con Vue. [Abre Library Management](https://element.ispa.tech/showcase/library/) o lee [su código fuente](https://github.com/iSPA-tech/ispa-element/tree/main/examples/library-management).

| Pantalla | Para qué sirve |
| --- | --- |
| Today | Préstamos vencidos o que vencen hoy, con Return y Renew |
| Lend a book | Elegir un lector y un libro, comprobar las fechas y dar de alta un lector en el momento |
| Loans and returns | Buscar por lector, carné, título o ISBN |
| Books | Buscar y filtrar, añadir, editar y eliminar |
| Readers | Cuentas, libros prestados, historial y bloqueo |

Algunas cosas que puedes probar:

- En **Demo tools**, haz que el servidor responda lento o que falle, y mira qué hace cada pantalla.
- Vacía la biblioteca para ver los estados vacíos. **Reset demo data** lo recupera todo.
- Añade un lector con una dirección de correo que ya tenga otro. El rechazo del servidor se muestra en su campo.
- Devuelve un libro con el teclado. El foco pasa al préstamo siguiente.

La aplicación está en inglés. Es una versión preliminar y solo se ha probado en Chromium.

## Admin list

Una lista con filtros, una tabla y un formulario de edición, hecha con Vue, en inglés y vietnamita. [Abre la lista de administración](https://examples-element.ispa.tech/demo/admin-list/) o lee [su código fuente](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list).

**Simulate**, arriba, hace que las peticiones sean lentas o que fallen. Los filtros, la página y el formulario conservan su estado.

## Aplicaciones más pequeñas

El repositorio también tiene pequeñas aplicaciones para [React](https://github.com/iSPA-tech/ispa-element/tree/main/examples/react-admin-list), [Next.js](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next), [Astro](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) y [SvelteKit](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit). No están publicadas en internet; ejecútalas en tu propio equipo.

Para empezar un proyecto propio, parte de un [proyecto inicial](/starters).
