---
title: Theming
description: Ánh xạ bảng màu của site vào các token ngữ nghĩa của iSPA Element, và chuyển giữa chế độ sáng và tối.
---

Component không bao giờ dùng màu thô. Chúng đọc các tên ngữ nghĩa như `--color-surface`, `--color-ink` và `--color-primary`. `@ispa-tech/element-tokens` định nghĩa các tên này trong một khối `@theme static` của Tailwind 4. Để đổi theme cho site, bạn đặt lại các tên đó ngay sau dòng import.

## Ba lớp

1. **Primitive.** Thang màu brand (cyan của iSPA), thang màu base (giá trị slate) và các tông màu biểu đồ.
2. **Semantic.** Màu bề mặt, văn bản, đường kẻ, vai trò brand và trạng thái. Đây là lớp duy nhất mà dark mode thay đổi.
3. **Component.** Các núm chỉnh cho tile, chip, card, button và biểu đồ.

Bạn có thể giữ nguyên các primitive. Component chỉ đọc các tên ngữ nghĩa.

## Ánh xạ bảng màu của site

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";

@theme static {
  --color-primary: #1e3a8a;
  --color-bg: #f8f3e8;
  --color-ink: #2b3651;
}
```

Đặt giá trị cho chế độ tối dưới `.dark, [data-theme="dark"]`:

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

Dùng chúng như các utility của Tailwind: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary text-on-primary`.

## Dark mode

Giá trị dark mode được viết bằng selector thuần: `.dark` và `[data-theme="dark"]`. Các giá trị này chỉ ghi đè biến ngữ nghĩa. Vì vậy component không có tiền tố `dark:` nào.

- **Class hoặc thuộc tính.** Đặt `class="dark"` hoặc `data-theme="dark"` trên `<html>`. Đây là cách mặc định. Lý do: một ứng dụng đã tự áp theme riêng thì không nên chuyển sang tối chỉ vì hệ điều hành đang ở chế độ tối.
- **Theo hệ thống.** Import `@ispa-tech/element-tokens/system-dark.css` để có giá trị dark mode theo `prefers-color-scheme: dark`. Nếu trang chọn chế độ sáng bằng `.light` hoặc `data-theme="light"`, trang đó vẫn giữ chế độ sáng.
- **Variant `dark:`.** Package không khai báo variant `dark:`, nên nó không bao giờ đổi nghĩa của `dark:` trong dự án của bạn. Nếu dự án chưa có variant này, hãy import `@ispa-tech/element-tokens/dark-variant.css`.

## Tên của Tailwind

`tokens.css` không đặt tên nào thuộc theme mặc định của Tailwind. Vì vậy font, bóng đổ và màu của bạn được giữ nguyên. Giao diện quản trị (bộ font hệ thống, bóng đổ slate, thang `neutral-*` màu slate) nằm trong `admin.css`. Chỉ import file này ở nơi trang cần giống giao diện quản trị iSPA.

## Chuyển động

Thời lượng và đường cong cũng là token: `duration-fast`, `duration-base`, `duration-slow`, `ease-standard`, `ease-smooth`, `ease-spring`. Một preset chọn các giá trị này thông qua `data-motion`. Xem [Lớp expressive](/guides/expressive).
