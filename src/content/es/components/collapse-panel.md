---
summary: "Una sección de un collapse, con una cabecera y un contenido."
---
# Collapse panel

Datos para el `i-collapse` que lo rodea: el collapse lee `key`, `header` y los slots, y dibuja la sección
él mismo. El elemento no renderiza nada por sí solo.

`header` es el título como texto; el slot `header` admite marcado. El slot `extra` se sitúa al final de la cabecera y
se muestra tanto si el panel está abierto como si está cerrado. Un clic sobre él también abre o cierra el panel; no
pongas botones en él, o detén su clic.

`forceRender` construye el contenido antes de que el panel se abra por primera vez, oculto, para que los elementos de formulario que están dentro de un panel cerrado queden
registrados. Sin él, el contenido se construye la primera vez que se abre el panel.
