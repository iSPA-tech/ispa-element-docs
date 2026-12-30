---
summary: "Botón redondo que aparece después de que el visitante se desplaza hacia abajo y lo devuelve al principio de la página, con un anillo opcional que muestra cuánto ha leído."
keyboard:
  - "Se desplaza al principio de la página y mueve el foco al contenido de la página"
reduced:
  - "Aparece al instante"
---
# Back to top

Una comodidad para las páginas largas (artículos, políticas, listas de productos). El botón está fijado en la esquina inferior, y la
página funciona igual sin él.

- `threshold`: cuántos píxeles se desplaza el visitante antes de que aparezca el botón (de forma predeterminada, 400).
- `position`: `end` (valor predeterminado) o `start`, el lado de la esquina en el sentido de lectura, de modo que se adapta a
  la escritura de derecha a izquierda.
- `progress`: dibuja alrededor del botón un anillo que se llena a medida que el visitante avanza en la lectura de la página.
  Sigue el desplazamiento directamente, sin suavizado (easing).
- `label`: el nombre accesible. Si falta, se usa el texto `ispa.back-to-top.label`.
- Mientras está oculto, el botón queda fuera del orden de tabulación y oculto para las tecnologías de asistencia
  (`tabindex="-1"`, `aria-hidden="true"`, `data-state="hidden"`); cuando se muestra es un botón normal
  (`data-state="shown"`).
- Una pulsación desplaza la página al principio (al instante con movimiento reducido, con suavidad en los demás casos) y
  mueve el foco del teclado a `main` (al body cuando la página no tiene `main`), de modo que el siguiente Tab llega al
  primer control de esa zona. El propio control no recibe el foco, porque un campo de búsqueda abriría el teclado de un
  teléfono.
- En una página que no se puede desplazar, el botón nunca aparece. Sin JavaScript tampoco aparece nunca.
- Junto a un `float-button` en el mismo lado, se coloca encima de esa pila: su distancia al borde inferior es de 16px más la
  variable `--ispa-float-offset-end` (o `-start`), que el float button define en el elemento raíz de la página. Sin un float
  button, la variable no está definida y no cambia nada.
