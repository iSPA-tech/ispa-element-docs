---
summary: "Caja con borde que agrupa contenido relacionado bajo una barra de título opcional."
reduced:
  - "No se muestra"
---
# Card

```vue
<i-card title="Delivery" size="small">
  <template #extra><a href="#">Edit</a></template>
  ...
</i-card>
```

## Barra de título

La barra se muestra cuando la card tiene un `title`, un `extra` o cualquiera de los dos slots. El título ocupa el espacio que queda y
se corta con puntos suspensivos; `extra` se sitúa al final, con grosor de letra normal. Sin ninguno de ellos, la card solo tiene cuerpo.
El título es texto sin formato y no un encabezado, porque solo la página conoce el nivel adecuado: pon un `h2` o un `h3` en el
slot `title` cuando la card sea una sección de la página.

## Tamaño

`default` y `small` son los dos tamaños. Determinan la altura de la barra, los rellenos y el tamaño del título indicados
en el campo footprint del contrato.

## Carga

Con `loading`, el cuerpo muestra cuatro líneas de skeleton y la card se marca con `aria-busy`. El contenido no se renderiza
hasta que termina la carga. `bodyStyle` no se admite: dale al contenido su propia clase.

## Spotlight

Con `spotlight`, una luz suave sigue al ratón sobre la card: un círculo difuminado del color de marca detrás del contenido
y un realce fino en el interior del borde, que alcanza su mayor brillo cerca del puntero. Aparece con un fundido mientras el puntero está sobre
la card. Una card con spotlight recorta lo que dibuja a su borde redondeado.

El spotlight solo se muestra bajo `data-motion="expressive"`, en un dispositivo con ratón o panel táctil (`hover: hover` y
`pointer: fine`), y nunca con movimiento reducido. En una pantalla táctil, y sin el atributo de movimiento, la card se ve
exactamente igual que sin la opción. La posición del puntero se guarda en `--x` y `--y` en la card.

## Flutter

`ICard` también recibe `onPressed`, que convierte toda la card en un solo botón (un botón que esté dentro conserva su propia pulsación),
`padding` en lugar del espacio alrededor del contenido y `color` en lugar de la superficie.

## Capa expresiva

Bajo `data-motion="expressive"`, la card se eleva 2px al pasar el puntero por encima (`translate`, 100ms). Bajo `data-look="expressive"` adopta una sombra suave y un radio de 12px (`--radius-card-x`). Ninguno de los dos efectos se aplica sin su atributo.
