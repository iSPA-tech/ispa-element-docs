---
title: Bắt đầu chỉ với token
description: Chỉ lấy design token của iSPA Element cho Tailwind CSS 4, không kèm component nào.
---

`@ispa-tech/element-tokens` chỉ có CSS. Package bổ sung cho Tailwind CSS 4 một bộ màu ngữ nghĩa có giá trị sáng và tối, màu trạng thái, màu biểu đồ và phần chuyển động, gồm đường cong, thời lượng, một preset tĩnh (calm) và một preset expressive. Bạn nên dùng riêng package này khi tự viết component nhưng vẫn muốn theo cùng một hệ thống thiết kế.

## Sử dụng

```bash
npm install @ispa-tech/element-tokens
```

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

Sau đó, bạn dùng được các utility như `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary`, `text-success-ink`, `duration-base`, `ease-spring`, `animate-slide-in`.

## Các file tùy chọn

| File | Bổ sung |
| --- | --- |
| `@ispa-tech/element-tokens/dark-variant.css` | Variant `dark:` theo `.dark` và `[data-theme="dark"]`, dùng cho dự án chưa tự khai báo variant này. |
| `@ispa-tech/element-tokens/system-dark.css` | Giá trị dark mode theo chế độ màu của hệ điều hành, trừ khi trang chọn giao diện sáng. |
| `@ispa-tech/element-tokens/admin.css` | Các giá trị nền tảng của trang quản trị iSPA: bộ font hệ thống, ba bóng đổ ngả màu slate, và `neutral-*` là thang màu slate. |

## Các tên mà package định nghĩa

`tokens.css` chỉ đặt những tên của riêng package, không đụng đến tên nào trong theme mặc định của Tailwind. Nhờ vậy, khi import file này, website vẫn giữ nguyên font, bóng đổ và màu đang dùng. Package có một bài test để bảo đảm điều đó.

| Nhóm | Tên |
| --- | --- |
| Thang màu brand | `--color-brand-50` đến `--color-brand-950` |
| Thang màu base (giá trị slate) | `--color-base-50` đến `--color-base-950` |
| Bề mặt và văn bản | `--color-bg`, `--color-surface`, `--color-surface-hover`, `--color-surface-sunken`, `--color-border`, `--color-border-strong`, `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Vai trò brand | `--color-primary`, `--color-primary-hover`, `--color-primary-ink`, `--color-primary-soft`, `--color-on-primary`, `--color-focus` |
| Trạng thái | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, mỗi tên có kèm `-soft` và `-ink` |
| Biểu đồ | `--color-chart-1` đến `--color-chart-5`, `--color-chart-other`, `--color-chart-grid`, `--color-chart-axis` |
| Đường cong | `--ease-standard`, `--ease-smooth`, `--ease-spring`, `--ease-selection` |
| Thời lượng | `--transition-duration-instant`, `-fast`, `-base`, `-slow`, `-slower`, `-slowest` |
| Animation | `--animate-fade-in`, `--animate-slide-in`, `--animate-wiggle`, `--animate-shimmer` |

Chỉ có `admin.css` đặt lại các tên của Tailwind, gồm `--font-sans`, `--font-mono`, `--shadow-xs`, `--shadow-md`, `--shadow-lg` và `--color-neutral-50` đến `--color-neutral-950`. Bạn chỉ nên import file này ở những nơi cần giao diện giống trang quản trị iSPA.

## Cũng có trong file

- Một quy tắc focus dùng chung: `:focus-visible` có outline 2px màu `--color-focus`.
- Giới hạn cho người dùng đã bật giảm chuyển động: với `prefers-reduced-motion: reduce`, mọi animation và transition chỉ còn 0.01ms.
- Preset chuyển động expressive: khi đặt `data-motion="expressive"` trên `<html>` hoặc trên phần tử cha bất kỳ, thời lượng sẽ dài hơn và thao tác chọn dùng đường cong spring.

Để gán bảng màu riêng của bạn vào các token, hãy đọc tiếp trang [Theming](/guides/theming).
