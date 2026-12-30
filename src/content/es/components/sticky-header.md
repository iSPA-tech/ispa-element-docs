---
summary: "La cabecera del sitio, fijada a la parte superior de la ventana, que se desliza hasta ocultarse mientras el visitante baja por la página y vuelve en cuanto sube."
reduced:
  - "Aparece al instante"
---
# Sticky header

El marco para el contenido propio de la cabecera del sitio (logotipo, menú, botones). Es `sticky top-0`, así que sin JavaScript es una
cabecera sticky normal y nada da saltos. La cabecera conserva su lugar en el flujo de la página en todos los estados, así que el contenido
que hay debajo nunca se mueve.

- `hide`: oculta la cabecera deslizándola mientras el visitante baja por la página y la hace volver cuando sube (`true` de forma predeterminada). Con
  `false` simplemente permanece.
- Mientras se muestra, su altura se establece como `--ispa-header-offset` en el elemento raíz, para un elemento sticky situado debajo de ella.
- `offset`: píxeles desde la parte superior antes de que se permita ocultarla (64 de forma predeterminada), de modo que un desplazamiento corto nunca la oculta.
- `elevate`: un borde inferior y una sombra suave una vez que la página se ha desplazado (`true` de forma predeterminada). El espacio del borde siempre está
  reservado, así que nada se mueve cuando aparece.
- `as`: el elemento, `header` de forma predeterminada (`nav` o `div` también sirven).
- `data-state` es `top` (página en la parte más alta), `pinned` (visible) o `hidden`.
- Cuando el foco del teclado entra en la cabecera, esta se muestra al instante y permanece visible mientras el foco está dentro. Un
  `<details>` abierto o un control con `aria-expanded="true"` en su interior también la mantienen visible, así que un menú abierto nunca se desliza hasta desaparecer.
