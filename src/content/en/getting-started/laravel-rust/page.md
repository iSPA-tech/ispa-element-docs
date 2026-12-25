---
title: Getting started with Laravel Rust
description: Use the React, Svelte or Vue components in a Laravel application written in Rust, with forms that Laravel checks.
---

[Laravel for Rust](https://laravel.com/rust/docs) shows its pages with Inertia, so the React, Svelte and Vue packages work in it as they are. There is no package for Rust itself: you write the handlers in Rust and the pages with one of the three. The views in MiniJinja have no components.

{% callout title="Laravel for Rust is a beta" %}
A release before 1.0 can change the framework and its starter. The code on this page ran in version 0.5.0 of the [starter](https://github.com/laravel/rust), with version 2026.12.12 of the packages.
{% /callout %}

## Choose a front end

| Front end | Components | Rendered on the server | What to change in a new application |
| --- | --- | --- | --- |
| [React](#react) | {% component-count platform="react" /%} | Yes | One line, because the starter comes with React |
| [Svelte](#svelte) | {% component-count platform="svelte" /%} | Yes | Replace React in the starter |
| [Vue](#vue) | {% component-count platform="vue" /%} | No | Replace React in the starter |

Take React when nothing else decides. Take Vue for the components that only Vue has, such as a menu, a toast, an upload or a chart.

## A form in Rust

The three pages below show the same form, and this handler is behind each of them. Laravel checks the fields and sends the messages back to the page:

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

Add `pub mod orders;` to `src/http/handlers/mod.rs`, and the two routes to `src/routes/web.rs`:

```rust
use crate::http::handlers::orders;

route.get("/orders/create", orders::create);
route.post("/orders", orders::store);
```

- **The date pickers** send a day as `2027-01-15`, which Rust reads as a `Date`.
- **A checkbox** in an HTML form sends `on`, or nothing when it is off. Laravel reads `on` as `true`, and `#[serde(default)]` makes the missing field `false`.
- `#[validate(anyone)]` lets everyone send this form. Replace it when only some users may.

## React

Install the components and their styles:

```bash
npm install @ispa-tech/element-react @ispa-tech/element-css
```

Import the stylesheet in `resources/js/app.tsx`, below the one of the application:

```ts
import '../css/app.css';
import '@ispa-tech/element-css/all.css';
```

This is the page:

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

`Form` of Inertia reads the fields by `name`. [React and Next.js](/getting-started/react) has the rest: values, texts, and the styles of single components. The repository has [a small application](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust) with a form, a table and a drawer.

## Replace React in the starter

Do this first when you use Svelte or Vue. Remove the React packages:

```bash
npm uninstall react react-dom @types/react @types/react-dom @vitejs/plugin-react @inertiajs/react
```

Then change these files. The packages in the table come with the next two sections.

| File | Svelte | Vue |
| --- | --- | --- |
| `vite.config.ts`, the plugin | `import { svelte } from '@sveltejs/vite-plugin-svelte'`, and `svelte()` for `react()` | `import vue from '@vitejs/plugin-vue'`, and `vue()` for `react()` |
| `vite.config.ts`, `input` | `resources/js/app.ts` | `resources/js/app.ts` |
| `resources/views/app.html` | No `vite_react_refresh()`, `app.ts` for `app.tsx`, and `.svelte` for the `.tsx` of the page | No `vite_react_refresh()`, `app.ts` for `app.tsx`, and `.vue` for the `.tsx` of the page |
| `tsconfig.json` | No `jsx`, and `*.svelte` for `*.tsx` in `include` | No `jsx`, and `*.vue` for `*.tsx` in `include` |
| `types:check` in `package.json` | `svelte-check --tsconfig ./tsconfig.json` | `vue-tsc --noEmit` |
| `resources/js/app.tsx` | Rename it to `app.ts`, and import from `@inertiajs/svelte` | Rename it to `app.ts`, and write it as [below](#vue) |
| `Welcome.tsx` and `Error.tsx` in `resources/js/pages` | Write them again as `.svelte` | Write them again as `.vue` |

Laravel shows the `Error` page when something goes wrong, such as a 404, so keep one. The repository has every file of both: [with Svelte](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust-svelte) and [with Vue](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust-vue).

## Svelte

```bash
npm install svelte @inertiajs/svelte @sveltejs/vite-plugin-svelte @ispa-tech/element-svelte
npm install --save-dev svelte-check
```

The components bring their own styles, so there is no stylesheet to import. This is the page:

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

[Svelte and SvelteKit](/getting-started/svelte) has the rest: bindings, snippets and texts.

## Vue

```bash
npm install vue @inertiajs/vue3 @vitejs/plugin-vue @ispa-tech/element-vue @ispa-tech/element-tokens @jamescoyle/vue-icon dayjs
npm install --save-dev vue-tsc
```

`@jamescoyle/vue-icon` draws the icons, and the date pickers use `dayjs`. Without the first one the build still passes, but the page stays empty.

The Vue components carry Tailwind classes, and the starter has Tailwind CSS 4 already. Put these lines in `resources/css/app.css`, in place of `@import 'tailwindcss';`:

```css
@import 'tailwindcss';
@import '@ispa-tech/element-tokens';
@import '@ispa-tech/element-tokens/dark-variant.css';
@source '../../node_modules/@ispa-tech/element-vue/dist';
```

Register the components in `resources/js/app.ts`:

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

This is the page. `useForm` holds the values, because the Vue components work with `v-model`:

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

[Vue](/getting-started/vue) has the rest: the options of the plugin, icons and texts.

## Render on the server

With React and Svelte, the HTML of the first page can hold the components before the script runs. Set `INERTIA_SSR=true` in `.env`, then build and start the server of Inertia, next to the one of Laravel:

```bash
npm run build:ssr
npm run ssr
```

- **With Vue**, leave `INERTIA_SSR=false`, as in the starter. The select, the date pickers and the other components that open a panel need a browser to render.
- **Dialogs.** A modal and a drawer are drawn in the browser, so what they contain is not in the HTML of the server.

## Dark mode

Put `data-theme="dark"` on `<html>` in `resources/views/app.html`. The starter gives the page no colours, so give `<body>` those of the tokens:

```html
<body class="bg-(--color-bg) text-(--color-ink) antialiased">
```

See [Theming](/guides/theming) for a page that follows the operating system, and for your own colours.
