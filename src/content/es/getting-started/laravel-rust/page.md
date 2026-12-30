---
title: Primeros pasos con Laravel Rust
description: Usa los componentes de React, Svelte o Vue en una aplicación Laravel escrita en Rust, con formularios que Laravel valida.
---

[Laravel para Rust](https://laravel.com/rust/docs) muestra sus páginas con Inertia, así que los paquetes de React, Svelte y Vue funcionan en él tal como son. No hay ningún paquete para Rust en sí: los handlers se escriben en Rust y las páginas con uno de los tres. Las vistas en MiniJinja no tienen componentes.

{% callout title="Laravel para Rust es una beta" %}
Una versión anterior a la 1.0 puede cambiar el framework y su starter. El código de esta página se ejecutó en la versión 0.5.0 del [starter](https://github.com/laravel/rust), con la versión 2026.12.12 de los paquetes.
{% /callout %}

## Elige un front end

| Front end | Componentes | Renderizado en el servidor | Qué cambiar en una aplicación nueva |
| --- | --- | --- | --- |
| [React](#react) | {% component-count platform="react" /%} | Sí | Una línea, porque el starter viene con React |
| [Svelte](#svelte) | {% component-count platform="svelte" /%} | Sí | Sustituir React en el starter |
| [Vue](#vue) | {% component-count platform="vue" /%} | No | Sustituir React en el starter |

Elige React si ningún otro criterio inclina la decisión. Elige Vue por los componentes que solo tiene Vue, como un menu, un toast, un upload o un chart.

## Un formulario en Rust

Las tres páginas siguientes muestran el mismo formulario, y este handler está detrás de cada una de ellas. Laravel valida los campos y envía los mensajes de vuelta a la página:

```rust
// src/http/handlers/orders.rs
use laravel::head::{self, Head};
use laravel::inertia::{self, Page};
use laravel::prelude::*;
use laravel::time::civil::Date;

pub async fn create() -> Page {
    head::merge(Head::new().title("New order"));
    inertia::render("Orders/Create", ())
}

#[laravel::input]
#[validate(anyone)]
pub struct StoreOrder {
    #[validate(required.message("Enter a name"), max_length(80))]
    name: String,
    #[validate(required.message("Choose a day"))]
    day: Date,
    #[serde(default)]
    gift: bool,
}

pub async fn store(Valid(order): Valid<StoreOrder>) -> laravel::Result<Redirect> {
    let wrapped = if order.gift { "as a gift" } else { "without a gift wrap" };
    inertia::flash("placed", format!("{} on {}, {wrapped}", order.name, order.day))?;

    Ok(Redirect::back())
}
```

Añade `pub mod orders;` a `src/http/handlers/mod.rs`, y las dos rutas a `src/routes/web.rs`:

```rust
use crate::http::handlers::orders;

route.get("/orders/create", orders::create);
route.post("/orders", orders::store);
```

- **Los selectores de fecha** envían un día como `2027-01-15`, que Rust lee como un `Date`.
- **Una casilla de verificación** de un formulario HTML envía `on`, o nada cuando está sin marcar. Laravel lee `on` como `true`, y `#[serde(default)]` hace que el campo ausente sea `false`.
- `#[validate(anyone)]` permite que cualquiera envíe este formulario. Sustitúyelo cuando solo puedan hacerlo algunos usuarios.

## React

Instala los componentes y sus estilos:

```bash
npm install @ispa-tech/element-react @ispa-tech/element-css
```

Importa la hoja de estilos en `resources/js/app.tsx`, debajo de la de la aplicación:

```ts
import '../css/app.css';
import '@ispa-tech/element-css/all.css';
```

Esta es la página:

```tsx
// resources/js/pages/Orders/Create.tsx
import { Form, usePage } from '@inertiajs/react';
import { IAlert, IButton, ICheckbox, IDatePicker, IFormItem, IInput } from '@ispa-tech/element-react';
import { useState } from 'react';

export default function Create() {
    const { flash } = usePage();
    const [day, setDay] = useState<Date | null>(null);

    return (
        <main className="mx-auto max-w-md p-6">
            <h1 className="mb-6 text-2xl font-semibold">New order</h1>
            {typeof flash.placed === 'string' && (
                <IAlert variant="success" className="mb-6">
                    Order placed: {flash.placed}
                </IAlert>
            )}
            <Form action="/orders" method="post">
                {({ errors, processing }) => (
                    <>
                        <IFormItem label="Name" required error={errors.name}>
                            <IInput name="name" />
                        </IFormItem>
                        <IFormItem label="Day" htmlFor="day" required error={errors.day}>
                            <IDatePicker id="day" name="day" value={day} onChange={setDay} />
                        </IFormItem>
                        <IFormItem>
                            <ICheckbox name="gift">Wrap it as a gift</ICheckbox>
                        </IFormItem>
                        <IButton type="submit" variant="primary" loading={processing}>
                            Place the order
                        </IButton>
                    </>
                )}
            </Form>
        </main>
    );
}
```

`Form` de Inertia lee los campos por `name`. [React y Next.js](/getting-started/react) tiene el resto: valores, textos y los estilos de componentes sueltos. El repositorio tiene [una pequeña aplicación](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust) con un formulario, una tabla y un drawer.

## Sustituye React en el starter

Haz esto primero cuando uses Svelte o Vue. Quita los paquetes de React:

```bash
npm uninstall react react-dom @types/react @types/react-dom @vitejs/plugin-react @inertiajs/react
```

Después cambia estos archivos. Los paquetes de la tabla se instalan en las dos secciones siguientes.

| Archivo | Svelte | Vue |
| --- | --- | --- |
| `vite.config.ts`, el plugin | `import { svelte } from '@sveltejs/vite-plugin-svelte'`, y `svelte()` en lugar de `react()` | `import vue from '@vitejs/plugin-vue'`, y `vue()` en lugar de `react()` |
| `vite.config.ts`, `input` | `resources/js/app.ts` | `resources/js/app.ts` |
| `resources/views/app.html` | Sin `vite_react_refresh()`, `app.ts` en lugar de `app.tsx`, y `.svelte` en lugar del `.tsx` de la página | Sin `vite_react_refresh()`, `app.ts` en lugar de `app.tsx`, y `.vue` en lugar del `.tsx` de la página |
| `tsconfig.json` | Sin `jsx`, y `*.svelte` en lugar de `*.tsx` en `include` | Sin `jsx`, y `*.vue` en lugar de `*.tsx` en `include` |
| `types:check` en `package.json` | `svelte-check --tsconfig ./tsconfig.json` | `vue-tsc --noEmit` |
| `resources/js/app.tsx` | Cambia su nombre a `app.ts`, e importa desde `@inertiajs/svelte` | Cambia su nombre a `app.ts`, y escríbelo como se muestra [más abajo](#vue) |
| `Welcome.tsx` y `Error.tsx` en `resources/js/pages` | Vuelve a escribirlos como `.svelte` | Vuelve a escribirlos como `.vue` |

Laravel muestra la página `Error` cuando algo sale mal, como un 404, así que conserva una. El repositorio tiene todos los archivos de ambos casos: [con Svelte](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust-svelte) y [con Vue](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust-vue).

## Svelte

```bash
npm install svelte @inertiajs/svelte @sveltejs/vite-plugin-svelte @ispa-tech/element-svelte
npm install --save-dev svelte-check
```

Los componentes traen sus propios estilos, así que no hay ninguna hoja de estilos que importar. Esta es la página:

```html
<!-- resources/js/pages/Orders/Create.svelte -->
<script lang="ts">
    import { Form, usePage } from '@inertiajs/svelte';
    import { IAlert, IButton, ICheckbox, IDatePicker, IFormItem, IInput } from '@ispa-tech/element-svelte';

    const page = usePage();

    // What an item shows when Laravel refuses a field.
    const error = (message?: string) => ({ status: message ? ('error' as const) : undefined, help: message ?? '' });
</script>

<main class="mx-auto max-w-md p-6">
    <h1 class="mb-6 text-2xl font-semibold">New order</h1>
    {#if page.flash.placed}
        <IAlert variant="success" class="mb-6">Order placed: {page.flash.placed}</IAlert>
    {/if}
    <Form action="/orders" method="post">
        {#snippet children({ errors, processing })}
            <IFormItem label="Name" for="name" required {...error(errors.name)}>
                <IInput id="name" name="name" aria-describedby="name-help" status={errors.name ? 'error' : undefined} />
            </IFormItem>
            <IFormItem label="Day" for="day" required {...error(errors.day)}>
                <IDatePicker id="day" name="day" aria-label="Day" />
            </IFormItem>
            <IFormItem>
                <ICheckbox name="gift">Wrap it as a gift</ICheckbox>
            </IFormItem>
            <IButton type="submit" variant="primary" loading={processing}>Place the order</IButton>
        {/snippet}
    </Form>
</main>
```

[Svelte y SvelteKit](/getting-started/svelte) tiene el resto: bindings, snippets y textos.

## Vue

```bash
npm install vue @inertiajs/vue3 @vitejs/plugin-vue @ispa-tech/element-vue @ispa-tech/element-tokens dayjs
npm install --save-dev vue-tsc
```

Los selectores de fecha usan `dayjs`.

Los componentes de Vue llevan clases de Tailwind, y el starter ya tiene Tailwind CSS 4. Pon estas líneas en `resources/css/app.css`, en lugar de `@import 'tailwindcss';`:

```css
@import 'tailwindcss';
@import '@ispa-tech/element-tokens';
@import '@ispa-tech/element-tokens/dark-variant.css';
@source '../../node_modules/@ispa-tech/element-vue/dist';
```

Registra los componentes en `resources/js/app.ts`:

```ts
// resources/js/app.ts
import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/vue3';
import { IspaElement } from '@ispa-tech/element-vue';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#F53003',
    },
    withApp(app) {
        app.use(IspaElement, { locale: () => 'en-US' });
    },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
```

Esta es la página. `useForm` contiene los valores, porque los componentes de Vue funcionan con `v-model`:

```vue
<!-- resources/js/pages/Orders/Create.vue -->
<script setup lang="ts">
import { useForm, usePage } from '@inertiajs/vue3';

const page = usePage();
const form = useForm({ name: '', day: null as string | null, gift: false });

// What an item shows when Laravel refuses a field.
const error = (message?: string) => (message ? { validateStatus: 'error', help: message } : {});
</script>

<template>
    <main class="mx-auto max-w-md p-6">
        <h1 class="mb-6 text-2xl font-semibold">New order</h1>
        <i-alert v-if="page.flash.placed" variant="success" class="mb-6">
            Order placed: {{ page.flash.placed }}
        </i-alert>
        <i-form :model="form" layout="vertical" @submit="form.post('/orders')">
            <i-form-item label="Name" name="name" required v-bind="error(form.errors.name)">
                <i-input v-model="form.name" />
            </i-form-item>
            <i-form-item label="Day" name="day" required v-bind="error(form.errors.day)">
                <i-date-picker v-model="form.day" value-format="YYYY-MM-DD" />
            </i-form-item>
            <i-form-item>
                <i-checkbox v-model="form.gift">Wrap it as a gift</i-checkbox>
            </i-form-item>
            <i-button native-type="submit" variant="primary" :loading="form.processing">Place the order</i-button>
        </i-form>
    </main>
</template>
```

[Vue](/getting-started/vue) tiene el resto: las opciones del plugin, los iconos y los textos.

## Renderiza en el servidor

Con React y Svelte, el HTML de la primera página puede contener los componentes antes de que se ejecute el script. Define `INERTIA_SSR=true` en `.env` y después compila e inicia el servidor de Inertia, junto al de Laravel:

```bash
npm run build:ssr
npm run ssr
```

- **Con Vue**, deja `INERTIA_SSR=false`, como en el starter. El select, los selectores de fecha y los demás componentes que abren un panel necesitan un navegador para renderizarse.
- **Diálogos.** Un modal y un drawer se dibujan en el navegador, así que lo que contienen no está en el HTML del servidor.

## Modo oscuro

Pon `data-theme="dark"` en `<html>` en `resources/views/app.html`. El starter no da colores a la página, así que asigna a `<body>` los de los tokens:

```html
<body class="bg-(--color-bg) text-(--color-ink) antialiased">
```

Consulta [Temas](/guides/theming) para una página que siga la configuración del sistema operativo, y para usar tus propios colores.
