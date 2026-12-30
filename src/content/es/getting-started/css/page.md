---
title: CSS compilado
description: Usa los estilos de los componentes como archivos de CSS puro, con nombres de clase BEM, para tu propio marcado.
---

`@ispa-tech/element-css` contiene los estilos de los componentes como CSS puro, con nombres de clase que indican lo que son. Los paquetes para React, Astro, Svelte y HTML puro usan estos archivos. Úsalos por separado cuando el marcado lo escriba una plataforma propia, como un motor de plantillas u otro framework.

La página no necesita Tailwind CSS ni ningún reset de CSS. Si además quieres el comportamiento, como un calendario o un diálogo que se cierra al pulsar fuera de él, usa el [paquete de HTML puro](/getting-started/html). Tiene las mismas clases.

## Uso

```bash
npm install @ispa-tech/element-css
```

```css
@import "@ispa-tech/element-css/tokens.css";
@import "@ispa-tech/element-css/badge.css";
```

```html
<span class="ispa-badge ispa-badge--success ispa-badge--md">Paid</span>
```

| Archivo | Qué contiene |
| --- | --- |
| `tokens.css` | Las variables: colores con valores para modo claro y oscuro, curvas y duraciones. Cárgalo una vez por página. |
| `badge.css`, `card.css` y los demás | Los estilos de un componente, y nada fuera de su clase |
| `all.css` | Los tokens y todos los componentes en un solo archivo |

Una página que ya tenga los tokens de `@ispa-tech/element-tokens` no necesita `tokens.css`.

## Nombres de clase

| Clase | Significado |
| --- | --- |
| `.ispa-badge` | El componente |
| `.ispa-badge__dot` | Una parte del componente |
| `.ispa-badge--success` | Un valor de una opción, como la variante o el tamaño |
| `.ispa-badge--dot` | Algo que está activado |

Escribe una clase por cada opción. Un badge que solo tenga `ispa-badge` no tiene ni color ni tamaño, porque cada uno de los dos es una clase propia. Una parte que cambia con una opción también necesita la clase, como `ispa-input__field--base` para el campo de un input con el tamaño `base`.

## En una página con estilos propios

- Los archivos no cambian nada fuera de las clases que empiezan por `ispa-`.
- Los tamaños están en `px`, así que no cambian con el tamaño de fuente de `<html>`.
- Un botón, un campo o un encabezado dentro de un componente quita primero los estilos de tu tema.
- Las animaciones se detienen para las personas que hayan pedido menos movimiento a su sistema.

Los colores y el modo oscuro se explican en [Temas](/guides/theming).
