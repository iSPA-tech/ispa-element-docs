---
title: Dùng trong dự án có CSS riêng
description: Những gì xảy ra khi dùng cùng CSS của bạn, Bootstrap, phiên bản Tailwind khác, chế độ tối, Content Security Policy hoặc trang được render trên server, và cách xử lý từng trường hợp.
---

Mỗi phần dưới đây nêu hiện tượng bạn gặp, nguyên nhân và cách xử lý đã dùng được. Các con số được đo trên những trang thử nhỏ với bản 2026.12.27, trong Chromium. Phép đo so sánh computed style và kích thước của mọi phần tử khi có và khi không có xung đột.

Các package chia thành hai nhóm có cách hoạt động khác nhau:

| Package | CSS của package | Khi có thêm CSS khác |
| --- | --- | --- |
| Vue, Blade | Utility của Tailwind, do bước build của bạn tạo ra và nằm trong một cascade layer | Rule của bạn nằm ngoài layer được ưu tiên hơn |
| React, HTML thuần, Svelte, Astro, `element-css` | File đã biên dịch sẵn, có tên class bắt đầu bằng `ispa-` và không nằm trong layer nào | Rule cho thẻ HTML, chẳng hạn `button { … }`, có độ ưu tiên thấp hơn |

Nếu dự án có nhiều CSS cũ, nhóm thứ hai dễ dùng hơn. Với Laravel, trang [Thêm vào dự án Laravel có sẵn](/guides/existing-laravel) hướng dẫn từng bước.

## Phiên bản Tailwind

| Dự án của bạn | Package dùng được |
| --- | --- |
| Tailwind CSS 4.2 trở lên | Mọi package |
| Tailwind CSS 3 | React, HTML thuần và `element-css`, nạp theo cách bên dưới. Svelte và Astro chưa được thử. Vue và Blade chỉ dùng được sau khi [nâng cấp](https://tailwindcss.com/docs/upgrade-guide) |
| Không có Tailwind | Các package đã biên dịch sẵn. Với Vue và Blade, bạn phải cài thêm Tailwind, và phần reset của Tailwind làm thay đổi các trang hiện có |

**Với Tailwind 3,** bạn import file CSS của thư viện sau file CSS của mình. Từ bản 2026.12.28, các file đã biên dịch sẵn build được với Tailwind 3:

```bash
npm install --save-exact @ispa-tech/element-html@2026.12.28
```

```js
import '../css/app.css'
import '@ispa-tech/element-html/element.css'
import '@ispa-tech/element-html'
```

Nếu đặt ngược lại, các đường kẻ giữa những dòng trong bảng sẽ biến mất. Đừng cài `@ispa-tech/element-tokens`, vì package này cần Tailwind 4 và `npm install` sẽ dừng với lỗi `ERESOLVE`.

**Với các bản trước đó, build bị dừng** với thông báo "`@layer base` is used but no matching `@tailwind base` directive is present". Bạn hãy cập nhật package, hoặc chép file CSS vào thư mục public rồi nạp bằng thẻ `<link>`.

### Plugin @tailwindcss/forms

Plugin này đặt kiểu dáng cho mọi ô nhập trên trang.

| Package | Hiện tượng | Cách xử lý |
| --- | --- | --- |
| React, HTML thuần và các package đã biên dịch sẵn khác | Checkbox đã chọn có màu tối chứ không theo màu của bạn | Nạp plugin với `strategy: 'class'`. Khi đó, các ô nhập của riêng bạn phải dùng class của plugin, chẳng hạn `form-input` |
| Blade trước bản 2026.12.28 | Select có hai mũi tên, ô nhập đang focus có thêm một viền thứ hai, hoặc checkbox và radio không có viền focus | Cập nhật package |

Với Tailwind 3, tùy chọn này nằm trong `tailwind.config.js`: `plugins: [forms({ strategy: 'class' })]`. Sau khi thêm, các ô nhập của package HTML thuần trông giống hệt như khi không có plugin.

## Thứ tự của CSS

**Vue và Blade.** Tailwind đứng đầu, sau đó đến token, rồi mới đến `@theme` của bạn:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";

@theme static {
  --color-primary: #1e3a8a;
}
```

Nếu `@theme` của bạn đứng trước token, giá trị của token sẽ được ưu tiên. Khi đó, button của bạn chuyển sang màu xanh lơ, và mọi chỗ dùng `bg-primary` trên các trang cũ cũng vậy. Các dòng `@source` có trong hướng dẫn cho [Vue](/getting-started/vue#thiet-lap-tailwind) và [Blade](/getting-started/blade#thiet-lap-tailwind).

**Các package đã biên dịch sẵn.** Với rule cho thẻ HTML và với Bootstrap, thứ tự nạp không làm component thay đổi. Riêng Tailwind CSS 3 là ngoại lệ: file CSS của thư viện phải đứng cuối, xem phần [Phiên bản Tailwind](#phien-ban-tailwind). Màu của bạn trong `:root { … }` được ưu tiên dù đặt trước hay sau, nhưng nếu nằm trong một layer thì không, xem trang [Theming](/guides/theming#anh-xa-bang-mau-khi-khong-co-tailwind-css).

## Rule cho thẻ HTML không có class

**Hiện tượng:** button mang màu cũ của bạn, ô nhập có hai đường viền, hoặc bảng có những đường kẻ mà component không có.

**Vue và Blade.** Rule của bạn nằm ngoài layer nên được ưu tiên. Với bốn rule cho `button`, `input`, `table` và `th, td`, có 98 trong 270 phần tử của một trang Blade bị thay đổi. Dưới đây là các cách đã thử:

| Vị trí đặt rule của bạn | Số phần tử của component bị thay đổi |
| --- | --- |
| Ngoài layer, như ban đầu | 98 trong 270 |
| Trong `@layer base` | 43 trong 270. Utility chỉ được ưu tiên ở những thuộc tính mà component có đặt giá trị |
| Trong khối bao ngoài `:where(.old-pages) { … }` | 0 trong 270 |

Vì vậy, bạn hãy dùng khối bao ngoài. Đoạn mã có trong phần [Dự án có CSS riêng](/getting-started/packages#du-an-co-css-rieng), còn với dự án đã dùng Tailwind thì xem [bước 3 của hướng dẫn cho Laravel](/guides/existing-laravel#rule-cua-ban-cho-the-html-khong-co-class).

**Các package đã biên dịch sẵn.** Cũng bốn rule đó làm thay đổi 0 trong 1369 phần tử, dù đặt trước hay sau file CSS của thư viện. Tuy nhiên, những rule có độ ưu tiên cao hơn vẫn ảnh hưởng đến component:

```css
form button { background: #a8326b; }
input[type="text"] { border: 2px solid #a8326b; }
```

Cách xử lý là đưa file CSS của bạn vào một layer. Khi đó, mọi rule không nằm trong layer đều được ưu tiên hơn, mà rule của component thuộc loại này:

```css
@import url("/css/site.css") layer(site);
```

Sau khi làm như vậy, component không còn bị thay đổi. Bạn nên nạp toàn bộ CSS của mình theo cách này chứ không chỉ một phần, để thứ tự giữa các rule của bạn vẫn như cũ. Riêng các giá trị bạn đặt cho màu của thư viện, chẳng hạn `--color-primary`, thì phải để trong một file nằm ngoài layer, nếu không chúng sẽ không có tác dụng. Rule có `!important` vẫn được ưu tiên hơn component.

## Bootstrap

Phần này được thử với Bootstrap 5.3.

**React và HTML thuần dùng chung được với Bootstrap.** Bên trong component chỉ có vài thay đổi nhỏ, chẳng hạn legend của một nhóm chip chiếm hết chiều rộng. Các thẻ HTML không có class mà bạn đặt vào component, như label hay liên kết, sẽ hiển thị theo kiểu của Bootstrap.

**Vue và Blade không dùng chung một trang với Bootstrap được.** Có 26 trong 62 phần tử của một trang Vue bị thay đổi. Button chính chuyển sang màu xanh dương và các button mất góc bo tròn. Ở chiều ngược lại, một `collapse` đang mở của Bootstrap bị ẩn đi.

Nguyên nhân là trùng tên class. Bootstrap và Tailwind đều có `bg-primary`, `px-3`, `collapse` và `container`, trong khi nhiều rule của Bootstrap lại có `!important`. Đưa Bootstrap vào một layer cũng không giải quyết được: vẫn có 23 trong 62 phần tử bị thay đổi, còn `container` của Bootstrap thì mất chiều rộng.

Cách dùng được là mỗi trang chỉ nạp một file CSS. Trong Laravel, bạn tạo `resources/css/element.css` chứa các dòng cho Tailwind và thư viện, còn Bootstrap vẫn để trong `app.css`:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
@import "@ispa-tech/element-tokens/dark-variant.css";
@source "../../vendor/ispa-tech/element-blade/resources/views";
@source "../../node_modules/@ispa-tech/element-alpine/dist/classes.txt";
```

Thêm file này vào `input` trong `vite.config.js`, rồi để layout chọn file cần nạp:

```blade
@vite([request()->routeIs('customers.*') ? 'resources/css/element.css' : 'resources/css/app.css', 'resources/js/app.js'])
```

**Giới hạn:** trên trang mới, phần điều hướng cũng không còn Bootstrap, nên bạn phải viết thêm một phiên bản khác cho phần này. Với ứng dụng chỉ có một trang duy nhất, như khi dùng Vue Router, bạn không tách được hai bên. Trong trường hợp đó, hãy dùng một package đã biên dịch sẵn.

## Chế độ tối

Component chỉ chuyển sang giao diện tối khi `<html>` có `class="dark"` hoặc `data-theme="dark"`, ngoài ra không có cách nào khác. Các trang của bạn có thể đang làm theo cách khác:

| Trang của bạn | Hiện tượng | Cách xử lý |
| --- | --- | --- |
| Chỉ có giao diện sáng | Nếu có `<x-ispa::theme-head />`, người dùng máy đang đặt giao diện tối thấy component màu tối trên nền trang sáng | Bỏ `theme-head` và nút đổi theme. Giữ `dark-variant.css` |
| Dùng `dark:` và theo cài đặt của máy | Trang tối nhưng component sáng. Nếu có `dark-variant.css`, các class `dark:` của bạn không còn theo cài đặt của máy | Import `system-dark.css` thay cho `dark-variant.css`. Hoặc giữ `dark-variant.css` và để `theme-head` đặt theme |
| Tự đặt `class="dark"` và có `@custom-variant dark` | Không có lỗi gì, miễn là không dùng `theme-head`, vì thẻ này đặt thêm một theme thứ hai bên cạnh theme của bạn | Bỏ `dark-variant.css`, `theme-head` và nút đổi theme |
| Dùng tên khác, chẳng hạn `data-bs-theme` của Bootstrap | Component sáng trên trang tối | Đặt thêm `data-theme` trong chính script đó |

Trang [Theming](/guides/theming#dark-mode) có script để đặt trong phần `<head>` của trang, cùng các màu.

## Content Security Policy

Bảng dưới đây cho biết các package cần những gì. Policy được gửi trong header của phản hồi, và số lần vi phạm được đếm trong lúc thao tác với button, hộp thoại, select, switch và thông báo.

| Package | `script-src` | `style-src` |
| --- | --- | --- |
| Vue, React, render trong trình duyệt | `'self'` | `'self'` |
| HTML thuần | `'self'` | `'self'`, thêm `style-src-attr 'unsafe-inline'` nếu markup có thuộc tính `style` |
| Vue, React, Next.js, render trên server | `'self'`, cùng những gì framework cần cho script của nó | `'self'` và `style-src-attr 'unsafe-inline'` |
| Blade dùng `@alpinejs/csp` | `'self'`, cùng một nonce cho `theme-head` | `'self'` và `style-src-attr 'unsafe-inline'` |
| Blade dùng Alpine thông thường | `'self' 'unsafe-eval'`, cùng một nonce cho `theme-head` | `'self'` và `style-src-attr 'unsafe-inline'` |

### Blade không cần unsafe-eval

**Hiện tượng:** trang vẫn hiển thị nhưng button, switch và select đều không phản ứng khi thao tác. Console có nhắc đến `unsafe-eval`.

**Nguyên nhân:** bản build thông thường của Alpine.js chạy nội dung trong các thuộc tính như `x-on:click` dưới dạng JavaScript, mà policy lại cấm việc này.

**Cách xử lý:** dùng bản build của Alpine dành cho policy nghiêm ngặt. Từ bản 2026.12.28, các component của package Blade chạy được với bản này. Dùng hay không là do bạn chọn, còn nếu vẫn dùng bản build thông thường thì không có gì thay đổi.

```bash
npm install --save-exact @alpinejs/csp
```

```js
import Alpine from '@alpinejs/csp'
import IspaAlpine from '@ispa-tech/element-alpine'

Alpine.plugin(IspaAlpine)
Alpine.start()
```

Bản build này cũng giới hạn cả những biểu thức do bạn tự viết:

| Dùng được | Không dùng được |
| --- | --- |
| `open = true`, `save($event)`, `a ? b : c` | Hai câu lệnh ngăn nhau bằng `;`, arrow function, `?.`, `??`, template literal |
| `x-data="{ open: false }"` | Method viết bên trong `x-data="{ … }"` |
| `$dispatch('x')`, `$ispaToast.success('Saved')` | `window`, `JSON`, `Math`, `fetch` |

Những phần còn lại, bạn chuyển vào `Alpine.data('name', () => ({ … }))` trong script. Với một giá trị lấy từ PHP, hãy viết `{{ \IspaTech\Element\Blade\Js::from($value) }}`. Lý do là `@js` của Laravel ghi danh sách thành `JSON.parse(…)`, mà bản build này không hiểu. [Hướng dẫn của package](https://github.com/iSPA-tech/ispa-element/blob/main/packages/blade/docs/csp.md) (tiếng Anh) có bảng đầy đủ.

Nếu tiếp tục dùng bản build thông thường, policy phải có `'unsafe-eval'` trong `script-src`. Dự án để Livewire khởi động Alpine chưa được thử với bản build CSP.

Trong Laravel, một middleware sẽ ghi policy. Tạo file `app/Http/Middleware/ContentSecurityPolicy.php`:

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Vite;
use Symfony\Component\HttpFoundation\Response;

class ContentSecurityPolicy
{
    public function handle(Request $request, Closure $next): Response
    {
        $nonce = Vite::useCspNonce();
        $response = $next($request);

        $response->headers->set('Content-Security-Policy', implode('; ', [
            "default-src 'self'",
            "script-src 'self' 'nonce-{$nonce}'",
            "style-src 'self' 'nonce-{$nonce}'",
            "style-src-attr 'unsafe-inline'",
            "img-src 'self' data:",
        ]));

        return $response;
    }
}
```

Đăng ký middleware trong `bootstrap/app.php`, bên trong `withMiddleware`:

```php
$middleware->web(append: [\App\Http\Middleware\ContentSecurityPolicy::class]);
```

Nếu layout có `theme-head`, bạn truyền nonce cho thẻ này. Nếu thiếu nonce, theme đã lưu chỉ được áp dụng sau khi trang đã hiển thị, hoặc không bao giờ được áp dụng:

```blade
<x-ispa::theme-head :nonce="Vite::cspNonce()" />
```

`<x-ispa::strings />` không cần nonce, vì thẻ này chỉ chứa dữ liệu chứ không chứa script. Bạn cần bổ sung những host mà trang của mình sử dụng, chẳng hạn host cung cấp font. Policy này dành cho các file đã build, vì `npm run dev` nạp file từ một địa chỉ khác.

**Các thuộc tính `onclick` của riêng bạn không còn hoạt động** khi có policy này, vì nonce không áp dụng cho chúng. Trong Laravel Breeze, đó là liên kết "Log Out", khi bấm vào sẽ dẫn đến một trang lỗi. Trong `resources/views/layouts/navigation.blade.php`, bạn thay `onclick="…"` của liên kết này ở cả hai chỗ:

```blade
x-on:click.prevent="$el.closest('form').submit()"
```

### Thuộc tính style

**Hiện tượng** khi thiếu `style-src-attr 'unsafe-inline'`: hộp thoại của Blade chỉ rộng bằng phần chữ, tức là 171 px thay vì 400 px. Với HTML thuần, thanh tiến độ, select và sao đánh giá có kích thước sai.

**Nguyên nhân:** markup dùng thuộc tính `style` cho những kích thước do bạn chọn, và policy chặn thuộc tính này. Kiểu dáng do script đặt về sau thì được phép, nên Vue và React render trong trình duyệt không cần khai báo gì thêm. Trang Vue và React render trên server cũng có những thuộc tính như vậy. Trong lần thử, các trang này trông không khác gì sau khi script đã khởi động.

Thuộc tính `style` không chạy được script, nên mức nới lỏng này nhỏ hơn nhiều so với `'unsafe-inline'` cho script.

## Trang render trên server

**Blade** render hoàn chỉnh từng component, nên người dùng đọc được trang trước cả khi Alpine khởi động.

**Next.js.** Một trang dùng App Router, có button, ô nhập, select, bảng và hộp thoại, đã được build với Next.js 16. HTML từ server đã có sẵn các component, và trình duyệt hydrate trang mà không báo gì. Những component nhận hàm cần có `'use client'`, xem phần [Next.js](/getting-started/react#next-js).

**Vue.** Từ bản 2026.12.27, bạn có thể render component bằng `renderToString`.

- **Hiện tượng:** console báo `Hydration completed but contains mismatches` khi trang có hộp thoại.
- **Nguyên nhân:** hộp thoại được render vào `<body>`, và Vue trả phần này về riêng.
- **Cách xử lý:** ghi phần đó vào trang, trước `</body>`:

```js
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

export async function render() {
  const context = {}
  const html = await renderToString(createSSRApp(App), context)

  return `<!doctype html><html lang="en"><body><div id="app">${html}</div>${context.teleports?.body ?? ''}</body></html>`
}
```

Bạn thêm file CSS và script của mình như trước. Nếu đang dùng phiên bản cũ hơn, hoặc package vẫn báo `document is not defined`, hãy nâng cấp trước.

## Khi sang năm mới

**Hiện tượng:** đến tháng 1, `npm update` hoặc `composer update` không tìm thấy bản nào mới.

**Nguyên nhân:** số đầu tiên của phiên bản là năm, nên phạm vi `^2026.12.28` không nhận phiên bản nào của năm 2027.

**Cách xử lý:** khai báo đúng số phiên bản cụ thể và đổi mọi package của iSPA Element cùng lúc, sau khi đọc trang [Nâng cấp](/guides/upgrading#pham-vi-dung-dau-mu-dung-o-cuoi-nam).

## Giới hạn đã biết

**Những trường hợp chưa có cách giải quyết:**

- Vue và Blade không dùng được với Tailwind CSS 3, và không dùng chung một trang với Bootstrap được.
- Blade cần `style-src-attr 'unsafe-inline'` trong Content Security Policy, kể cả khi dùng `@alpinejs/csp`.

**Những trường hợp chưa được kiểm tra:**

- Firefox và Safari. Mọi kết quả trên trang này đều được đo trên Chromium.
- Nuxt, SvelteKit và những trang được server gửi về từng phần (streaming).
- Svelte và Astro khi có thêm CSS khác hoặc khi có policy. CSS của hai package này có cùng dạng với CSS của React và HTML thuần.
- Nonce của Next.js. Lần thử đã cho phép script inline bằng `'unsafe-inline'`.
- Các component tải nội dung từ bên ngoài, như video hay bản đồ, khi có policy. Bạn cần khai báo địa chỉ của nội dung đó trong `frame-src` hoặc `img-src`.
- `@tailwindcss/forms` với package Vue.
- Chế độ tối của Bootstrap (`data-bs-theme`) dùng cùng với `data-theme`.

## Bước tiếp theo

- [Thêm vào dự án Laravel có sẵn](/guides/existing-laravel) hướng dẫn trọn vẹn từ đầu đến cuối, có bảng, form và hộp thoại.
- [Dự án có CSS riêng](/getting-started/packages#du-an-co-css-rieng) có khối bao ngoài cho dự án không dùng Tailwind.
- [Theming](/guides/theming) hướng dẫn đặt màu của bạn, giao diện sáng và tối.
- [Xử lý sự cố](/guides/troubleshooting) liệt kê các lỗi khác theo hiện tượng bạn gặp.
