---
summary: "Mensaje integrado en la página con un color de estado, un icono, un título opcional y un botón opcional para descartarlo."
keyboard:
  - "Se desplaza al botón para descartar"
  - "Descarta la alerta"
---
# Alert

## Variantes

`default` es neutra (superficie hundida). `info`, `success`, `warning` y `danger` usan el relleno suave del estado con
texto en el tono ink de ese mismo estado. Una variante desconocida se renderiza como `default`. `accent` añade un borde izquierdo en el color de la variante.

`none` no tiene colores y está pensada para una clase de la página: esa clase define el fondo y el texto. El icono es el de `default`.

## Rol

`danger` y `warning` usan `role="alert"`, así que las tecnologías de asistencia las anuncian de inmediato. Las demás usan
`role="status"`. Usa `danger` y `warning` para cosas sobre las que la persona deba actuar, no como decoración.

## Visibilidad

`modelValue` muestra u oculta la alerta (`v-model`). El botón para descartarla la oculta (el foco vuelve al lugar del que venía) y después emite `update:modelValue`
con `false` y `close` con el evento del clic. La alerta también se oculta por sí sola cuando no hay ningún `v-model` enlazado.

## Contenido

- `title` (o el slot `title`) es un encabezado corto. Se renderiza como texto; la versión 0.x lo renderizaba como HTML.
- El título es un encabezado de nivel 3. `headingLevel` (de 1 a 6; cualquier otro valor es 3) lo sitúa en el esquema de la página: 2 para una alerta que está justo debajo
  del título de la página. El tamaño no cambia.
- El slot predeterminado es el mensaje.
- El icono depende de la variante y es decorativo. Si `showIcon` se establece en false, se omite.
- El slot `action` se sitúa al final de la alerta, antes del botón para descartarla: un enlace o un botón pequeño.

## Espaciado

La alerta conserva el margen inferior de la versión 0.x (`mb-2`), porque las páginas existentes dependen de él.

## Sustituir 0.x

| Prop de 0.x | 2.x |
|---|---|
| `type` | `variant` (`type` sigue funcionando) |
| `dismiss` | `dismissible` (`dismiss` sigue funcionando) |
| `dismissText` | eliminada; el nombre del botón es la cadena `ispa.alert.dismiss` |
| `autoDismiss`, `href`, `hrefText`, `hrefTarget`, `icon`, `noIcon` | eliminadas; ninguna página las usaba. Pon un enlace en el mensaje y usa un toast para los mensajes que desaparecen solos |

Cuando se indican tanto la prop nueva como su alias, prevalece la prop nueva.
