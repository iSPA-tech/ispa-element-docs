---
summary: "Número con formato que se anima hasta un valor nuevo, contando de forma ascendente o haciendo rodar sus cifras como un odómetro."
reduced:
  - "Muestra el valor final al instante"
  - "Muestra las cifras finales al instante"
---
# Count

Muestra `value` con el formato de `Intl.NumberFormat`, usando la configuración regional del plugin (`locale()`) y las
opciones de `format`. Un valor que no es un número finito (`null`, `NaN`) muestra `placeholder`.

## Cuándo se anima

- Nunca en el primer renderizado. El primer valor aparece tal cual.
- Cuando `value` cambia de un número a otro. Un cambio que llega durante una animación redirige la animación desde el número
  que está en pantalla; no vuelve a empezar desde el valor antiguo y nunca sobrepasa el nuevo objetivo.
- Un cambio desde o hacia `null` es inmediato.

## Modos

- `countup`: el número recorre los valores intermedios. Los pasos conservan la cantidad de decimales que tienen los valores
  antiguo y nuevo, así que un entero nunca muestra decimales por el camino.
- `odometer`: cada cifra es una columna del 0 al 9 que se desliza hasta su cifra. Los separadores y los signos no se mueven.
  Las columnas se emparejan desde la derecha, así que la cifra de las unidades sigue siendo la de las unidades cuando el
  número crece.

## Duración

`duration` es el nombre de un token: `base` lee `--transition-duration-base`. El ajuste predefinido sereno del panel de
administración da 200ms; `[data-motion="expressive"]` da 320ms.

## Accesibilidad

Con `compact`, un número a partir de un millón se abrevia; el número completo se lee a las tecnologías de asistencia y se
muestra en `title` y al recibir el foco o al tocarlo.

Las tecnologías de asistencia reciben siempre el valor final con formato, nunca los números intermedios ni las columnas de
cifras. Mientras hay una animación count-up en curso, y siempre en el modo `odometer`, el texto visible tiene `aria-hidden` y
un elemento oculto visualmente contiene el valor final. Un count-up en reposo es texto sin formato y sin copia oculta, así
que el valor se lee y se copia una sola vez.

El componente no es una región dinámica (live region). Ponlo dentro de una cuando haya que anunciar un cambio.

## Movimiento reducido

El valor final se muestra al instante en ambos modos.

## En las páginas del sitio (Alpine y Blade)

El componente de Blade renderiza el número final en el servidor, y la directiva `x-ispa-count` lo mueve. Una regla difiere
del componente de Vue: un número que está por debajo de la parte visible cuando la página se inicia cuenta desde cero cuando
entra en la vista al desplazarse. Un número que ya está en pantalla al principio no se anima, porque eso reemplazaría por cero
un valor que el visitante está leyendo. Con movimiento reducido no se anima ningún número.

## Capa expresiva

Bajo `data-motion="expressive"`, el número espera en cero y cuenta una sola vez, durante 600ms, cuando entra por primera vez
en la vista al desplazarse (IntersectionObserver). No vuelve a contar en las apariciones posteriores, y nunca cuenta con
movimiento reducido ni sin ese atributo activado. Mientras cuenta, las cifras en pantalla están ocultas para las tecnologías
de asistencia y el valor final se lee desde una copia oculta visualmente.
