---
title: Proyectos y tareas
description: Los proyectos y las tareas de un equipo pequeño, con React e iSPA Element. Usa la lista y el tablero en tu navegador, y después lee el código fuente.
---

Un equipo pequeño quiere saber tres cosas cada mañana: qué va con retraso, quién hace qué y qué viene después. Esta aplicación responde con una lista y un tablero que comparten los mismos filtros.

{% application id="projects" alt="El tablero de tareas, con columnas desde To do hasta Done" /%}

## Qué hace

| Pantalla | Para qué sirve |
| --- | --- |
| Overview | Cifras que llevan a su lista, tareas atrasadas, proyectos activos y tareas abiertas de cada persona |
| All tasks | Una lista o un tablero, con búsqueda, filtros por proyecto, persona, prioridad y fecha de entrega, orden y páginas |
| Una tarea | Estado, persona, fecha de entrega, prioridad, descripción e historial |
| Projects | Avance, estado y personas de cada proyecto |
| Un proyecto | Sus tareas, en lista o en tablero |

La búsqueda, los filtros, la vista y la página están en la dirección. Un enlace o una recarga muestran otra vez las mismas tareas.

{% screenshot name="projects-form" alt="El diálogo para añadir una tarea, con mensajes en los dos campos vacíos" caption="Alta de una tarea. Los mensajes aparecen en los campos que necesitan un valor." /%}

{% screenshot name="projects-phone" alt="Tres pantallas de la aplicación de proyectos en un teléfono: el resumen, la lista de tareas y el tablero" caption="En un teléfono, el tablero muestra una columna a la vez." /%}

## Qué puedes probar

- Mueve una tarjeta del tablero con su select, que también funciona con el teclado, o arrástrala con el ratón. El mensaje que aparece después permite deshacer el movimiento.
- Completa un proyecto que todavía tenga tareas abiertas. La aplicación indica qué falta.
- Pon una fecha de entrega posterior al final del proyecto. El formulario te avisa y la permite.
- En **Demo tools**, haz que el servidor falle mientras guardas. El diálogo conserva lo que escribiste.
- Elimina un proyecto. Antes tienes que escribir su clave.

**Reset demo data** devuelve todo a su estado inicial.

## Ejecútala en tu equipo

Necesitas Node.js 22.12 o posterior.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/project-tasks
npm ci
npm run dev
```

Los formularios usan el hook del paquete de React; consulta [Formularios en React](/guides/react-form). El README de esa carpeta señala lo que la aplicación hace por su cuenta, porque el paquete no tiene nada para ello.

## Límites

- No tiene servidor ni inicio de sesión, y la usa una única persona inventada. Los datos están en el almacenamiento de tu navegador, así que no escribas nada confidencial.
- Las tarjetas solo se pueden arrastrar con el ratón. En una pantalla táctil y con el teclado, usa el select.
- No hay comentarios, archivos ni notificaciones.
- La aplicación está en inglés.
- Solo se ha probado en Chromium; no se ha probado en Safari, en Firefox ni con un lector de pantalla.
