---
summary: "Lista de solo lectura de etiquetas y valores, distribuida en una cuadrícula de columnas."
---
# Descriptions

Pon en el slot un `i-descriptions-item` por cada par.

```vue
<i-descriptions bordered size="small" :column="2">
  <i-descriptions-item label="Name">Linh</i-descriptions-item>
  <i-descriptions-item label="Notes" :span="2">...</i-descriptions-item>
</i-descriptions>
```

## Columnas

`column` es un número, o un objeto que da un número para cada ancho de pantalla: `{ xs: 1, sm: 2, md: 3 }`. Los
anchos son: `xs` por debajo de 576px, `sm` desde 576px, `md` 768px, `lg` 992px, `xl` 1200px y `xxl` 1600px.
Gana el ancho más grande que coincida y tenga una entrada; un ancho sin entrada recurre a 3. Por debajo de 576px hay una sola columna, salvo que `column.xs` pida más. Sin `column`
se usa el objeto del valor predeterminado indicado arriba: tres columnas, dos por debajo de 768px y una por debajo de 576px.

Un elemento ocupa `span` columnas (1 de forma predeterminada). Un elemento que no cabe en el resto de la fila empieza una fila nueva, y
el último elemento de una fila se estira para llenarla.

## Marcado

La forma con borde es una `<table>` real; sin `bordered`, Vue dibuja un `<dl>` en una cuadrícula CSS. (En Blade, un mapa `column` por ancho de pantalla dibuja en su lugar un `<dl>` en una cuadrícula CSS, porque el servidor
no conoce el ancho; un número dibuja la tabla). En la forma con borde, cada par es un encabezado de fila (`<th scope="row">`, la etiqueta) y una
celda (el valor), así que un lector de pantalla lee juntos la etiqueta y el valor. Sin borde, cada par es una sola celda con
la etiqueta, dos puntos y el valor. Cuando una tabla con borde es más ancha que su caja, se desplaza horizontalmente dentro de sí misma.

## Tamaño

`default`, `middle` y `small` son los tres tamaños.

## No se admite

`layout="vertical"`, la cabecera (`title`, `extra`) y `colon` no se usaban en el panel de administración. Pon un encabezado encima de la lista.
