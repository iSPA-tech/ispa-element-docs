---
title: Gestión de biblioteca
description: Un mostrador de préstamos hecho con Vue e iSPA Element. Presta, devuelve y renueva libros en tu navegador, y después lee el código fuente.
---

Una bibliotecaria atiende a un lector en el mostrador y tiene al lado una pila de libros devueltos. Esta aplicación está pensada para ese momento: la primera pantalla muestra qué préstamos están vencidos o vencen hoy, y la mayoría de las tareas se hacen en uno o dos pasos.

{% application id="library" alt="La pantalla Today de la biblioteca, con cifras en la parte superior y los préstamos vencidos debajo" /%}

## Qué hace

| Pantalla | Para qué sirve |
| --- | --- |
| Today | Préstamos vencidos o que vencen hoy, con Return y Renew |
| Lend a book | Elegir un lector y un libro, comprobar las fechas y dar de alta a un lector en el momento |
| Loans and returns | Buscar por lector, carné, título o ISBN |
| Books | Buscar y filtrar, añadir, editar y eliminar |
| Readers | Cuentas, libros prestados, historial y bloqueo |

{% screenshot name="library-lend" alt="El formulario para prestar un libro, con la lista de lectores que coinciden con las letras escritas" caption="Préstamo de un libro. La lista muestra los lectores que coinciden con lo que se ha escrito." /%}

{% screenshot name="library-phone" alt="Tres pantallas de la biblioteca en un teléfono: Today, los préstamos y un lector" caption="En un teléfono, cada tabla pasa a tener una sola columna, con los datos y los botones de cada registro juntos." /%}

## Qué puedes probar

- Presta un libro a un lector que ya tenga cinco. El formulario indica por qué se rechaza.
- En **Demo tools**, haz que el servidor responda lento o que falle, y mira qué hace cada pantalla.
- Añade un lector con una dirección de correo que ya tenga otro. El rechazo del servidor se muestra en su campo.
- Escribe algo en un formulario y vuelve atrás en el navegador. La aplicación pregunta antes de descartar el texto.
- Devuelve un libro con el teclado. El foco pasa al préstamo siguiente.

**Reset demo data** devuelve todo a su estado inicial.

## Ejecútala en tu equipo

Necesitas Node.js 22.12 o posterior.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/library-management
npm ci
npm run dev
```

Las reglas, como el máximo de cinco libros por lector, son funciones sencillas en `src/domain/rules.ts`. Las pantallas las consultan y el servidor simulado las hace cumplir.

## Límites

- No tiene servidor ni inicio de sesión. Los datos están en el almacenamiento de tu navegador.
- Solo hay una persona que atiende la biblioteca. Una segunda pestaña no se actualiza sola cuando guardas en la primera.
- La aplicación está en inglés.
- Solo se ha probado en Chromium; no se ha probado en Safari, en Firefox ni con un lector de pantalla.
