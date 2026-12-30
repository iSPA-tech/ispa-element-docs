---
summary: "Botones redondos fijados a una esquina de la pantalla para acciones de contacto, como una llamada, un chat o un correo electrónico, sueltos o detrás de un botón que los abre."
keyboard:
  - "Con group: cierra la pila y devuelve el foco al botón principal"
reduced:
  - "Aparece al instante"
---
# Float button

Para los botones de llamada, chat y correo electrónico que acompañan al visitante mientras baja por la página. Colócalo una sola vez en el layout.

- `items`: una lista de `{ label, href?, icon?, path?, tone? }`. `label` es el nombre del botón. `icon` es un nombre del
  registro de iconos; `path` es el trazado SVG sin procesar de un icono de 24px y tiene prioridad sobre `icon`. `tone` es `primary`, `neutral` (valor predeterminado) o
  `success`. Un elemento con `href` es un enlace (`tel:`, `mailto:`, `https:` o una ruta); `safeHref` (core) descarta un valor que ejecutaría
  código (`javascript:`, `vbscript:`, `data:`, también con espacios o caracteres de control). Un elemento sin `href` es un botón: Vue emite `select` con el índice y el elemento, y la
  vista de Blade dispara `ispa-float-button-select` con `detail: { index }`.
- Cada botón es un círculo de 48px con el icono y con la etiqueta como nombre accesible. Con ratón, la etiqueta también se muestra como
  tooltip.
- `position`: `end` (valor predeterminado) o `start`, el lado de la esquina inferior según la dirección de lectura.
- `group`: los botones quedan detrás de un botón principal cuyo nombre es `label` (`ispa.float-button.label`, o `ispa.float-button.close`
  mientras está abierto) y que tiene `aria-expanded` y `aria-controls`. Cuando está cerrado, los botones son `inert`: quedan fuera del orden de tabulación y
  ocultos para las tecnologías de asistencia. Escape cierra la pila y devuelve el foco al botón principal; también la cierran una pulsación fuera
  y la elección de un botón.
  En un grupo abierto, cada botón muestra además su etiqueta al lado. Usa un grupo para más de tres botones.
- La pila queda fija a 16px del borde y respeta el área segura inferior del dispositivo
  (`env(safe-area-inset-bottom)`).
- Junto con `back-to-top`: el script define `--ispa-float-offset-end` (o `-start`) en el elemento raíz de la página con la
  altura de la pila más 12px, y el `back-to-top` del mismo lado suma ese valor a su distancia desde abajo. Los dos
  se apilan en lugar de solaparse, y sin un float button el desplazamiento es 0. La variable se elimina cuando se elimina el
  componente.
- Procura que la pila sea corta: a 320px, una pila alta solo deja sin tapar los botones propios de la página cuando la pila tiene como máximo
  tres botones o usa `group`.

## Capa expresiva

Un grupo se abre con los botones subiendo y apareciendo con un fundido uno tras otro, con 30ms de diferencia. Con movimiento reducido se abre al
instante.
