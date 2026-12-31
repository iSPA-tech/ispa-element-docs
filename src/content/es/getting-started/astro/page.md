---
title: Primeros pasos con Astro
description: Usa los componentes en páginas Astro. Escriben HTML puro en el servidor y traen solo los estilos que una página necesita.
---

El paquete de Astro tiene {% component-count platform="astro" /%} componentes para Astro 5 y posteriores. Escriben HTML puro cuando la página se genera o se solicita, así que la página tiene su contenido sin ningún script. El proyecto no necesita ningún framework de interfaz, ni Tailwind CSS, ni un reset de CSS.

## Instalación

```bash
npm install --save-exact @ispa-tech/element-astro
```

No hay nada más que configurar. Cada componente trae su propia hoja de estilos, y Astro incluye en una página solo las de los componentes que esta muestra. El script, de 48 kB con gzip, llega una sola vez a las páginas que tienen un componente que lo necesita.

## Usa un componente

```html
---
// src/pages/index.astro
import { IButton, IModal, ISelect } from '@ispa-tech/element-astro'

const cities = [
  { value: 'hue', label: 'Hue' },
  { value: 'hanoi', label: 'Hanoi' },
]
---

<html lang="en" data-theme="light">
  <head>
    <meta charset="utf-8" />
    <title>Orders</title>
  </head>
  <body>
    <ISelect name="city" aria-label="City" showSearch options={cities} />
    <IButton commandfor="terms" command="show-modal">Terms</IButton>
    <IModal id="terms" title="Terms">Orders are sent on weekdays.</IModal>
  </body>
</html>
```

Las props tienen los nombres del paquete de React. Los atributos como `name`, `required` y `aria-label` van al campo nativo del interior, y `class` y `style` al elemento que lo rodea.

## Valores y eventos

Un componente de Astro no tiene estado en el navegador. Una vez cargada la página, es el marcado del [paquete de HTML puro](/getting-started/html), y un script tuyo lo lee como lee cualquier formulario:

```html
<script>
  const city = document.querySelector<HTMLSelectElement>('select[name="city"]')
  city?.addEventListener('change', () => console.log(city.value))
</script>
```

- **No existe `onChange`.** Una función en una prop nunca llega al navegador. Escucha los eventos en un `<script>`.
- **Modales y drawers.** Un botón los abre con `commandfor` y `command="show-modal"`, y un script con `showModal()`. El botón OK cierra un modal con el `returnValue` `ok`.
- **Tablas.** La ordenación y la selección de filas ocurren en el navegador. Para las páginas, usa `paginate()` de Astro con `IPagination`, que escribe enlaces. La [aplicación de ejemplo](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) lo hace así.
- **Las transiciones de vista** no necesitan ninguna llamada.

## Formularios

`IForm` comprueba sus campos con las reglas del navegador y escribe el mensaje debajo del campo. Aun así, el servidor tiene que comprobar lo que recibe.

```html
<IForm method="post">
  <IFormItem for="mail" label="Email" required help="">
    <IInput id="mail" name="email" type="email" required data-value-missing="Enter your email" />
  </IFormItem>
  <IButton type="submit" variant="primary">Send</IButton>
</IForm>
```

Mientras un botón de envío de un formulario está en `loading` (`aria-busy="true"`), el formulario no se vuelve a enviar: otro botón de envío, la tecla Enter en un campo y `requestSubmit()` no hacen nada.

Desde la versión 2026.12.25, una fecha u hora que no se puede leer permanece en su campo con el motivo, y el formulario no se envía. Una página que envía mediante un script escucha `ispa:text-error` y guarda solo mientras el motivo está vacío.

## Contenido con marcado

Una prop que en React recibe contenido de React recibe aquí un texto, o un slot del mismo nombre. Las entradas de una lista toman su contenido del slot que lleva su `key`:

```html
<ICard>
  <h2 slot="title">Orders</h2>
  Three orders wait for you.
</ICard>

<ITabs items={[{ key: 'new', label: 'New' }, { key: 'all', label: 'All' }]}>
  <p slot="new">Two new orders.</p>
  <p slot="all">Forty orders.</p>
</ITabs>
```

## Textos e idioma

Los componentes traen textos en inglés. Un middleware los cambia en todas las páginas. Las claves están en la tabla de la sección Textos de la página de cada componente:

```ts
// src/middleware.ts
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(({ locals }, next) => {
  locals.ispaTexts = { 'ispa.modal.close': 'Đóng', 'ispa.datepicker.today': 'Hôm nay' }
  return next()
})
```

Las partes que se abren en el navegador, como el calendario, leen los mismos textos desde `<html>`:

```html
<html lang="vi" data-ispa-texts={JSON.stringify(Astro.locals.ispaTexts)}>
```

Los números y las fechas siguen la prop `locale` del componente o, en su defecto, el enrutamiento i18n de Astro.

## Modo oscuro y tus colores

Pon `data-theme="dark"` en `<html>`. Consulta [Temas](/guides/theming) para crear una página que siga al sistema operativo y para usar tus propios colores.

## Diferencias con el paquete de React

- `IStatStrip` recibe sus stat tiles en `items`.
- `ITimeline` con `progress` necesita `progress` también en cada elemento.
- `ITable` no tiene páginas ni estado de carga propio.
- `IDescriptions` recibe un número de columnas, no uno para cada ancho de pantalla.
