---
title: Theming
description: Ánh xạ bảng màu của site vào các token ngữ nghĩa của iSPA Element, và chuyển giữa chế độ sáng và tối.
---

Component không bao giờ dùng màu thô. Chúng đọc các biến CSS có tên ngữ nghĩa, như `--color-surface`, `--color-ink` và `--color-primary`. Để đổi theme cho site, bạn đặt lại giá trị của các biến này. Tên biến và giá trị mặc định giống nhau ở mọi package web. Nơi đặt giá trị tùy vào việc dự án có dùng Tailwind CSS hay không. React Native và Flutter có cùng các giá trị đó trong một [object theme](#react-native-va-flutter).

## Ba lớp

1. **Primitive.** Thang màu brand (cyan của iSPA), thang màu base (giá trị slate) và các tông màu biểu đồ.
2. **Semantic.** Màu bề mặt, văn bản, đường kẻ, vai trò brand và trạng thái. Đây là lớp duy nhất mà dark mode thay đổi.
3. **Component.** Các núm chỉnh cho tile, chip, card, button và biểu đồ.

Bạn có thể giữ nguyên các primitive. Component chỉ đọc các tên ngữ nghĩa.

## Ánh xạ bảng màu khi có Tailwind CSS

Cách này dành cho package Vue và Blade, và cho dự án chỉ dùng token. `@ispa-tech/element-tokens` định nghĩa các tên trong một khối `@theme static` của Tailwind 4. Hãy đặt giá trị của bạn sau dòng import:

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

@theme static {
  --color-primary: #1e3a8a;
  --color-bg: #f8f3e8;
  --color-ink: #2b3651;
}
```

Bên dưới đó, đặt giá trị cho chế độ tối trong `.dark, [data-theme="dark"]`:

```css
.dark,
[data-theme="dark"] {
  --color-primary: #93c5fd;
  --color-bg: #0f172a;
  --color-ink: #e2e8f0;
}
```

{% callout title="Kiểm tra độ tương phản" type="warning" %}
Giá trị mặc định của package đã được kiểm tra: đạt 4.5:1 với văn bản, và 3:1 với văn bản cỡ lớn cùng các phần tử không phải văn bản. Kết quả này đúng ở cả hai chế độ. Sau khi đổi một cặp token, hãy kiểm tra lại cặp mới. Màu văn bản mờ đang ở đúng ngưỡng tối thiểu 4.5:1 trên bề mặt mặc định.
{% /callout %}

## Ánh xạ bảng màu khi không có Tailwind CSS

Cách này dành cho các package React, HTML, Astro và Svelte, cho CSS dựng sẵn và cho widget Mendix. Đặt giá trị trong file CSS của bạn:

```css
:root {
  --color-primary: #1e3a8a;
  --color-primary-hover: #172554;
  --color-primary-ink: #1e3a8a;
}

.dark,
[data-theme="dark"] {
  --color-primary: #1d4ed8;
  --color-primary-hover: #1e40af;
  --color-primary-ink: #93c5fd;
}
```

- Giá trị của bạn luôn được ưu tiên, dù file CSS của bạn đứng trước hay sau file của package.
- Đặt khối dành cho chế độ tối ở dưới khối đầu tiên. Màu chỉ đặt trên `:root` sẽ giữ nguyên khi trang chuyển sang chế độ tối.
- `--color-primary` là nền của button, đi kèm `--color-on-primary` cho chữ trên nền đó. `--color-primary-ink` là chữ mang màu thương hiệu, chẳng hạn liên kết.

Để đổi màu cho một phần của trang, hãy đặt các biến trên class hoặc thuộc tính của phần tử bao quanh phần đó. Riêng các panel của package React giữ màu chung của trang, với lý do nêu ở mục [Dark mode](#dark-mode).

Các file CSS không tô màu cho chính trang web. Hãy dùng cùng các biến này để nền và chữ của trang đổi theo component:

```css
body {
  background: var(--color-bg);
  color: var(--color-ink);
}
```

Block Shopify không đọc các biến này từ theme. Người bán chọn giao diện sáng hoặc tối và màu nhấn trong phần cài đặt của block.

## React Native và Flutter

Ứng dụng điện thoại không có biến CSS. Bạn chỉ cần đặt màu chính một lần. Package tính ra màu chữ trên nền màu đó, màu chữ cùng tông và nền nhạt, đủ tương phản trên các bề mặt mặc định. Nếu bạn đổi cả màu bề mặt, hãy kiểm tra lại các cặp màu.

Trong React Native:

```tsx
<IspaProvider theme={{ primary: '#1e3a8a', light: { bg: '#f8f3e8' }, dark: { bg: '#0f172a' } }}>
```

Trong Flutter:

```dart
IspaTheme(
  light: IspaThemeData.light(primary: const Color(0xFF1E3A8A)),
  dark: IspaThemeData.dark(primary: const Color(0xFF93C5FD)),
  child: child,
)
```

Tên màu giống trong bảng bên dưới, bỏ `--color-` và viết liền: `--color-surface-sunken` thành `surfaceSunken`. Trang [React Native](/getting-started/react-native) và [Flutter](/getting-started/flutter) liệt kê các tùy chọn khác, như font chữ và độ bo góc.

## Vai trò

| Vai trò | Token |
| --- | --- |
| Nền trang | `--color-bg` |
| Bề mặt | `--color-surface`, `--color-surface-hover`, `--color-surface-sunken` |
| Văn bản | `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Đường kẻ | `--color-border`, `--color-border-strong` |
| Hành động brand | `--color-primary`, `--color-primary-hover`, `--color-primary-soft` |
| Văn bản brand | `--color-primary-ink` (chữ màu primary đặt trên bề mặt) |
| Văn bản trên nền brand | `--color-on-primary` |
| Vòng focus | `--color-focus` |
| Trạng thái | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, mỗi tên có kèm `-soft` và `-ink` |

Khi có Tailwind CSS, hãy dùng chúng như các utility: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary text-on-primary`.

## Dark mode

Trong ứng dụng điện thoại, component theo chế độ của điện thoại. Mục này nói về các package web.

Đặt `class="dark"` hoặc `data-theme="dark"` trên `<html>`, hoặc trên phần tử bao quanh các component. Các giá trị cho chế độ tối chỉ ghi đè biến ngữ nghĩa, nên component không có tiền tố `dark:` nào. Nút đổi theme của các package đặt `data-theme`, vì vậy test hoặc CSS của bạn nên dựa vào thuộc tính này.

Khi đặt trên phần tử bao quanh, hãy lưu ý những gì mở đè lên trang. Package Vue và React dựng modal, drawer, popover, tooltip, popconfirm và lịch chọn ngày ở cuối `<body>`, nằm ngoài phần tử ấy. Với Vue, danh sách của select và dropdown cũng nằm ở đó. Tất cả đều giữ theme chung của trang, nên nếu cả trang dùng nền tối thì hãy đặt class trên `<html>`.

Component không tự chuyển sang tối theo hệ điều hành, vì ứng dụng có thể đã có theme riêng. Nếu muốn trang đổi theo hệ điều hành, hãy chạy đoạn script này trong `<head>`, trước phần nội dung của trang:

```html
<script>
  const system = matchMedia('(prefers-color-scheme: dark)')
  const follow = () => {
    document.documentElement.dataset.theme = system.matches ? 'dark' : 'light'
  }
  follow()
  system.addEventListener('change', follow)
</script>
```

Trong Astro, viết `<script is:inline>` để script nằm yên tại chỗ. Trong SvelteKit, đặt script vào `src/app.html`. Trong Next.js, đưa nội dung script vào `<script dangerouslySetInnerHTML>` ở layout gốc và thêm `suppressHydrationWarning` cho `<html>`, vì script thay đổi phần tử này trước khi React khởi động.

Với Tailwind CSS, bạn có thêm hai file:

- **Không cần script.** Import `@ispa-tech/element-tokens/system-dark.css` để có giá trị của chế độ tối theo `prefers-color-scheme: dark`. Nếu trang chọn chế độ sáng bằng `.light` hoặc `data-theme="light"`, trang vẫn giữ chế độ sáng.
- **Variant `dark:`.** Package không khai báo variant `dark:`, nên nó không bao giờ đổi nghĩa của `dark:` trong dự án của bạn. Nếu dự án chưa có variant này, hãy import `@ispa-tech/element-tokens/dark-variant.css`.

**Các tab khác.** Từ bản 2026.12.25, lựa chọn bằng công tắc giao diện cũng được hiển thị ở các tab khác đang mở của trang web. Chỉ trang có công tắc giao diện, hoặc đã gọi `watchTheme` của `@ispa-tech/element-core`, mới làm theo tab khác.

## Tên của Tailwind

`tokens.css` không đặt tên nào thuộc theme mặc định của Tailwind. Vì vậy font, bóng đổ và màu của bạn được giữ nguyên. Giao diện quản trị (bộ font hệ thống, bóng đổ slate, thang `neutral-*` màu slate) nằm trong `admin.css`. Chỉ import file này ở nơi trang cần giống giao diện quản trị iSPA.

## Chuyển động

Thời lượng và đường cong cũng là token: `--transition-duration-fast`, `--transition-duration-base`, `--transition-duration-slow`, `--ease-standard`, `--ease-smooth` và `--ease-spring`. Với Tailwind CSS, chúng còn là utility, như `duration-fast` và `ease-smooth`. Một preset chọn các giá trị này thông qua `data-motion`. Xem [Lớp expressive](/guides/expressive).
