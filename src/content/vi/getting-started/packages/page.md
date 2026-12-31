---
title: Chọn package
description: Cách chọn package iSPA Element hợp với dự án, yêu cầu cài đặt và số component của từng package.
---

Các package dùng chung một bộ token, contract (bản mô tả cách hoạt động) và công thức kiểu dáng. Nhờ vậy, trên mọi nền tảng web, một button trông giống nhau, dùng cùng các phím và có cùng thuộc tính ARIA. Trong ứng dụng điện thoại, button vẫn giữ hình dáng đó, còn thao tác chạm và tên mà trình đọc màn hình đọc lên thì theo quy ước của điện thoại. Các package chỉ khác nhau ở cách cài đặt và số component có sẵn.

## Nên chọn package nào

Hãy chọn package của framework bạn đang dùng. Còn nếu bắt đầu một dự án mới, bạn có thể chọn như sau:

- **Laravel tạo HTML cho từng trang:** dùng Blade. **Laravel hoặc server khác chỉ trả về JSON:** dùng Vue hoặc React.
- **Ứng dụng quản trị có nhiều loại màn hình:** dùng Vue, vì đây là package duy nhất có đủ mọi component.
- **Trang không có bước build,** chẳng hạn một website PHP hoặc một trang báo cáo: dùng HTML thuần.

Nếu muốn có ngay một ứng dụng chạy được, hãy chép một [starter kit](/starters). Còn nếu muốn học từng bước, bạn có thể tự làm trang danh sách đầu tiên với [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react), [Laravel Blade](/guides/first-crud-blade) hoặc [HTML thuần](/guides/first-crud-html).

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

Các phiên bản trong bảng là mức thấp nhất. Phần logic dùng chung nằm trong `@ispa-tech/element-core` và được cài tự động theo các package npm.

## Nội dung của từng package

| Package | Mục đích |
| --- | --- |
| `@ispa-tech/element-vue` | Plugin Vue 3, resolver tự động import và các component. |
| `ispa-tech/element-blade` | Package Composer chứa các component Blade cho Laravel. |
| `@ispa-tech/element-alpine` | Plugin Alpine.js 3 xử lý thao tác cho các component Blade, kèm hai directive reveal và count. |
| `@ispa-tech/element-react` | Component cho React và cho App Router của Next.js. |
| `@ispa-tech/element-html` | Một file CSS và một file script cho trang không dùng framework. |
| `@ispa-tech/element-astro` | Component cho Astro. |
| `@ispa-tech/element-svelte` | Component cho Svelte 5 và SvelteKit. |
| `@ispa-tech/element-react-native` | Component cho ứng dụng React Native trên Android và iOS. |
| `ispa_element` | Bộ widget Flutter, đăng trên pub.dev. |
| `@ispa-tech/element-css` | CSS đã biên dịch sẵn, cho trang không dùng Tailwind. |
| `@ispa-tech/element-tokens` | Design token `@theme` cho Tailwind CSS 4: màu có giá trị sáng và tối, màu trạng thái, màu biểu đồ, chuyển động. Chỉ có CSS. |
| `@ispa-tech/element-contracts` | Các contract (trạng thái, bàn phím, ARIA, chuyển động), được kiểm tra theo JSON Schema. Trang của từng component được sinh ra từ các contract này. |
| `@ispa-tech/element-core` | Logic TypeScript không phụ thuộc framework, dùng chung cho các package. |
| `@ispa-tech/element-codemod` | Tìm các component Ant Design Vue trong dự án và viết lại thành iSPA Element. |
| [Theme app extension](/getting-started/shopify) | 26 block cho theme Shopify. |
| [Widget Mendix](/getting-started/mendix) | Pluggable widget cho web app Mendix. |

## Kiểm tra component trước khi chọn

Chỉ bản Vue có đủ mọi component. Các package không cần Tailwind có những component mà phần lớn các trang đều dùng, gồm button, form, ô chọn ngày, table, hộp thoại, tab, trạng thái và tiến độ, nhưng chưa có menu, dropdown, upload hay chart. Toast có trong Vue, Blade, React, React Native và Flutter. Package HTML chỉ có phần CSS của toast, còn vài dòng script đi kèm thì bạn xem trong [bài hướng dẫn với HTML thuần](/guides/first-crud-html#5-viet-script).

Trong mục [Component](/components), trang của mỗi component ghi các nền tảng hỗ trợ ngay dưới tiêu đề và hiển thị ví dụ theo nền tảng bạn chọn.

## Có hoặc không có Tailwind CSS

Component Vue và Blade dùng các class utility của Tailwind, nên CSS được tạo ra khi bạn build dự án. Các package web còn lại đi kèm CSS đã biên dịch sẵn, với tên class bắt đầu bằng `ispa-`. Trang dùng những package này không cần Tailwind hay CSS reset, và phần CSS đó không ảnh hưởng đến bất cứ thứ gì bên ngoài component.

Dự án có Tailwind vẫn dùng được các package có CSS đã biên dịch sẵn, nhưng cần lưu ý một điểm. Tailwind 4 đặt các utility trong một cascade layer, mà quy tắc nằm ngoài layer luôn được ưu tiên hơn. Vì vậy, utility không ghi đè được những gì component đã tự đặt, chẳng hạn độ bo góc của button. Muốn ghi đè, bạn thêm dấu chấm than vào utility đó:

```tsx
<IButton className="mt-4">The margin works, because the button sets none</IButton>
<IButton className="rounded-full!">The radius needs the exclamation mark</IButton>
```

Trong ví dụ trên, `mt-4` có tác dụng ngay vì button không tự đặt margin, còn độ bo góc thì phải có dấu chấm than. Với màu sắc, bạn nên đổi giá trị các [token](/guides/theming) thay vì thêm từng class.

Package React Native và Flutter hoàn toàn không dùng CSS mà lấy màu từ một object theme.

## Thêm vào dự án có sẵn

Bạn không phải viết lại phần nào cả. Component của iSPA Element dùng được song song với những component hiện có, nên bạn có thể chuyển đổi dần từng trang.

1. **Kiểm tra phiên bản Tailwind CSS.** Vue và Blade cần bản 4.2. Nếu đang dùng bản 3, bạn hãy [nâng cấp Tailwind trước](https://tailwindcss.com/docs/upgrade-guide) hoặc chọn một package có CSS đã biên dịch sẵn.
2. **Bảo vệ các trang hiện có.** CSS của bạn có thể làm component đổi kiểu dáng, còn `@import "tailwindcss"` lại xóa kiểu mặc định của tiêu đề, danh sách và button trên các trang cũ. [Phần tiếp theo](#du-an-co-css-rieng) hướng dẫn cách tách riêng hai bên.
3. **Cài đặt và thiết lập** theo hướng dẫn cho framework của bạn, rồi đặt thử một button lên một trang. Nếu button hiện đúng màu thì bạn đã thiết lập đúng.
4. **Chọn nơi quyết định theme.** Component chuyển sang giao diện tối khi `<html>` có `class="dark"` hoặc `data-theme="dark"`. Nếu dự án đã có dark mode, hãy để phần mã đó đặt một trong hai giá trị này. Nếu dự án đã tự khai báo variant `dark`, hãy bỏ `dark-variant.css`.
5. **Đặt màu của bạn** qua các [token](/guides/theming) để phần cũ và phần mới trông giống nhau.

Với dự án đang dùng Ant Design Vue, `@ispa-tech/element-codemod` sẽ liệt kê các component có trong dự án và tự viết lại nhiều component trong số đó. Cách dùng có trong [readme](https://github.com/iSPA-tech/ispa-element/tree/main/packages/codemod#readme) của package (tiếng Anh).

### Dự án có CSS riêng

Có hai vấn đề dễ bị bỏ sót vì cả lúc build lẫn khi mở trên trình duyệt đều không có cảnh báo nào:

- **CSS bạn viết cho thẻ HTML ảnh hưởng đến component.** Những quy tắc như `button { … }`, `input { … }` hoặc `table { … }` nằm ngoài cascade layer được ưu tiên hơn class của component, nên nút xóa có thể mang màu thương hiệu của bạn, còn ô nhập thì có hai đường viền.
- **Các dòng thiết lập ảnh hưởng đến trang của bạn.** `@import "tailwindcss"` xóa kiểu mặc định của tiêu đề, danh sách, button và ô nhập, còn `@ispa-tech/element-tokens` đặt viền focus cho mọi phần tử. Các package có CSS đã biên dịch sẵn không xóa kiểu mặc định như vậy.

Cách xử lý là đưa các quy tắc bạn đang viết cho thẻ HTML vào trong một class bao ngoài, đồng thời khôi phục kiểu mặc định ở đó. Nếu các trang cũ đã dùng utility của Tailwind, bạn phải bỏ dòng có `all: revert`, vì dòng này vô hiệu hóa luôn các utility và làm vỡ bố cục trang.

```css
/* after the setup lines */
:where(.old-pages) {
  /* What the reset of Tailwind took away. */
  :where(:not(svg, svg *, img, video, canvas, iframe)) { all: revert; }

  /* Your rules for bare elements, moved in here unchanged. */
  * { box-sizing: border-box; }
  h2 { font-size: 1.3rem; }
  button { background: #a8326b; color: white; border-radius: 999px; }
}
```

Sau đó, bạn đặt `class="old-pages"` lên những phần không dùng component của iSPA Element, tức là phần đầu trang cũ và thẻ `<main>` của các trang cũ. Các trang mới không dùng class này. Quy tắc cho `html`, `body` và các class của riêng bạn vẫn để bên ngoài như trước.

- Đừng đặt class này lên `<body>`. Hộp thoại, câu hỏi xác nhận và thông báo được chèn vào cuối `<body>`, nên nếu làm vậy, các quy tắc cũ sẽ lại ảnh hưởng đến chúng.
- Hãy chụp ảnh từng trang cũ trước và sau khi thay đổi để so sánh. Trong một dự án thử có ba trang, 28 ảnh chụp ở giao diện sáng và tối, với chiều rộng 390 và 1280 px, đều giống hệt nhau.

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

Các bảng trên trang component dùng tên trong contract. Khi viết mã, mỗi nền tảng có cách viết riêng:

| Mục | Vue | Blade | React | Svelte | Astro và HTML thuần |
| --- | --- | --- | --- | --- | --- |
| Giá trị | `v-model` | `model-value`, `x-model` | `value` và `onChange` | `bind:value` | Giá trị của ô nhập gốc |
| Mở modal | `v-model` | `$dispatch('ispa-dialog-open', { id })` | `open` và `onClose` | `bind:open` | Button có `commandfor`, hoặc `showModal()` |
| Event | `@change` | `@change` | `onChange` | `onchange` | `addEventListener` |
| Nội dung có markup | Slot | Slot | Một prop, như `title` hoặc `footer` | Snippet | Slot trong Astro, markup của bạn trong HTML |
| Đổi chữ hiển thị | `t` của plugin | File ngôn ngữ của Laravel | `IspaProvider` | `setTexts` | `data-ispa-texts` |

Với hai package cho ứng dụng điện thoại, cách viết như sau:

| Mục | React Native | Flutter |
| --- | --- | --- |
| Giá trị | `value` và `onChange` | `value` và `onChanged` |
| Mở modal | `open` và `onClose` | `IModal.show` hoặc `IModal.confirm` |
| Event | `onPress`, `onChange` | `onPressed`, `onChanged` |
| Nội dung của bạn | Một prop, như `title` hoặc `footer` | Một widget ở `child`, `title` hoặc `footer` |
| Đổi chữ hiển thị | `t` của `IspaProvider` | `t` của `IspaTheme` |

## Phiên bản

Các package npm, package Blade và package Flutter có cùng số phiên bản, gồm năm, tháng và thứ tự bản phát hành trong tháng, ví dụ `2026.12.28`. Khi cập nhật, hãy cập nhật tất cả cùng lúc. `@ispa-tech/element-react` cần `@ispa-tech/element-css` có đúng số phiên bản của nó, nên nếu hai phiên bản trong dự án lệch nhau, npm sẽ dừng và báo lỗi `ERESOLVE`. Để tránh lỗi này, hãy cài cả hai trong một lệnh:

```bash
npm install --save-exact @ispa-tech/element-react@latest @ispa-tech/element-css@latest
```

Với ứng dụng, bạn nên cài cố định một phiên bản và commit lockfile. Số phiên bản không theo semantic version mà gồm năm, tháng và số thứ tự, như `2026.12.28`. Vì vậy, khoảng `^` sẽ nhận mọi bản phát hành sau đó trong cùng năm, kể cả bản có thay đổi cách hoạt động, nhưng không nhận bản nào của năm sau. Tùy chọn `--save-exact` ghi số phiên bản không kèm khoảng. Với Composer, bạn ghi rõ số trong lệnh, ví dụ `composer require ispa-tech/element-blade:<version>`.

Package Flutter được cập nhật bằng `flutter pub upgrade ispa_element`. Extension cho Shopify mang số của bản phát hành đi kèm, còn widget Mendix có số phiên bản riêng.

## Trình duyệt

Mục này chỉ nói về các package web. Các package có CSS đã biên dịch sẵn chạy trên Chrome 114, Firefox 128 và Safari 17 trở lên, còn package Vue và Blade cần tối thiểu [các trình duyệt mà Tailwind CSS 4 hỗ trợ](https://tailwindcss.com/docs/compatibility). Vì phần lớn bài kiểm tra chỉ chạy trên Chromium, bạn nên mở thử những trang quan trọng trên Safari và Firefox trước khi đưa lên mạng. Trang [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support) ghi rõ phần nào đã được kiểm thử trên trình duyệt nào.
