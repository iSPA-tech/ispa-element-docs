---
summary: "Etiqueta pequeña con forma de píldora en un color de estado, con un punto inicial opcional y un botón de eliminar opcional."
keyboard:
  - "Pasa al botón de eliminar"
  - "Elimina"
---
# Badge

## Variantes

- `default`: superficie con borde.
- `secondary`: superficie hundida.
- `primary`: relleno suave del color de marca.
- `success`, `warning`, `danger`, `info`: relleno suave del color de estado con texto en el color de tinta.
- `none`: sin colores, para una clase de la página. Esa clase define el fondo y el texto, y también el borde cuando deba haberlo.

Sin `variant` (y sin su nombre antiguo, `type`), el badge es `default`. Una variante o un tamaño desconocidos se renderizan como
el predeterminado, y lo mismo ocurre con un nombre como `constructor`, que tiene cualquier objeto del lenguaje. Las páginas pasan valores que provienen
de datos, así que esto nunca debe fallar.

## Botón de eliminar

Con `dismissible`, el badge termina en un botón pequeño. Al activarlo, emite `dismiss` y también `click` con el
evento: 0.x emitía `click` desde este botón y hay páginas que lo escuchan. El badge no se elimina por sí mismo; lo hace la
página, en su manejador.

El nombre del botón es la cadena `ispa.badge.remove` ("Remove"). Cuando hay varios badges juntos, un lector
de pantalla dice, para cada uno, la etiqueta y después "Remove". Su área de pulsación es de 24px, más grande que el dibujo de 16px.

En los adaptadores de componentes (Vue, React), `click` es un evento exclusivo del botón de eliminar: un clic en la etiqueta no lo
emite, y un listener de `click` en un badge sin `dismissible` nunca se ejecuta, como en 0.x. Un badge es una etiqueta, no un botón. En
Blade no hay eventos de componente: el botón dispara un `dismiss` que se propaga (bubbling), y un listener de `click` en la etiqueta del componente es el
propio del navegador, así que recibe un clic en cualquier punto del badge. Usa `dismiss` para el botón en todos los adaptadores.

## Tamaños

| Tamaño | Relleno | Texto |
|---|---|---|
| `sm` | `px-2 py-0` | 14px |
| `md` | `px-3 py-0.5` | 14px |
| `lg` | `px-4 py-1` | 16px |

## Sustituir 0.x

| Prop de 0.x | 2.x |
|---|---|
| `type` | `variant` (`type` sigue funcionando) |
| `dismiss` | `dismissible` (`dismiss` sigue funcionando) |
| `dotClass` | eliminada; ninguna página la usaba. El punto toma el color del texto |

Cuando se indican tanto la prop nueva como su alias, gana la prop nueva, también cuando su valor es `default`. Los colores provienen ahora de los tokens de estado,
así que siguen el tema; 0.x usaba colores fijos de Tailwind 2.
