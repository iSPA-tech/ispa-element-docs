---
summary: "Una tira horizontal de diapositivas que encajan en su sitio, con flechas, puntos y una reproducción automática opcional que siempre se puede pausar."
keyboard:
  - "Diapositiva anterior o siguiente"
  - "Primera o última diapositiva"
  - "Pulsa la flecha, el punto o el botón de pausa que tiene el foco"
reduced:
  - "Salto instantáneo"
  - "Cambia al instante"
---
# Carousel

Una tira de diapositivas construida sobre el scroll-snap nativo, de modo que funcionan el gesto de deslizar, el trackpad y el teclado, y las diapositivas permanecen en
la página para los motores de búsqueda. Envuelve cada diapositiva en un `carousel-item`.

- `perView`: diapositivas a la vista. `1` ocupa todo el ancho; `2` es la mitad del ancho a partir del punto de ruptura pequeño; `3` es un tercio
  a partir del grande (la mitad entre ambos). Por debajo del punto de ruptura pequeño se muestra una diapositiva.
- `modelValue` (la diapositiva activa, contando desde 0) funciona con `v-model`; `change` se emite con el índice nuevo.
- Con `loop`, las flechas y Home/End dan la vuelta al llegar a los extremos. `arrows` y `dots` ocultan esos controles.
- Las flechas se superponen a las diapositivas solo cuando cada diapositiva es una imagen sin texto; en los demás casos se sitúan junto a los puntos, debajo de
  la tira. El punto actual es más ancho, además de tener color.
- `autoplay` está desactivado de forma predeterminada. Cuando está activado, siempre se muestra un botón de pausa. El carrusel se detiene mientras el puntero o
  el foco está dentro de él (no sobre el botón de pausa) y mientras la pestaña está oculta. Nunca se inicia con movimiento reducido, y cuando el movimiento reducido se
  activa después del inicio, mantiene quieta la diapositiva hasta que se desactiva el ajuste. `interval` se expresa en
  milisegundos, con un mínimo de 500. La pausa de un visitante se mantiene cuando cambian las diapositivas o estas props.
- Un cambio de diapositiva se anuncia como "Slide n of N" mediante una línea de tipo polite oculta visualmente, y no mientras la reproducción automática está en marcha. El botón
  de pausa alterna su nombre entre "Pause autoplay" y "Start autoplay"; no tiene `aria-pressed`.
- La tira solo se mueve a una posición que pueda encabezar la vista (hay `slides - perView + 1` de ellas): hay un punto para cada una,
  Next, End y `loop` dan la vuelta en la última, y un `modelValue` mayor se ajusta a esa última posición. Durante un desplazamiento no se notifican las diapositivas
  que se pasan por el camino; un gesto de deslizar, la rueda o una pulsación sobre la tira toman el control de inmediato.
- La diapositiva indicada por `modelValue` en el primer pintado se muestra al instante, sin ningún evento.
- `aspect` (por ejemplo, `16/9`) da esa proporción a todas las diapositivas, de modo que el carrusel no salta mientras se cargan las imágenes.
- Sin ninguna diapositiva, o con una sola, no se dibujan flechas, puntos ni botón de pausa.
- La propia tira recibe el foco (Tab), y Left, Right, Home y End cambian de diapositiva mientras tiene el foco; esas mismas
  teclas dentro de una diapositiva se quedan en el control que las usa. Cada diapositiva es un grupo llamado
  "Slide n of N". Los puntos son botones, y el actual tiene `aria-current="true"`.

## Capa expresiva

Con `data-motion="expressive"`, el punto actual crece con un pequeño efecto de rebote (150ms).
