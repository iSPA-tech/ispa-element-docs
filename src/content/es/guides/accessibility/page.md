---
title: Accesibilidad y movimiento
description: Cómo se comprueba iSPA Element en cuanto a uso con teclado, ARIA, contraste y movimiento reducido, en la web y en aplicaciones móviles.
---

La accesibilidad forma parte del contrato de cada componente, no es un añadido de última hora. Un contrato enumera el mapa de teclado, el rol y los atributos ARIA, y el movimiento con su comportamiento cuando se pide movimiento reducido. Las páginas de componentes los muestran como tablas, y el control de calidad verifica el componente real contra ellas.

La mayor parte de esta página trata de los paquetes web. [React Native y Flutter](#react-native-y-flutter) tienen su propia sección.

## Qué comprueba el control de calidad

Los ejemplos de los paquetes de Vue, Blade, React, HTML y Svelte se abren en Chromium y se someten a estas comprobaciones:

| Comprobación | Qué significa |
| --- | --- |
| `light` y `dark` | El componente se renderiza correctamente en ambos temas. |
| `375px` | No hay desplazamiento horizontal en el ancho de un teléfono. |
| `keyboard` | El componente se puede manejar solo con el teclado, y el contorno de foco es visible. |
| `reduced-motion` | Al emular el movimiento reducido, el componente termina en su estado final. |
| `axe` | axe-core no encuentra infracciones graves. |
| `no-console-errors` | El ejemplo no registra errores. |

La lista de la sección Referencia de cada página de componente muestra qué comprobaciones se le aplican.

En Vue, Blade, React, HTML y Svelte, las comprobaciones se ejecutan con cada cambio en el código. En los bloques de Shopify se inician manualmente antes de publicar una versión. Los componentes de Astro no tienen una ejecución propia: una prueba compara lo que generan con los ejemplos de HTML.

## Teclado

La tabla de teclado de cada página de componente enumera las teclas y lo que hacen; por ejemplo, `Enter` y `Space` activan un botón, y `ArrowLeft` y `ArrowRight` mueven la selección en un control segmentado. Una prueba unitaria lee el contrato, así que un cambio en la tabla sin el cambio correspondiente en el código hace fallar la compilación.

## Foco

Hay una sola regla de foco, definida en los tokens: `:focus-visible` recibe un contorno de 2px en `--color-focus`. Los componentes no añaden clases de foco propias y nunca deben quitar el contorno. El color del foco tiene contraste suficiente sobre superficies claras y oscuras.

## ARIA

La sección Accesibilidad de la página de un componente indica el rol y los atributos que define el componente, como `aria-disabled`, `aria-busy` y `aria-label`. Cuando un componente puede mostrar solo un icono, la página indica que necesita una etiqueta; por ejemplo, un botón que solo tiene un icono necesita `ariaLabel`.

## Contraste

Cada par de tokens de texto y superficie se valida en ambos temas: 4.5:1 para el texto, 3:1 para el texto grande y los elementos que no son texto. Si aplicas tu propia paleta, vuelve a comprobar tus pares. Consulta [Temas](/guides/theming).

## Movimiento reducido

Los tokens incluyen una regla base: con `prefers-reduced-motion: reduce`, todas las animaciones y transiciones duran 0.01ms, de modo que cada estado termina en su posición final sin movimiento. La tabla de la sección Movimiento de la página de cada componente indica el comportamiento propio del componente con movimiento reducido, por ejemplo "cambia de estado al instante".

Con la [capa expresiva](/guides/expressive) se aplica la misma regla. La capa nunca añade movimiento que esa limitación no cubra.

## Navegadores y lectores de pantalla

Las comprobaciones anteriores se ejecutan solo en Chromium. No sustituyen una prueba con un lector de pantalla, ni una prueba en Safari y Firefox. Prueba allí también las páginas que te importen.

Algunos conjuntos de pruebas también se ejecutan en Firefox y en WebKit, el motor de Safari, antes de publicar una versión. [Compatibilidad con navegadores y límites conocidos](/guides/browser-support) tiene la tabla.

## React Native y Flutter

Las pruebas dibujan cada componente nativo y lo comprueban, sin navegador y sin axe:

| Comprobación | React Native | Flutter |
| --- | --- | --- |
| Contraste de los textos, en modo claro y oscuro | Sí | Sí |
| Un nombre para cada control | Sí | Sí |
| Un área de 48 por 48 para el dedo | | Sí |
| Texto al doble de tamaño en una pantalla de 320 de ancho | | Sí |

Las pruebas de React Native se ejecutan con cada cambio en el código. Las de Flutter se inician manualmente antes de publicar una versión.

Un componente comunica a VoiceOver y TalkBack su rol, su estado y su nombre. Cuando una persona tiene activado el movimiento reducido en el teléfono, los paneles inferiores y los diálogos se abren al instante.

Todavía nadie ha revisado todos los componentes con VoiceOver y TalkBack. Escucha las pantallas que te importen antes de publicar tu aplicación.

## Páginas sin JavaScript

Cuando un servidor genera la página, los componentes están en el HTML en su estado final, y la página se puede leer antes de que se ejecute ningún script. Lo que funciona además de eso varía:

| Paquete | Antes de que se ejecute el script, o sin él |
| --- | --- |
| Blade | La página se puede leer y sus formularios envían sus valores. La directiva reveal nunca oculta un elemento que ya está en pantalla. |
| HTML, Astro, Svelte | Los campos, los select y los campos de fecha son los del navegador, y envían su valor. La [página de HTML](/getting-started/html) enumera lo que falta en cada tipo de componente. |
| React en Next.js | La página se puede leer. Los campos responden cuando React se ha iniciado. Los modales y los drawers no están en el HTML. |
| Vue | La aplicación genera la página en el navegador, así que no hay nada antes de que se ejecute el script. Un servidor puede generarla antes, como hace Nuxt; un panel abierto y un diálogo siguen necesitando el script. |
