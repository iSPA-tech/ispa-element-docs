---
summary: "Un patrón decorativo detrás de una sección, ya sea una cuadrícula de líneas, una cuadrícula de puntos o un color suave tipo aurora, con un desvanecimiento opcional."
reduced:
  - "Estático"
  - "Estático"
---
# Backdrop

Para el fondo de un hero o de una sección. El backdrop rellena su elemento padre, se sitúa detrás del contenido (`-z-10`), ignora
el puntero y queda oculto para las tecnologías de asistencia (`aria-hidden="true"`). El elemento padre aporta `relative isolate`:

```vue
<section class="relative isolate overflow-hidden px-6 py-24">
  <i-backdrop variant="grid" fade="radial" />
  <h1>...</h1>
</section>
```

- `variant`: `grid` dibuja líneas finas cada 48px, `dots` dibuja un punto cada 20px y `aurora` dibuja tres manchas de color
  difuminadas. Un valor desconocido equivale a `grid`.
- `fade`: `radial` mantiene despejado el centro, para que el texto situado allí se lea con claridad; `bottom` desvanece el patrón hacia el borde inferior; `none` deja el patrón
  con toda su intensidad. Un valor desconocido equivale a `radial`.
- `color`: `neutral` usa el color del borde y `primary` el color de la marca. Un valor desconocido equivale a `neutral`.

La versión serena es el patrón quieto. Se dibuja solo con CSS: sin script, canvas ni imagen.

## Capa expresiva

Con `data-motion="expressive"`, dos haces finos recorren las líneas de la cuadrícula en 6 segundos, en bucle (solo `grid`), y las
manchas de la aurora se desplazan y se hinchan durante 18 segundos, de ida y vuelta. Los dos bucles son ambientales y nunca se inician con
movimiento reducido.
