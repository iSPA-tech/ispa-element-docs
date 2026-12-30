---
summary: "Una línea de noticias breves que se desplaza lentamente y siempre tiene un botón de pausa, o una franja que se desplaza a mano cuando el visitante pide menos movimiento."
keyboard:
  - "En el botón de pausa: pausa o reproduce el bucle"
  - "Recorre los enlaces una vez cada uno; el foco en un enlace pausa el bucle"
reduced:
  - "Sin bucle; la línea se desplaza hacia los lados a mano"
---
# Ticker

La línea de noticias de una barra superior: uno o dos titulares fechados en una sola fila, que sustituye al elemento obsoleto `<marquee>`.

- `items`: `{ label, href?, meta? }`. `meta` es un prefijo breve y atenuado, como una fecha. Un elemento con `href` es un enlace. Blade también
  admite los elementos como el slot predeterminado: un elemento HTML por cada noticia, un enlace o un `<span>`.
- `title`: un chip al principio, por ejemplo "News". También da nombre a la región. Sin `title`, la región recibe su nombre de
  la cadena `ispa.ticker.label`.
- `autoplay` (activado de forma predeterminada) inicia el bucle. Los elementos se separan con un punto pequeño.
- `speed` es la cantidad de píxeles por segundo que avanza la línea (60 de forma predeterminada, más o menos el ritmo del antiguo `<marquee>`). El script mide
  una copia y hace que el bucle dure lo que tarda en pasar esa copia, y la vuelve a medir cuando cambia su ancho, de modo que una línea de
  veinte elementos no avanza más rápido que una de tres. `duration` (los segundos que dura un bucle) sustituye esa medida cuando
  es mayor que 0.
- La pista se escribe dos veces, como en `logo-marquee`. El script añade la segunda copia, que tiene `aria-hidden` y
  cuyos enlaces quedan fuera del orden de tabulación (una pulsación sobre ellos sigue funcionando), así que un lector de pantalla y la tecla Tab encuentran cada elemento una sola vez. El HTML del servidor contiene solo la primera copia, en una
  línea que se desplaza a mano y recibe el foco; cuando empieza el bucle, se recorta y sale del orden de tabulación.
- Los elementos pueden llegar después del montaje: el bucle empieza cuando llega el primero. Siempre que la línea no esté en bucle, se desplaza a
  mano.
- Un `href` de elemento con un esquema que ejecuta código (`javascript:`, `vbscript:`, `data:`) no se escribe como enlace.
- Mientras el bucle está en marcha se muestra un botón de pausa. El bucle también se detiene mientras el puntero está sobre la línea
  (`pauseOnHover`, activado de forma predeterminada), mientras el foco está en uno de sus enlaces y mientras el documento está oculto.
- Con movimiento reducido no hay bucle, ni segunda copia, ni botón de pausa: la línea es una franja de la misma altura
  que se desplaza hacia los lados a mano (recibe el foco con Tab para que se pueda desplazar con el teclado). Con `autoplay` desactivado también es
  esa franja.

## Capa expresiva

No cambia nada: el bucle es el movimiento, y lo controla `autoplay`, no el ajuste predefinido expresivo.
