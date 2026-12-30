---
title: Capa expresiva
description: Activa de forma opcional más movimiento y profundidad con data-motion y data-look en la web, y con una sola opción en React Native y Flutter.
---

De forma predeterminada, los componentes son serenos: transiciones cortas y superficies planas, adecuadas para un panel de administración con muchos datos. La capa expresiva añade encima movimiento y profundidad bien medidos. Es opcional, y el interruptor es el mismo en todos los paquetes web. [React Native y Flutter](#react-native-y-flutter) tienen la parte de movimiento. Con los interruptores desactivados, todos los componentes se renderizan exactamente como antes.

## Los dos interruptores

| Atributo | Valor | Qué activa |
| --- | --- | --- |
| `data-motion` | `expressive` | La parte de movimiento: duraciones más largas, una curva de rebote para la selección y animaciones cuando algo se pulsa o aparece. |
| `data-look` | `expressive` | La parte de profundidad: paneles de vidrio y sombras suaves. |

Ponlos en `<html>`, o en cualquier elemento antecesor para limitar la capa a una zona:

```html
<html data-motion="expressive" data-look="expressive">
```

En un elemento antecesor hay una limitación. Los paquetes de Vue y React dibujan los paneles que se abren sobre la página al final de `<body>`, fuera de ese elemento, así que esos paneles siguen siendo serenos.

Los dos son independientes. Puedes usar el movimiento y prescindir de la profundidad, o al revés. Sin los atributos, `:root` lleva los valores del ajuste predefinido sereno y no se aplica ninguna clase adicional.

## Qué cambia

| Componente | Movimiento | Profundidad |
| --- | --- | --- |
| button | Se hunde a `scale-[.97]` durante 120ms al pulsarlo y sube 1px al pasar el puntero por encima. | Sombra suave en las variantes con relleno, y una más intensa al pasar el puntero por encima. |
| card | Sube 2px al pasar el puntero por encima. | Sombra suave y un radio de 12px. |
| input, textarea | El contorno de foco aparece creciendo. | |
| select, dropdown, popover, popconfirm, date picker | El panel aparece con un fundido y crece desde su ancla. | Panel de vidrio, sombra más grande. |
| tooltip | Aparece con un fundido y crece desde su ancla. | |
| modal | Aparece con un fundido y crece con un efecto de rebote. | |
| confirm | Aparece con un fundido y crece con un efecto de rebote. | Panel de vidrio. |
| notification, toast | Entran deslizándose durante 280ms. | Tarjeta de vidrio. |
| tabs | Una sola línea se desliza bajo la pestaña elegida. | |
| segmented, switch, radio | La marca del valor elegido se mueve con un efecto de rebote. | |
| checkbox | La marca de verificación se dibuja. | |
| table | El tinte de una fila cambia con un fundido y el indicador de ordenación gira. En Vue y Blade, unas filas esqueleto sustituyen al indicador de carga. | |
| stat tile | El número aumenta de forma animada hasta su valor una sola vez, cuando entra en la zona visible, excepto en HTML y Astro. | |
| empty | Aparece con un fundido y crece. | |

Los paneles y los diálogos no tienen animación al cerrarse. Desaparecen de inmediato.

Estos son los más usados. Un componente que reacciona a la capa lo describe en la sección Capa expresiva de la guía que figura en su página de componente.

## React Native y Flutter

Una aplicación para teléfono tiene la parte de movimiento de la capa, sin el vidrio ni las sombras. Los movimientos duran más y las selecciones tienen efecto de rebote. Actívala en el tema:

```tsx
<IspaProvider theme={{ expressive: true }}>
```

```dart
IspaTheme(
  light: IspaThemeData.light(motion: IspaMotion.expressive),
  dark: IspaThemeData.dark(motion: IspaMotion.expressive),
  child: child,
)
```

El resto de esta página trata de los paquetes web.

## Reglas que la capa respeta

- **Nada lento en las acciones frecuentes.** Ninguna animación supera los 300ms en algo que una persona que opera el sistema activa muchas veces, como los menús, los select, las filas de una tabla y las pestañas.
- **Sin desplazamientos del diseño.** El movimiento usa `opacity`, `translate`, `scale` y `rotate`. Un campo, una fila o una tarjeta también pueden hacer una transición de su color o de su sombra. Nada en la capa anima `width`, `height`, `top` ni `left`.
- **El movimiento reducido tiene prioridad.** Con `prefers-reduced-motion: reduce`, la parte de movimiento no se aplica, y lo que aún se anima termina al instante. Consulta [Accesibilidad y movimiento](/guides/accessibility).
- **Desactivada significa sin cambios.** Cada clase añadida para la capa está detrás de una variante que solo se aplica con su interruptor. Una prueba de paridad del proyecto comprueba que nada se filtre.

## Pruébala

En las páginas de componentes, los ejemplos de los paquetes web tienen un interruptor Expressive encima de la vista previa. Vuelve a cargar el ejemplo con `motion=expressive&look=expressive`, para que puedas comparar los dos ajustes predefinidos sobre el mismo marcado.

## Tokens

| Token | Qué define |
| --- | --- |
| `--shadow-soft`, `--shadow-lift` | La sombra de un botón o una tarjeta, y la sombra más grande al pasar el puntero por encima y bajo un panel |
| `--color-glass`, `--color-glass-line` | La superficie y el borde de un panel de vidrio |
| `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow` | Las duraciones |
| `--ease-selection` | La curva de una selección. La capa le asigna una curva de rebote. |

Para ajustar la capa en un sitio, define los colores del vidrio en `:root`, con sus valores oscuros en `.dark`. Las duraciones y la curva tienen valores propios mientras la capa está activa, así que defínelas en el atributo, después de la importación:

```css
:root {
  --color-glass: rgb(255 255 255 / 0.8);
}

.dark,
[data-theme="dark"] {
  --color-glass: rgb(30 41 59 / 0.8);
}

[data-motion="expressive"] {
  --transition-duration-base: 200ms;
}
```

Las dos sombras solo se pueden cambiar en un proyecto con Tailwind CSS, en `@theme`. El CSS compilado contiene sus valores, no sus nombres.
