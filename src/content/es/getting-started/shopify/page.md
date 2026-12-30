---
title: Primeros pasos con Shopify
description: Incorpora 26 bloques de iSPA Element a una aplicación de Shopify y permite que los comerciantes los añadan a su tema desde el editor de temas.
---

Para Shopify, iSPA Element es una extensión de aplicación para temas (theme app extension) con 26 bloques. Un comerciante los añade a cualquier tema de Online Store 2.0 en el editor de temas, dentro de Apps, y allí cambia sus textos y colores. No se edita ningún archivo del tema, y al eliminar la aplicación se eliminan los bloques.

{% callout title="Necesita una aplicación propia" type="warning" %}
Shopify instala una extensión de aplicación para temas solo como parte de una aplicación. Los bloques no están en Shopify App Store. Un desarrollador los incorpora a una aplicación e instala esa aplicación en la tienda. Se han probado con las páginas de una tienda ficticia en Chromium, todavía no en una tienda real, así que pruébalos primero en una tienda de desarrollo.
{% /callout %}

## Incorpora los bloques a una aplicación

Necesitas [Shopify CLI](https://shopify.dev/docs/api/shopify-cli) y una tienda de desarrollo.

1. Descarga `element-shopify-<version>.zip` desde las [versiones publicadas](https://github.com/iSPA-tech/ispa-element/releases) y descomprímelo. Contiene una carpeta llamada `element`.
2. Crea una aplicación, a menos que ya tengas una, y copia la carpeta dentro de su carpeta `extensions`:

```bash
shopify app init
```

3. Inicia la aplicación y abre el editor de temas de la tienda de desarrollo. Los bloques están en Add block (añadir bloque), Apps:

```bash
shopify app dev
```

4. Entrega los bloques a las tiendas que tienen la aplicación:

```bash
shopify app deploy
```

Los bloques no necesitan ningún permiso de acceso (access scope) ni ningún servidor. Leen lo que Shopify tiene en la página.

## Los bloques

| Grupo | Bloques |
| --- | --- |
| Producto | Product tabs, Product tags, Rating, Sale badge, Size table, Specifications, Stock |
| Venta | Announcement, Countdown, Discount code, Free shipping bar, Newsletter, Popup, Testimonials |
| Contenido | Buttons, Card, Divider, Figures, Gallery, Questions and answers, Read more, Steps, Timeline |
| Página | Breadcrumb, Contact form, QR code |

- Un bloque que trata sobre un producto sigue al producto de la página. En otra página, el comerciante elige el producto en la configuración del bloque.
- Un bloque que no tiene nada que decir no escribe nada. Una insignia de oferta (Sale badge), por ejemplo, no se muestra en un producto a precio completo.
- **Rating** muestra los metacampos `reviews.rating` y `reviews.rating_count`, que escriben las aplicaciones de reseñas. No recopila reseñas.
- **Free shipping bar** calcula en la moneda de la tienda. Un comprador que paga en otra moneda no lo ve.
- **Sale badge** y **Stock** conocen las primeras 250 variantes de un producto.

## En el tema

- Cada bloque tiene un esquema claro y uno oscuro, y un color de acento. Los encabezados y los textos largos conservan la fuente del tema.
- Las variables de un bloque se definen en el propio bloque, así que este no cambia los colores del tema, y el tema no cambia el bloque.
- Shopify carga la hoja de estilos y el script de un bloque solo en las páginas que lo tienen.
- Los textos están en inglés y en vietnamita, tanto para el comprador como para el comerciante. Para añadir otro idioma se necesitan dos archivos más en `locales`, con las mismas claves.

## Carrito y variantes

Los bloques escuchan los eventos estándar de la tienda en línea de Shopify (storefront events):

| Evento | Qué cambia |
| --- | --- |
| `shopify:cart:lines-update`, `shopify:cart:discount-update` | La barra de envío gratuito vuelve a leer el carrito |
| `shopify:product:select` | La insignia de oferta y las existencias muestran la variante elegida |

Con un tema que no envía `shopify:product:select`, esos dos bloques leen en su lugar el formulario del producto. Con un tema que no envía ningún evento del carrito, la barra de envío gratuito muestra el nuevo importe en la página siguiente.
