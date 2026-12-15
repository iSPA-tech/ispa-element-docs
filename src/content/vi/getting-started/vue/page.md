---
title: Bắt đầu với Vue
description: Cài adapter Vue 3, các design token và dòng source của Tailwind.
---

Adapter Vue cần Vue 3.5 trở lên và Tailwind CSS 4.2 trở lên.

## Cài đặt

```bash
npm install @ispa-tech/element-vue @ispa-tech/element-tokens
```

## Thiết lập Tailwind

Các component mang phần styling dưới dạng class tiện ích của Tailwind, nên Tailwind phải quét package này. Trong file CSS chính của bạn:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

Hãy chỉnh đường dẫn tương đối của dòng `@source` cho khớp vị trí file CSS của bạn. Dòng này bao gồm `dist/index.js` và `dist/classes.txt`. File thứ hai liệt kê mọi class Tailwind có trong mã nguồn component, được trích bằng chính bộ quét của Tailwind, nên các class được tạo từ binding và class map sẽ không bị bỏ sót.

Package không chèn CSS nào vào lúc chạy.

## Đăng ký plugin

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

Plugin đăng ký mọi component với tiền tố `i-`: `<i-button>`, `<i-input>`, `<i-table>`.

### Tùy chọn của plugin

| Tùy chọn | Mục đích |
| --- | --- |
| `locale` | Hàm trả về mã locale hiện tại. Dùng để định dạng số và ngày trong `count`, `stat-tile` và `chart`. |
| `t` | Hàm `(key, fallback) => string` cho các chuỗi mặc định của component. Hãy nối nó với hệ thống i18n của bạn. |
| `icons` | Bảng ánh xạ từ tên icon sang đường dẫn SVG. Package không kèm bảng icon; hãy đăng ký các icon mà ứng dụng của bạn dùng. |
| `router` | Đặt là `true` để render `RouterLink` cho prop `to` của `button` khi đã cài vue-router. |

```ts
import { mdiCheck, mdiHome } from '@mdi/js'

app.use(IspaElement, {
  icons: { check: mdiCheck, home: mdiHome },
})
```

## Dùng một component

```html
<script setup lang="ts">
import { ref } from 'vue'

const saving = ref(false)
</script>

<template>
  <i-button variant="primary" :loading="saving">Save changes</i-button>
</template>
```

Props, slot và event của từng component nằm trên trang của component đó, trong mục [Component](/components). Các ví dụ trực tiếp ở đó chính là những file mà cổng kiểm tra chất lượng chạy.

## Tự động import

Để import component theo nhu cầu thay vì đăng ký toàn bộ, hãy dùng resolver với `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Dark mode

Các token ghi giá trị dark mode dưới `.dark` và `[data-theme="dark"]`. Chỉ cần thêm class hoặc thuộc tính này vào `<html>` là mọi component sẽ theo. Để theo thiết lập của hệ điều hành, hãy import `@ispa-tech/element-tokens/system-dark.css`. Xem [Theming](/guides/theming).

## Unit test với Vitest

Cho Vite xử lý package và component icon mà nó dùng, để các bài test dùng chung một bản Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/, '@jamescoyle/vue-icon'] } } }
```

## Bước tiếp theo

- [Theming](/guides/theming): ánh xạ bảng màu của bạn vào các token.
- [Lớp expressive](/guides/expressive): bật chuyển động và chiều sâu phong phú hơn.
- [Chuyển từ Ant Design Vue](/guides/migrating-from-antd): chuyển một ứng dụng hiện có.
