---
title: Bắt đầu với Vue
description: Cài adapter Vue 3, các design token và dòng source của Tailwind.
---

Package Vue có đủ mọi component: {% component-count platform="vue" /%}. Package cần Vue 3.5 trở lên và Tailwind CSS 4.2 trở lên. Component được làm cho ứng dụng chạy trên trình duyệt. Việc render trên server, như với Nuxt, không nằm trong phần kiểm tra.

## Cài đặt

```bash
npm install @ispa-tech/element-vue @ispa-tech/element-tokens @jamescoyle/vue-icon dayjs
```

`@jamescoyle/vue-icon` vẽ các icon, còn `dayjs` được ô chọn ngày sử dụng. Nếu thiếu package thứ nhất, lệnh build vẫn chạy xong nhưng trang sẽ trống.

## Thiết lập Tailwind

Các component mang phần định dạng dưới dạng class tiện ích của Tailwind. Vì vậy Tailwind cần quét được package này. Nếu dự án chưa có Tailwind, trước tiên hãy [cài Tailwind bằng plugin cho Vite](https://tailwindcss.com/docs/installation/using-vite). Trong file CSS chính của bạn, thêm:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../node_modules/@ispa-tech/element-vue/dist";
```

Hãy sửa đường dẫn tương đối của dòng `@source` cho đúng với vị trí file CSS của bạn. Dòng này trỏ tới `dist/index.js` và `dist/classes.txt`. File thứ hai liệt kê mọi class Tailwind có trong mã nguồn component. Danh sách này do chính bộ quét của Tailwind tạo ra, nên các class được tạo từ binding và class map cũng không bị sót.

Dòng `dark-variant.css` giúp `dark:` của Tailwind đổi theo theme của trang, như giải thích ở phần [Dark mode](#dark-mode). Nếu dự án đã khai báo variant `dark` riêng, hãy bỏ dòng này.

Package không chèn CSS nào khi chạy.

## Đăng ký plugin

```ts
import { createApp } from 'vue'
import { IspaElement } from '@ispa-tech/element-vue'
import App from './App.vue'
import './style.css'

createApp(App)
  .use(IspaElement, { locale: () => 'en-US' })
  .mount('#app')
```

Plugin đăng ký mọi component với tiền tố `i-`: `<i-button>`, `<i-input>`, `<i-table>`.

### Tùy chọn của plugin

| Tùy chọn | Mục đích |
| --- | --- |
| `locale` | Hàm trả về mã locale hiện tại. Dùng để định dạng số và ngày trong `count`, `stat-tile` và `chart`. |
| `t` | Hàm `(key, fallback) => string` trả về chuỗi mặc định của component. Hãy nối nó với hệ thống i18n của bạn. |
| `icons` | Bảng ánh xạ từ tên icon sang đường dẫn SVG. Package không kèm sẵn bảng icon, nên bạn cần đăng ký các icon mà ứng dụng dùng. |
| `router` | Đặt là `true` để `button` render `RouterLink` cho prop `to`, khi bạn đã cài vue-router. |

Các đường dẫn SVG trong ví dụ này lấy từ `@mdi/js`. Hãy cài package này bằng `npm install @mdi/js`.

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

Props, slot và event của từng component nằm trên trang riêng của component, trong mục [Component](/components). Các ví dụ chạy trực tiếp trên trang đó chính là những file mà cổng kiểm tra chất lượng chạy.

## Tự động import

Để import component theo nhu cầu thay vì đăng ký tất cả, hãy dùng resolver với `unplugin-vue-components`:

```ts
import Components from 'unplugin-vue-components/vite'
// The resolver has its own entry: a Vite config runs in Node, which cannot load the components.
import { IspaElementResolver } from '@ispa-tech/element-vue/resolver'

Components({ resolvers: [IspaElementResolver()] }) // <i-button> and <IButton>
```

## Dark mode

Các token ghi giá trị dark mode dưới `.dark` và `[data-theme="dark"]`. Chỉ cần thêm class hoặc thuộc tính đó vào `<html>`, mọi component sẽ đổi theo.

Một số component, chẳng hạn bảng và tag, còn dùng variant `dark:` của Tailwind. Mặc định variant này theo hệ điều hành, không theo class hay thuộc tính của bạn. Dòng import `@ispa-tech/element-tokens/dark-variant.css` ở phần trên khắc phục điều đó. Nếu thiếu dòng này, khi trang ở chế độ tối mà máy đang dùng giao diện sáng, đường kẻ của bảng vẫn trắng và tag vẫn có màu sáng.

Muốn trang theo cài đặt của hệ điều hành, hãy đặt thuộc tính bằng đoạn script trong trang [Theming](/guides/theming#dark-mode). Nếu trang không có nút đổi theme, bạn có thể bỏ qua script và import `@ispa-tech/element-tokens/system-dark.css` thay cho `dark-variant.css`. Đừng import cả hai file, vì khi đó đường kẻ của bảng và tag vẫn giữ màu sáng lúc hệ điều hành ở chế độ tối.

## Unit test với Vitest

Hãy để Vite xử lý package và component icon mà nó dùng. Nhờ vậy các bài test dùng chung một bản Vue:

```ts
test: { server: { deps: { inline: [/@ispa-tech\/element-/, '@jamescoyle/vue-icon'] } } }
```

## Bước tiếp theo

- [Theming](/guides/theming): ánh xạ bảng màu của bạn vào các token.
- [Lớp expressive](/guides/expressive): bật chuyển động và chiều sâu nhiều hơn.
