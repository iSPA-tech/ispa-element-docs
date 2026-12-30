---
summary: "Un pequeño enlace redondeado con un chip corto \"New\" y una línea de texto, para una nota de versión o un anuncio encima del titular de una página."
reduced:
  - "Cambia al instante"
  - "No se muestra"
---
# Announcement pill

Colócalo encima del titular de un hero: `<i-announcement-pill href="/releases/2026-12" badge="New">Element 2026.12 is out</i-announcement-pill>`.

- `href` es obligatorio; la píldora es un único `<a>`.
- `badge` es un chip corto, como "New". Sin él, la píldora consta del texto y la flecha.
- `tone`: `primary` (color de marca suavizado) o `neutral` (superficie y borde).
- El texto se mantiene en una línea, hasta dos por debajo del punto de ruptura `sm`, y se corta con puntos suspensivos cuando no cabe. El texto completo se pone en `title`
  solo mientras está cortado.
- Al pasar el puntero por encima y al recibir el foco del teclado, la flecha se desplaza 2px hacia delante; en las páginas de derecha a izquierda, la flecha apunta en sentido contrario y se desplaza
  en sentido contrario.

## Capa expresiva

Bajo `data-motion="expressive"`, un destello de luz cruza la píldora dos veces (1.2s cada una) cuando la píldora se muestra por primera vez y después se detiene
definitivamente. No es un bucle, así que no necesita un control de pausa. No hay destello ni con el ajuste predefinido sereno ni con movimiento reducido.
