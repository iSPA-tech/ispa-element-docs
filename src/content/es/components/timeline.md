---
summary: "Lista vertical de eventos en orden, cada uno con un punto de color sobre una línea."
reduced:
  - "Todos los elementos aparecen iluminados y la línea, llena"
  - "Cambia al instante"
---
# Timeline

Con el punto y la línea a la izquierda (`mode="left"`, el único diseño que usa el panel de administración).
Coloca dentro elementos `i-timeline-item`. Los diseños `alternate` y `right`, así como `pending`, `reverse` e `items`, no se
admiten. La lista lleva `role="list"` en el marcado, porque Safari elimina el rol de lista de una lista sin marcadores.

Un timeline puede estar dentro de un elemento de otro; cada uno conserva sus propias líneas, colores y estados. En Blade, el ajuste
`progress` llega a todos los elementos que tiene debajo, así que un timeline sin progreso dentro de un timeline con `progress` indica `:progress="false"`.

## Progreso

Con `progress`, la línea se llena a medida que se lee la página. Un relleno con el color de marca crece hacia abajo en cada línea (`scale`, fijado
directamente a partir de la posición de desplazamiento, sin transición), y un elemento está en `lit` una vez que su punto ha pasado la mitad del
viewport y en `idle` antes de eso (en la última media pantalla de la página, la línea de referencia baja hasta el borde inferior del viewport, de modo que el último elemento siempre se ilumina). Dentro de un panel con desplazamiento (el área principal de una página del panel de administración), la parte visible de ese
panel ocupa el lugar del viewport, y su final, el lugar del final de la página. Un punto iluminado toma el color de marca y uno inactivo es gris. Cada `i-timeline-item`
lleva su estado en `data-state`. Con `progress`, los colores de los puntos siguen este progreso, así que no se usa el `color` de los elementos.

El relleno y los estados solo se rigen por el desplazamiento con `data-motion="expressive"` y sin movimiento reducido.
Ambas condiciones se vigilan mientras la página está abierta: cuando cualquiera de ellas desactiva el movimiento, todos los elementos vuelven a `lit` y las líneas, a estar llenas. Los
estados también se vuelven a calcular cuando se añaden elementos y cuando cambia el diseño situado encima de la lista, no solo al desplazarse.
Sin el interruptor de movimiento, con movimiento reducido y sin JavaScript, todos los elementos están en `lit` y todas las líneas están llenas, así que
no se oculta nada. Sin `progress`, el timeline se renderiza exactamente como antes.

## Capa expresiva

Con `progress`, el relleno y los estados iluminados siguen el desplazamiento, como se ha descrito arriba. Sin `progress` no tiene ningún efecto expresivo propio.
