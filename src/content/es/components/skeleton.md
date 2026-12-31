---
summary: "Líneas grises que ocupan el lugar del texto mientras se carga y que el contenido real sustituye cuando está listo."
reduced:
  - "bloque estático, sin efecto de brillo"
---
# Skeleton

Mientras `loading` es true, muestra `lines` líneas grises (la última más corta), con un bloque de avatar redondo delante de ellas
cuando `avatar` está activado. Cuando `loading` pasa a false, renderiza en su lugar el slot predeterminado, así que una sola etiqueta envuelve ambos
estados:

```html
<i-skeleton :loading="pending" :lines="4">
  <article>…</article>
</i-skeleton>
```

Los atributos que se pasan al componente van al skeleton, no al contenido del slot.

Úsalo para contenido que tarda más de un momento en llegar y cuya forma se conoce. Ajusta `lines` al texto al que sustituye,
para que la página no dé un salto cuando llegue el contenido. Un botón que está trabajando muestra su propio indicador de carga.

## Accesibilidad

El skeleton es una región de estado marcada con `aria-busy`, con el texto oculto `ispa.skeleton.loading` ("Loading").
Los bloques son decorativos. Con `silent` no hay estado
ni texto, y todo el skeleton tiene `aria-hidden`: sirve para cuando hay muchos skeletons cuyo elemento padre anuncia la carga una sola vez.

## Movimiento reducido

El efecto de brillo se desactiva y se elimina su degradado, así que las líneas son bloques lisos e inmóviles.
