---
title: Bắt đầu chỉ với token
description: Lấy các design token của iSPA Element cho Tailwind CSS 4 mà không cần component nào.
---

`@ispa-tech/element-tokens` chỉ có CSS. Package cung cấp cho Tailwind CSS 4 một bộ màu ngữ nghĩa có giá trị sáng và tối, màu trạng thái, màu biểu đồ và chuyển động (đường cong, thời lượng, một preset điềm tĩnh và một preset expressive). Hãy dùng riêng nó khi bạn tự xây component nhưng vẫn muốn dùng chung hệ từ vựng thiết kế.

## Sử dụng

```bash
npm install @ispa-tech/element-tokens
```

```css
@import "tailwindcss";
@import "@ispa-tech/element-tokens";
```

Lúc này các utility đã có sẵn: `bg-surface`, `text-ink-muted`, `border-border`, `bg-primary`, `text-success-ink`, `duration-base`, `ease-spring`, `animate-slide-in`.

## Các file tùy chọn

| File | Thêm gì |
| --- | --- |
| `@ispa-tech/element-tokens/dark-variant.css` | Một variant `dark:` theo `.dark` và `[data-theme="dark"]`, cho các dự án chưa có variant riêng. |
| `@ispa-tech/element-tokens/system-dark.css` | Giá trị dark mode theo bảng màu của hệ điều hành, trừ khi trang chọn chế độ sáng. |
| `@ispa-tech/element-tokens/admin.css` | Các primitive của trang quản trị iSPA: bộ font hệ thống, ba bóng đổ ngả màu slate, và `neutral-*` là thang màu slate. |

## Các tên mà package định nghĩa

`tokens.css` chỉ đặt các tên của riêng nó. Nó không đặt tên nào thuộc theme mặc định của Tailwind, nên site import nó vẫn giữ nguyên font, bóng đổ và màu của mình. Một bài test trong package bảo đảm điều này.

| Nhóm | Tên |
| --- | --- |
| Thang màu brand | `--color-brand-50` đến `--color-brand-950` |
| Thang màu base (giá trị slate) | `--color-base-50` đến `--color-base-950` |
| Bề mặt và văn bản | `--color-bg`, `--color-surface`, `--color-surface-hover`, `--color-surface-sunken`, `--color-border`, `--color-border-strong`, `--color-ink`, `--color-ink-muted`, `--color-ink-faint` |
| Vai trò brand | `--color-primary`, `--color-primary-hover`, `--color-primary-ink`, `--color-primary-soft`, `--color-on-primary`, `--color-focus` |
| Trạng thái | `--color-success`, `--color-warning`, `--color-danger`, `--color-info`, mỗi tên kèm `-soft` và `-ink` |
| Biểu đồ | `--color-chart-1` đến `--color-chart-5`, `--color-chart-other`, `--color-chart-grid`, `--color-chart-axis` |
| Đường cong | `--ease-standard`, `--ease-smooth`, `--ease-spring`, `--ease-selection` |
| Thời lượng | `--transition-duration-instant`, `-fast`, `-base`, `-slow`, `-slower`, `-slowest` |
| Animation | `--animate-fade-in`, `--animate-slide-in`, `--animate-wiggle`, `--animate-shimmer` |

`admin.css` là file duy nhất đặt các tên của Tailwind: `--font-sans`, `--font-mono`, `--shadow-xs`, `--shadow-md`, `--shadow-lg` và `--color-neutral-50` đến `--color-neutral-950`. Chỉ import nó ở nơi trang cần có giao diện giống trang quản trị iSPA.

## Cũng có trong file

- Một quy tắc focus duy nhất: `:focus-visible` nhận outline 2px màu `--color-focus`.
- Một giới hạn giảm chuyển động: với `prefers-reduced-motion: reduce`, animation và transition chỉ kéo dài 0.01ms.
- Preset chuyển động expressive: đặt `data-motion="expressive"` trên `<html>` hoặc bất kỳ phần tử cha nào sẽ cho thời lượng dài hơn và đường cong spring cho thao tác chọn.

Tiếp tục với [Theming](/guides/theming) để ánh xạ bảng màu của riêng bạn.
