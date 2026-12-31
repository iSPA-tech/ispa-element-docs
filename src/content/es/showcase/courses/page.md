---
title: Inscripción a cursos
description: El mostrador de un pequeño centro de formación, hecho con Laravel, Blade e iSPA Element. Mira la tarea principal en un video corto y después ejecuta la aplicación con SQLite.
---

Una madre llama y pide una plaza en el curso de cerámica del martes. Quien atiende el mostrador tiene que encontrar el curso, ver si queda una plaza libre e inscribir al alumno en el curso o ponerlo en la lista de espera, todo mientras la madre espera al teléfono. Esta aplicación está pensada para esa llamada.

{% application id="courses" alt="La página de un curso, con una plaza libre, sus alumnos y su lista de espera" /%}

{% walkthrough name="courses" label="Video de 35 segundos sin sonido: un curso completo, una inscripción en la lista de espera, una plaza cancelada y la siguiente persona de la lista" caption="Lan entra en la lista de espera de un curso completo. Después se cancela una plaza, la aplicación indica quién es la siguiente persona y un botón le da la plaza. Sin sonido, 35 segundos." /%}

## Qué hace

| Pantalla | Para qué sirve |
| --- | --- |
| Today | Buscar un curso, ver las plazas libres que alguien está esperando y los cursos que empiezan en los próximos siete días |
| Courses | Buscar por título, día de la semana, docente o aula, filtrar por estado y periodo, 10 cursos por página |
| Un curso | Sus alumnos, la lista de espera en orden, notas sobre las llamadas y los últimos cambios |
| Enrol a student | Un diálogo que busca al alumno y ofrece una plaza o la lista de espera |
| Students | Los alumnos y sus cursos |
| List for the teacher | Una página para imprimir, con una casilla para cada fecha |

{% screenshot name="courses-list" alt="La lista de cursos con el campo de búsqueda, dos filtros, una barra de plazas en cada fila y los números de página" caption="Página 2 de la lista de cursos. Los números de página son enlaces que ha generado Laravel." /%}

{% screenshot name="courses-enrol" alt="El diálogo para inscribir a un alumno, con dos alumnos encontrados y la elección entre una plaza y la lista de espera" caption="Una inscripción. El select pide alumnos al servidor mientras se escribe un nombre." /%}

{% screenshot name="courses-phone" alt="Tres pantallas de la aplicación de cursos en un teléfono: Today, un curso y el diálogo para inscribir a un alumno" caption="En un teléfono, cada fila de una tabla se convierte en un bloque de etiquetas y valores." /%}

## Cómo se reparten el trabajo Laravel y los componentes

**El paginador se pasa a la tabla tal cual.** El controlador llama a `paginate(10)`, la tabla recibe el paginador en `data-source`, y un componente de paginación debajo de ella escribe enlaces normales con `?page=2`. Funcionan sin JavaScript.

**Los mensajes vienen del validador.** Un form request o una `ValidationException` devuelve a la persona al formulario, y `<x-ispa::form-item name="seats">` muestra el primer mensaje de `seats` debajo de su campo. El formulario también muestra la lista de todos los mensajes en la parte superior.

{% screenshot name="courses-error" alt="El formulario de un curso después de un guardado rechazado: un resumen en la parte superior y un mensaje debajo del campo Seats" caption="Trece personas tienen plaza, así que el curso no puede reducirse a diez. La regla está en el servidor." /%}

**El límite de plazas se controla en el servidor.** Cada cambio en una inscripción es una transacción de base de datos, y todas están en una sola clase. La primera instrucción escribe en la fila del curso, de modo que una segunda petición espera y después lee el número nuevo. Una prueba envía seis peticiones a la vez para la última plaza, y solo una la consigue. Se ejecutó solo con SQLite, no con MySQL ni con PostgreSQL.

El patrón [Tabla con páginas desde un servidor](/patterns#server-pagination) y el tutorial [Tu primer CRUD con Laravel Blade](/guides/first-crud-blade) muestran los mismos pasos en un ejemplo más pequeño.

## Ejecútala en tu equipo

Necesitas PHP 8.3 o posterior con las extensiones `intl` y `pdo_sqlite`, Composer y Node.js 22.12 o posterior. La base de datos es un único archivo SQLite, así que no hay que configurar ningún servidor de base de datos.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/course-registration
composer install
composer setup
php artisan serve
```

Después abre `http://127.0.0.1:8000`. `composer setup` crea `.env`, la base de datos, los datos de ejemplo y los archivos CSS y JavaScript compilados. `composer reset-database` borra todo lo que hayas introducido y restablece los datos de ejemplo.

## Límites

- No está publicada en internet y este sitio no ofrece una demostración en línea. Laravel genera cada página en un servidor.
- No tiene inicio de sesión ni permisos. La persona que atiende el mostrador se elige de una lista.
- No detecta que dos cursos coincidan en la misma aula a la misma hora, y no tiene en cuenta los días festivos.
- Una plaza libre no pasa sola a la siguiente persona. Antes, alguien la llama.
- Para inscribir hace falta JavaScript.
- Las pruebas en el navegador se ejecutaron solo en Chromium.
- La lista de cursos no muestra el año de la primera fecha, tampoco cuando el curso termina al año siguiente.
