---
title: Bắt đầu với Laravel Rust
description: Dùng component React, Svelte hoặc Vue trong ứng dụng Laravel viết bằng Rust, với form được kiểm tra dữ liệu bằng Laravel.
---

[Laravel for Rust](https://laravel.com/rust/docs) hiển thị trang qua Inertia, nên các package React, Svelte và Vue dùng được ngay mà không phải chỉnh sửa gì. Thư viện không có package riêng cho Rust. Bạn viết handler bằng Rust, còn trang thì viết bằng một trong ba framework này. Nếu dùng view MiniJinja thì hiện chưa có component.

{% callout title="Laravel for Rust đang là bản beta" %}
Trước bản 1.0, framework và starter có thể thay đổi sau mỗi lần phát hành. Mã trên trang này đã được chạy thử với bản 0.5.0 của [starter](https://github.com/laravel/rust) và bản 2026.12.12 của các package.
{% /callout %}

## Chọn framework cho giao diện

| Framework | Component | Render trên server | Cần thay đổi gì trong ứng dụng mới |
| --- | --- | --- | --- |
| [React](#react) | {% component-count platform="react" /%} | Có | Thêm một dòng, vì starter có sẵn React |
| [Svelte](#svelte) | {% component-count platform="svelte" /%} | Có | Thay React trong starter |
| [Vue](#vue) | {% component-count platform="vue" /%} | Không | Thay React trong starter |

Nếu chưa có lý do để chọn framework nào, bạn hãy dùng React. Chọn Vue khi cần những component chỉ có ở bản Vue, như menu, toast, upload hoặc chart.

## Một form viết bằng Rust

Ba trang ở các mục sau có cùng một form và dùng chung handler dưới đây. Laravel kiểm tra dữ liệu rồi gửi thông báo lỗi về trang:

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

Thêm `pub mod orders;` vào `src/http/handlers/mod.rs`, rồi thêm hai route vào `src/routes/web.rs`:

```rust
use crate::http::handlers::orders;

route.get("/orders/create", orders::create);
route.post("/orders", orders::store);
```

- **Ô chọn ngày** gửi ngày ở dạng `2027-01-15`, và Rust đọc thành kiểu `Date`.
- **Checkbox** trong form HTML gửi `on` khi được chọn và không gửi gì khi bỏ chọn. Laravel đọc `on` thành `true`, còn khi thiếu trường này, `#[serde(default)]` gán giá trị `false`.
- `#[validate(anyone)]` cho phép mọi người gửi form này. Nếu chỉ một số người dùng được phép gửi, bạn cần thay dòng này.

## React

Cài component và phần CSS:

```bash
npm install @ispa-tech/element-react @ispa-tech/element-css
```

Import file CSS trong `resources/js/app.tsx`, ngay dưới file CSS của ứng dụng:

```ts
import '../css/app.css';
import '@ispa-tech/element-css/all.css';
```

Đây là trang chứa form:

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

`Form` của Inertia đọc các ô nhập theo `name`. Những nội dung còn lại, gồm giá trị, các dòng chữ trên giao diện và cách chỉ nạp CSS của từng component, có ở trang [React và Next.js](/getting-started/react). Bạn cũng có thể tham khảo [một ứng dụng nhỏ](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust) trong repository, có form, table và drawer.

## Thay React trong starter

Nếu dùng Svelte hoặc Vue, bạn làm bước này trước. Đầu tiên, gỡ các package React:

```bash
npm uninstall react react-dom @types/react @types/react-dom @vitejs/plugin-react @inertiajs/react
```

Sau đó sửa các file dưới đây. Những package nhắc đến trong bảng sẽ được cài ở hai mục tiếp theo.

| File | Svelte | Vue |
| --- | --- | --- |
| `vite.config.ts`, phần plugin | `import { svelte } from '@sveltejs/vite-plugin-svelte'`, và `svelte()` thay cho `react()` | `import vue from '@vitejs/plugin-vue'`, và `vue()` thay cho `react()` |
| `vite.config.ts`, `input` | `resources/js/app.ts` | `resources/js/app.ts` |
| `resources/views/app.html` | Bỏ `vite_react_refresh()`, đổi `app.tsx` thành `app.ts` và đổi đuôi `.tsx` của trang thành `.svelte` | Bỏ `vite_react_refresh()`, đổi `app.tsx` thành `app.ts` và đổi đuôi `.tsx` của trang thành `.vue` |
| `tsconfig.json` | Bỏ `jsx`, và trong `include` đổi `*.tsx` thành `*.svelte` | Bỏ `jsx`, và trong `include` đổi `*.tsx` thành `*.vue` |
| `types:check` trong `package.json` | `svelte-check --tsconfig ./tsconfig.json` | `vue-tsc --noEmit` |
| `resources/js/app.tsx` | Đổi tên thành `app.ts` và import từ `@inertiajs/svelte` | Đổi tên thành `app.ts` và viết như ở [mục Vue](#vue) |
| `Welcome.tsx` và `Error.tsx` trong `resources/js/pages` | Viết lại thành file `.svelte` | Viết lại thành file `.vue` |

Laravel hiển thị trang `Error` khi có lỗi, chẳng hạn lỗi 404, nên ứng dụng cần giữ trang này. Bạn có thể xem đủ các file của cả hai cách trong repository: [với Svelte](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust-svelte) và [với Vue](https://github.com/iSPA-tech/ispa-element/tree/main/examples/laravel-rust-vue).

## Svelte

```bash
npm install svelte @inertiajs/svelte @sveltejs/vite-plugin-svelte @ispa-tech/element-svelte
npm install --save-dev svelte-check
```

Mỗi component đã mang theo CSS của nó, nên bạn không phải import file CSS nào. Đây là trang chứa form:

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

Trang [Svelte và SvelteKit](/getting-started/svelte) hướng dẫn tiếp về binding, snippet và các dòng chữ trên giao diện.

## Vue

```bash
npm install vue @inertiajs/vue3 @vitejs/plugin-vue @ispa-tech/element-vue @ispa-tech/element-tokens dayjs
npm install --save-dev vue-tsc
```

Bạn cần cài `dayjs` vì các ô chọn ngày dùng thư viện này.

Component Vue được viết bằng class Tailwind, và starter đã có sẵn Tailwind CSS 4. Trong `resources/css/app.css`, bạn thay dòng `@import 'tailwindcss';` bằng các dòng sau:

```css
@import 'tailwindcss';
@import '@ispa-tech/element-tokens';
@import '@ispa-tech/element-tokens/dark-variant.css';
@source '../../node_modules/@ispa-tech/element-vue/dist';
```

Đăng ký component trong `resources/js/app.ts`:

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

Đây là trang chứa form. Vì component Vue làm việc với `v-model`, các giá trị được giữ trong `useForm`:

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

Trang [Vue](/getting-started/vue) hướng dẫn tiếp về tùy chọn của plugin, icon và các dòng chữ trên giao diện.

## Render trên server

Với React và Svelte, HTML của trang đầu tiên có thể chứa sẵn component trước khi script chạy. Để bật, bạn đặt `INERTIA_SSR=true` trong `.env`, rồi build và khởi động server của Inertia song song với server của Laravel:

```bash
npm run build:ssr
npm run ssr
```

- **Với Vue**, hãy giữ `INERTIA_SSR=false` như trong starter, vì chưa ai chạy thử Vue trong starter này với chế độ render trên server.
- **Hộp thoại.** Modal và drawer chỉ được tạo trên trình duyệt, nên nội dung bên trong không có trong HTML do server trả về.

## Chế độ tối

Đặt `data-theme="dark"` trên thẻ `<html>` trong `resources/views/app.html`. Starter không đặt màu cho trang, nên bạn cần gán màu của token cho `<body>`:

```html
<body class="bg-(--color-bg) text-(--color-ink) antialiased">
```

Nếu muốn trang đổi theo hệ điều hành hoặc dùng màu riêng, bạn xem trang [Theming](/guides/theming).
