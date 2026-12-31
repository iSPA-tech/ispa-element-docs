---
title: Chọn package
description: Package iSPA Element nào hợp với dự án của bạn, cần những gì và có những gì.
---

Các package dùng chung một bộ token, contract mô tả hành vi và công thức kiểu dáng. Nhờ vậy, một button trông giống nhau, có cùng thao tác bàn phím và cùng thuộc tính ARIA trên mọi nền tảng web. Trong ứng dụng điện thoại, button có cùng hình dáng, còn cách chạm và tên cho trình đọc màn hình theo điện thoại. Các package khác nhau ở cách cài đặt và số component có sẵn.

## Theo dự án

| Dự án của bạn | Package | Yêu cầu | Component |
| --- | --- | --- | --- |
| [Vue](/getting-started/vue) | `@ispa-tech/element-vue` | Vue 3.5, Tailwind CSS 4.2 | {% component-count platform="vue" /%} |
| [Laravel Blade](/getting-started/blade) | `ispa-tech/element-blade` và `@ispa-tech/element-alpine` | PHP 8.3 có `ext-intl`, Laravel 12 hoặc 13, Alpine.js 3.13, Tailwind CSS 4.2 | {% component-count platform="blade" /%} |
| [Laravel Rust](/getting-started/laravel-rust) | Package React, Svelte hoặc Vue | Laravel for Rust, đã dùng thử với starter 0.5.0 | Theo package bạn chọn |
| [React, Next.js](/getting-started/react) | `@ispa-tech/element-react` và `@ispa-tech/element-css` | React 18 | {% component-count platform="react" /%} |
| [Trang không dùng framework](/getting-started/html) | `@ispa-tech/element-html` | Không cần gì thêm | {% component-count platform="html" /%} |
| [Astro](/getting-started/astro) | `@ispa-tech/element-astro` | Astro 5 | {% component-count platform="astro" /%} |
| [Svelte, SvelteKit](/getting-started/svelte) | `@ispa-tech/element-svelte` | Svelte 5.57 | {% component-count platform="svelte" /%} |
| [Theme Shopify](/getting-started/shopify) | Theme app extension, tải ở mục releases trên GitHub | Một app Shopify, theme Online Store 2.0 | 26 block |
| [App Mendix](/getting-started/mendix) | Widget, nằm ở repository riêng | Studio Pro, đã dùng thử trên bản 11.11 | {% component-count platform="mendix" /%} widget |
| [Ứng dụng React Native](/getting-started/react-native) | `@ispa-tech/element-react-native` | React Native 0.81, React 19 | {% component-count platform="react-native" /%} |
| [Ứng dụng Flutter](/getting-started/flutter) | `ispa_element`, trên pub.dev | Flutter 3.44 | {% component-count platform="flutter" /%} |
| [Markup tự viết, không có Tailwind](/getting-started/css) | `@ispa-tech/element-css` | Không cần gì thêm | Chỉ có kiểu dáng |
| [Component tự viết, có Tailwind](/getting-started/tokens) | `@ispa-tech/element-tokens` | Tailwind CSS 4.2 | Chỉ có token |

Các phiên bản trong bảng là mức thấp nhất. `@ispa-tech/element-core` chứa phần logic dùng chung và được cài tự động theo các package npm.

## Nội dung của từng package

| Package | Mục đích |
| --- | --- |
| `@ispa-tech/element-vue` | Plugin Vue 3, resolver tự động import và các component. |
| `ispa-tech/element-blade` | Package Composer chứa các component Blade cho Laravel. |
| `@ispa-tech/element-alpine` | Plugin Alpine.js 3: hành vi của các component Blade, cùng các directive reveal và count. |
| `@ispa-tech/element-react` | Component cho React và cho App Router của Next.js. |
| `@ispa-tech/element-html` | Một file CSS và một file script cho trang không dùng framework. |
| `@ispa-tech/element-astro` | Component cho Astro. |
| `@ispa-tech/element-svelte` | Component cho Svelte 5 và SvelteKit. |
| `@ispa-tech/element-react-native` | Component cho ứng dụng React Native trên Android và iOS. |
| `ispa_element` | Bộ widget Flutter, đăng trên pub.dev. |
| `@ispa-tech/element-css` | Kiểu dáng dưới dạng CSS dựng sẵn, cho trang không có Tailwind. |
| `@ispa-tech/element-tokens` | Design token `@theme` cho Tailwind CSS 4: màu có giá trị sáng và tối, màu trạng thái, màu biểu đồ, chuyển động. Chỉ có CSS. |
| `@ispa-tech/element-contracts` | Các contract (trạng thái, bàn phím, ARIA, chuyển động), được kiểm tra theo JSON Schema. Trang của từng component được sinh ra từ các contract này. |
| `@ispa-tech/element-core` | Logic TypeScript không phụ thuộc framework, dùng chung cho các package. |
| `@ispa-tech/element-codemod` | Tìm các component Ant Design Vue trong dự án và viết lại thành iSPA Element. |
| [Theme app extension](/getting-started/shopify) | 26 block cho theme Shopify. |
| [Widget Mendix](/getting-started/mendix) | Pluggable widget cho web app Mendix. |

## Kiểm tra component trước khi chọn

Chỉ bản Vue có đủ mọi component. Các package không cần Tailwind có những component mà phần lớn trang đều dùng: button, form, ô chọn ngày, table, hộp thoại, tab, trạng thái và tiến độ. Các package này chưa có menu, dropdown, upload hay chart. Toast có trong Vue, Blade, React, HTML thuần, React Native và Flutter.

Mỗi trang trong mục [Component](/components) ghi các nền tảng có component đó ngay dưới tiêu đề, và hiện ví dụ theo nền tảng bạn chọn.

## Có hoặc không có Tailwind CSS

Component Vue và Blade viết kiểu dáng bằng class utility của Tailwind, và chính bản build của bạn tạo ra CSS. Các package web còn lại có sẵn CSS đã dựng, với tên class bắt đầu bằng `ispa-`. Trang dùng chúng không cần Tailwind, không cần CSS reset, và phần CSS này không thay đổi gì bên ngoài component.

Dự án có Tailwind vẫn dùng được các package có CSS dựng sẵn, với một điểm cần biết. Tailwind 4 đặt các utility trong một cascade layer, mà quy tắc nằm ngoài layer luôn được ưu tiên hơn. Vì vậy một utility không đổi được những gì component đã tự đặt, chẳng hạn độ bo góc của button. Hãy thêm dấu chấm than cho utility đó:

```tsx
<IButton className="mt-4">The margin works, because the button sets none</IButton>
<IButton className="rounded-full!">The radius needs the exclamation mark</IButton>
```

Trong ví dụ trên, `mt-4` có tác dụng ngay vì button không tự đặt margin, còn độ bo góc thì cần dấu chấm than. Với màu sắc, hãy đặt lại [token](/guides/theming) thay vì thêm từng class.

Package React Native và Flutter hoàn toàn không có CSS. Màu của hai package này lấy từ một object theme.

## Cùng một button trên từng nền tảng

**Vue**

```html
<i-button variant="primary" @click="save">Save</i-button>
```

**Blade**

```html
<x-ispa::button variant="primary" @click="save">Save</x-ispa::button>
```

**React**

```tsx
<IButton variant="primary" onClick={save}>Save</IButton>
```

**Astro**

```html
<IButton variant="primary" id="save">Save</IButton>
```

**Svelte**

```html
<IButton variant="primary" onclick={save}>Save</IButton>
```

**HTML thuần**

```html
<button type="button" class="ispa-button ispa-button--primary ispa-button--base" id="save">Save</button>
```

**React Native**

```tsx
<IButton variant="primary" onPress={save}>Save</IButton>
```

**Flutter**

```dart
IButton(variant: IButtonVariant.primary, onPressed: save, child: const Text('Save'))
```

## Giá trị, event và nội dung

Bảng trên trang component dùng tên trong contract. Mỗi nền tảng viết như sau:

| | Vue | Blade | React | Svelte | Astro và HTML thuần |
| --- | --- | --- | --- | --- | --- |
| Giá trị | `v-model` | `model-value`, `x-model` | `value` và `onChange` | `bind:value` | Giá trị của ô nhập gốc |
| Mở modal | `v-model` | `$dispatch('ispa-dialog-open', { id })` | `open` và `onClose` | `bind:open` | Button có `commandfor`, hoặc `showModal()` |
| Event | `@change` | `@change` | `onChange` | `onchange` | `addEventListener` |
| Nội dung có markup | Slot | Slot | Một prop, như `title` hoặc `footer` | Snippet | Slot trong Astro, markup của bạn trong HTML |
| Đổi chữ hiển thị | `t` của plugin | File ngôn ngữ của Laravel | `IspaProvider` | `setTexts` | `data-ispa-texts` |

Hai package cho ứng dụng điện thoại viết như sau:

| | React Native | Flutter |
| --- | --- | --- |
| Giá trị | `value` và `onChange` | `value` và `onChanged` |
| Mở modal | `open` và `onClose` | `IModal.show` hoặc `IModal.confirm` |
| Event | `onPress`, `onChange` | `onPressed`, `onChanged` |
| Nội dung của bạn | Một prop, như `title` hoặc `footer` | Một widget ở `child`, `title` hoặc `footer` |
| Đổi chữ hiển thị | `t` của `IspaProvider` | `t` của `IspaTheme` |

## Phiên bản

Các package npm, package Blade và package Flutter có cùng số phiên bản, gồm năm, tháng và thứ tự bản phát hành trong tháng, ví dụ `2026.12.25`. Hãy cập nhật chúng cùng lúc. `@ispa-tech/element-react` cần đúng phiên bản `@ispa-tech/element-css` trùng với nó. Nếu hai phiên bản trong dự án lệch nhau, npm dừng và báo lỗi `ERESOLVE`. Hãy ghi cả hai trong một lệnh:

```bash
npm install --save-exact @ispa-tech/element-react@latest @ispa-tech/element-css@latest
```

Ứng dụng nên ghim đúng một phiên bản và commit lockfile. Số phiên bản được đặt theo ngày tháng, không phải semantic version: khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, kể cả bản có thay đổi hành vi, và không nhận bản nào của năm sau. `--save-exact` ghi số phiên bản không kèm khoảng; với Composer, hãy ghi rõ số trong lệnh, ví dụ `composer require ispa-tech/element-blade:<version>`.

Package Flutter được cập nhật bằng `flutter pub upgrade ispa_element`. Extension cho Shopify mang số của bản phát hành chứa nó. Widget Mendix có số phiên bản riêng.

## Trình duyệt

Mục này dành cho các package web. Các package có CSS dựng sẵn chạy trên Chrome 114, Firefox 128 và Safari 17 trở lên. Package Vue và Blade cần tối thiểu [các trình duyệt mà Tailwind CSS 4 hỗ trợ](https://tailwindcss.com/docs/compatibility). Các bài kiểm tra của một bản phát hành chạy trên Chromium. Với những trang quan trọng, bạn nên mở thử trên Safari và Firefox trước khi đăng.
