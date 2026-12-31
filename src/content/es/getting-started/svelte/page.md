---
title: Primeros pasos con Svelte y SvelteKit
description: Usa los componentes en Svelte 5, con bindings, snippets y form actions.
---

El paquete de Svelte tiene {% component-count platform="svelte" /%} componentes para Svelte 5.57 y posterior, con o sin SvelteKit. Se renderizan en el servidor. El proyecto no necesita Tailwind CSS ni ningún reset de CSS.

## Instalación

```bash
npm install --save-exact @ispa-tech/element-svelte
```

No hay que configurar nada más. Cada componente trae su propia hoja de estilos, y Vite solo pone en una página las de los componentes que esta muestra. Un script de 48 kB con gzip se carga cuando la página ya está disponible, y solo cuando la página tiene un componente que lo necesita.

## Usa un componente

```html
<script lang="ts">
  import { IButton, IModal, ISelect } from '@ispa-tech/element-svelte'

  let city = $state<string>()
  let open = $state(false)
  const cities = [
    { value: 'hue', label: 'Hue' },
    { value: 'hanoi', label: 'Hanoi' },
  ]
</script>

<ISelect bind:value={city} aria-label="City" showSearch options={cities} />
<IButton onclick={() => (open = true)}>Order</IButton>
<IModal bind:open title="Place this order?" onok={() => console.log(city)}>It goes to {city}.</IModal>
```

- **Bindings.** Puedes enlazar todo lo que una persona cambia: `value`, `checked`, `open`, la pestaña `active`, la página `current` y las filas `selected`. Sin un binding, el componente guarda el valor él mismo.
- **Los eventos** son funciones con los nombres de Svelte: `onchange`, `onselect`, `onok`, `ondismiss`.
- **Los atributos** como `name`, `required` y `aria-label` van al campo nativo; `class` y `style`, al elemento que lo rodea.
- **Un modal espera.** Cuando `onok` devuelve `false`, o una promesa que da `false`, el modal sigue abierto. El botón está ocupado hasta que la promesa termina.

## Formularios

Cada campo envía su valor con `name`, así que una form action de SvelteKit lo lee de `request.formData()`. `IForm` comprueba los campos con las reglas del navegador y escribe el mensaje debajo del campo. El servidor sigue teniendo que comprobar lo que recibe.

```html
<IForm method="post">
  <IFormItem for="mail" label="Email" required help="">
    <IInput id="mail" name="email" type="email" required data-value-missing="Enter your email" />
  </IFormItem>
  <IButton type="submit" variant="primary">Send</IButton>
</IForm>
```

Mientras un botón de envío de un formulario está en `loading`, el formulario no se vuelve a enviar: otro botón de envío, la tecla Enter en un campo y `requestSubmit()` no hacen nada. El clic que activa `loading` sí envía el formulario.

`onok` de un modal puede devolver una promesa. Hasta que se resuelve o se rechaza, OK está ocupado y la persona no puede cerrar el diálogo. El diálogo se cierra cuando la promesa se cumple. Sigue abierto cuando la promesa se rechaza o da `false`, así que muestra tú mismo el error:

```html
<IModal bind:open title="Rename the tag" onok={saveTag}>
  <IInput bind:value={name} aria-label="Name" />
</IModal>
```

Desde la versión 2026.12.25, una fecha u hora que no se puede leer permanece en su campo con el motivo, y el formulario no se envía. Una página que envía mediante un script escucha `ontexterror` y guarda solo mientras el motivo está vacío.

## Contenido con marcado

Las props tienen los nombres del paquete de React. Una prop que en React admite contenido de React, aquí admite un texto o un snippet. Un solo snippet escribe las celdas de una tabla:

```html
<script lang="ts">
  import { ITable, ITag, type ITableColumn } from '@ispa-tech/element-svelte'

  const orders = [
    { id: 1041, paid: true },
    { id: 1042, paid: false },
  ]
  const columns = [
    { title: 'Order', dataIndex: 'id' },
    { title: 'State', dataIndex: 'paid' },
  ]
</script>

{#snippet cell(order: (typeof orders)[number], column: ITableColumn, value: unknown)}
  {#if column.dataIndex === 'paid'}
    <ITag color={order.paid ? 'success' : 'warning'}>{order.paid ? 'Paid' : 'Open'}</ITag>
  {:else}
    {value}
  {/if}
{/snippet}

<ITable rowKey="id" dataSource={orders} {columns} {cell} />
```

El snippet escribe todas las celdas. Conserva la rama `{value}`; de lo contrario, las demás columnas quedan vacías.

## Textos e idioma

Los componentes traen textos en inglés. El layout del sitio los cambia. Las claves están en la tabla de la sección Textos de la página de cada componente:

```html
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { setTexts } from '@ispa-tech/element-svelte'

  let { children } = $props()
  setTexts({ 'ispa.modal.close': 'Đóng', 'ispa.datepicker.today': 'Hôm nay' })
</script>

{@render children()}
```

Las partes que se abren en el navegador, como el calendario, leen los mismos textos en formato JSON desde `data-ispa-texts` en `<html>`, en `src/app.html`:

```html
<html lang="vi" data-ispa-texts='{"ispa.modal.close": "Đóng", "ispa.datepicker.today": "Hôm nay"}'>
```

Los números y las fechas siguen el `locale` del componente o, si no lo tiene, el `lang` de la página. El servidor no conoce ese `lang`, así que da a un número su `locale` cuando la página no esté en inglés. De lo contrario, el número cambia de formato cuando arranca el script.

## Modo oscuro y tus colores

Pon `data-theme="dark"` en `<html>`. Consulta [Temas](/guides/theming) para una página que siga al sistema operativo y para definir tus propios colores.

## Diferencias con el paquete de React

- `IStatStrip` recibe sus stat tiles en `items`.
- `rootId` es el id del elemento que rodea a un selector de fecha u hora; `id` va a su input.

El repositorio tiene [una pequeña aplicación de SvelteKit](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit) con un formulario, una tabla y un drawer.
