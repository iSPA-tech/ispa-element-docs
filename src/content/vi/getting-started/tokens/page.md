---
title: Bắt đầu chỉ với token
description: Lấy design token của iSPA Element cho Tailwind CSS 4, không cần component nào.
---

`@ispa-tech/element-tokens` chỉ có CSS. Package này cấp cho Tailwind CSS 4 một bộ màu ngữ nghĩa, có giá trị sáng và tối. Ngoài màu sắc, package còn có màu trạng thái, màu biểu đồ và chuyển động: đường cong, thời lượng, một preset tĩnh (calm) và một preset expressive. Hãy dùng riêng package này khi bạn tự xây component nhưng vẫn muốn dùng chung một bộ từ vựng thiết kế.

## Sử dụng

```bash
npm install @ispa-tech/element-tokens
```

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

Lúc này các utility đã sẵn sàng để dùng: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary`, `text-success-ink`, `duration-base`, `ease-spring`, `animate-slide-in`.

## Các file tùy chọn

| File | Thêm gì |
| --- | --- |
| `@ispa-tech/element-tokens/dark-variant.css` | Một variant `dark:` theo `.dark` và `[data-theme="dark"]`. Dùng cho dự án chưa có variant riêng. |
| `@ispa-tech/element-tokens/system-dark.css` | Giá trị dark mode theo cài đặt màu của hệ điều hành, trừ khi trang chọn chế độ sáng. |
| `@ispa-tech/element-tokens/admin.css` | Các primitive của giao diện quản trị iSPA: bộ font hệ thống, ba bóng đổ ngả màu slate, và `neutral-*` là thang màu slate. |

## Các tên mà package định nghĩa

`tokens.css` chỉ đặt các tên của chính nó. Nó không đặt tên nào thuộc theme mặc định của Tailwind. Nhờ vậy, site import file này vẫn giữ font, bóng đổ và màu sẵn có của mình. Một bài test trong package kiểm tra điều này.

| Nhóm | Tên |
| --- | --- |
| Bộ màu brand | `--color-brand-50` đến `--color-brand-950` |
| Bộ màu base (giá trị slate) | `--color-base-50` đến `--color-base-950` |
| Bề mặt và văn bản | `--color-bg`, `--color-surface`, `--color-surface-hover`, `--color-surface-sunken`, `--color-border`, `--color-border-strong`, `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Vai trò brand | `--color-primary`, `--color-primary-hover`, `--color-primary-ink`, `--color-primary-soft`, `--color-on-primary`, `--color-focus` |
| Trạng thái | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, mỗi tên có kèm `-soft` và `-ink` |
| Biểu đồ | `--color-chart-1` đến `--color-chart-5`, `--color-chart-other`, `--color-chart-grid`, `--color-chart-axis` |
| Đường cong | `--ease-standard`, `--ease-smooth`, `--ease-spring`, `--ease-selection` |
| Thời lượng | `--transition-duration-instant`, `-fast`, `-base`, `-slow`, `-slower`, `-slowest` |
| Animation | `--animate-fade-in`, `--animate-slide-in`, `--animate-wiggle`, `--animate-shimmer` |

`admin.css` là file duy nhất đặt các tên của Tailwind: `--font-sans`, `--font-mono`, `--shadow-xs`, `--shadow-md`, `--shadow-lg` và `--color-neutral-50` đến `--color-neutral-950`. Chỉ import file này ở những nơi cần giao diện giống trang quản trị iSPA.

## Cũng có trong file

- Một quy tắc focus duy nhất: `:focus-visible` nhận outline 2px màu `--color-focus`.
- Giới hạn cho người bật giảm chuyển động: với `prefers-reduced-motion: reduce`, mọi animation và transition chỉ còn 0.01ms.
- Preset chuyển động expressive: đặt `data-motion="expressive"` trên `<html>` hoặc trên phần tử cha bất kỳ. Khi đó thời lượng dài hơn, và thao tác chọn dùng đường cong spring.

Tiếp tục với [Theming](/guides/theming) để ánh xạ bảng màu riêng của bạn.
