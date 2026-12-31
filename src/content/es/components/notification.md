---
summary: "Contenedor de notificaciones con un título, una descripción y una acción opcional, lanzadas desde el código y apiladas en una esquina de la pantalla."
keyboard:
  - "Mueve el foco a la acción y al botón de descartar de una notificación"
  - "Descarta la notificación que tiene el foco"
  - "Descarta la notificación con el botón de descartar que tiene el foco"
reduced:
  - "Aparece al instante"
---
# Notification

Una notificación es más larga que un toast: tiene un título, una descripción opcional y una acción opcional. Usa `message`
(el toast) para una respuesta de una sola línea.

## Configuración

Coloca un único `<i-notification />` cerca de la raíz de la aplicación, junto a `<i-toast />`.

## Lanza una notificación

```ts
import { notification } from '@ispa-tech/element-vue'

notification.success({ message: 'Backup finished', description: 'Saved 214 files.' })
notification.open({ message: 'New version', description: 'Reload to update.', key: 'update', duration: 0 })
notification.close('update')
notification.destroy()
```

`open`, `success`, `error`, `warning` e `info` reciben un objeto:

| Campo | Significado |
|---|---|
| `message` | El título: una cadena o un VNode |
| `description` | Texto bajo el título: una cadena o un VNode (opcional) |
| `duration` | Segundos en pantalla, 4.5 de forma predeterminada (un error permanece); `0` o `null` la mantienen hasta que se cierra |
| `key` | Una segunda llamada con la misma clave reemplaza la notificación en su sitio |
| `placement` | `topRight` (predeterminado), `topLeft`, `top`, `bottomRight`, `bottomLeft`, `bottom` |
| `btn` | Una acción bajo la descripción: un VNode, o una función que devuelve uno |
| `onClose` | Se llama cuando la notificación desaparece |
| `merge` | `false` mantiene una notificación repetida como independiente |

`close(key)` cierra una; `destroy()` las cierra todas. Las notificaciones lanzadas antes de que se monte el contenedor esperan a que esté listo.

## Comportamiento

- Se muestran como máximo cinco, tres por debajo de 640px; el límite sigue a la ventana cuando cruza ese ancho. Las demás no se
  pierden: esperan y se muestran, las más antiguas primero, a medida que quedan huecos libres, y el temporizador de una notificación empieza cuando se muestra. Un
  error que permanece cuenta como cualquier otra notificación. Cuando la ventana se estrecha, las más recientes vuelven a la espera con el tiempo que
  les quedaba (una que esté bajo el puntero o tenga el foco se queda).
- `close(key)` y el reemplazo por clave funcionan también con una notificación en espera. Al cerrarla se llama a su `onClose` aunque
  nunca se haya mostrado.
- Una notificación con el mismo tipo, título y descripción que otra mostrada o en espera no se añade de nuevo: la primera
  muestra `×2` (se lee como "2 times"), conserva su sitio y su ubicación, y su temporizador vuelve a empezar; todos los `onClose` se
  llaman cuando desaparece. Una con `key`, con `btn`, con un VNode como título o descripción, o con `merge: false` nunca se
  acumula sobre otra.
- En una pantalla táctil, deslizar hacia la derecha la descarta.
- El temporizador de una notificación se detiene mientras un ratón o un lápiz está sobre ella o el foco está dentro; el puntero y el foco la retienen de forma independiente. Un toque en la pantalla no lo detiene.
- Mientras hay un diálogo modal abierto, el contenedor vive dentro del diálogo que está encima (como un popover manual, de modo que la caja del diálogo no lo mueve
  ni lo recorta) y vuelve a su sitio cuando el diálogo se cierra. Todo lo que queda fuera de un diálogo modal abierto está tapado e inerte, así que esto es lo que
  permite que un mensaje lanzado por un guardado fallido se pueda leer y sus botones se puedan usar. Pulsar Escape en un mensaje no cierra el diálogo.
- Escape descarta la notificación que tiene el foco, y el foco pasa a la siguiente, o vuelve al lugar donde
  estaba antes.
- En un teléfono, todas las ubicaciones ocupan el ancho completo, arriba o abajo.

## Accesibilidad

Dos regiones dinámicas (live regions) ocultas anuncian cada notificación una vez: `error` de forma assertive, las demás de forma polite. El
anuncio es el título seguido de la descripción. Cuando se lanzan varias a la vez, se anuncian una detrás de otra.

## Capa expresiva

Bajo `data-motion="expressive"`, una notificación entra deslizándose durante 280ms. Bajo `data-look="expressive"`, su tarjeta es una superficie esmerilada.
