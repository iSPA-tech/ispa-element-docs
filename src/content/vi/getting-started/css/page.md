---
title: CSS đã biên dịch sẵn
description: Dùng kiểu dáng của component dưới dạng file CSS thuần với tên class kiểu BEM, cho markup bạn tự viết.
---

`@ispa-tech/element-css` chứa kiểu dáng của các component dưới dạng CSS thuần, với tên class nói rõ công dụng. Các package cho React, Astro, Svelte và HTML thuần đều dùng những file này. Bạn có thể dùng riêng package này khi markup do nền tảng của bạn tạo ra, chẳng hạn một template engine hoặc một framework khác.

Trang không cần Tailwind CSS hay CSS reset. Package này chỉ có CSS, nên nếu bạn cần cả những thứ phải có script, như lịch chọn ngày hay hộp thoại đóng lại khi bấm ra ngoài, hãy dùng [package HTML thuần](/getting-started/html) với cùng các tên class.

## Cách dùng

```bash
npm install @ispa-tech/element-css
```

```css
@import "@ispa-tech/element-css/tokens.css";
@import "@ispa-tech/element-css/badge.css";
```

```html
<span class="ispa-badge ispa-badge--success ispa-badge--md">Paid</span>
```

| File | Nội dung |
| --- | --- |
| `tokens.css` | Các biến, gồm màu có giá trị cho giao diện sáng và tối, đường cong và thời lượng. Nạp một lần trên mỗi trang. |
| `badge.css`, `card.css` và các file tương tự | Kiểu dáng của một component, không ảnh hưởng gì ngoài class của nó |
| `all.css` | Token và mọi component trong một file |

Nếu trang đã có token từ `@ispa-tech/element-tokens` thì bạn không cần nạp `tokens.css`.

## Tên class

| Class | Ý nghĩa |
| --- | --- |
| `.ispa-badge` | Component |
| `.ispa-badge__dot` | Một phần của component |
| `.ispa-badge--success` | Một giá trị của lựa chọn, như kiểu hoặc cỡ |
| `.ispa-badge--dot` | Một tính năng đang bật |

Mỗi lựa chọn cần một class. Nếu badge chỉ có `ispa-badge` thì sẽ không có màu và cũng không có cỡ, vì màu và cỡ là hai class riêng. Phần tử con thay đổi theo lựa chọn nào cũng cần class của lựa chọn đó, ví dụ ô nhập cỡ `base` cần thêm `ispa-input__field--base` cho phần khung.

## Trên trang đã có CSS riêng

- Các file CSS chỉ ảnh hưởng đến những class bắt đầu bằng `ispa-`.
- Kích thước tính bằng `px` nên không đổi theo cỡ chữ của `<html>`.
- Button, ô nhập và tiêu đề bên trong component tự gỡ kiểu dáng mà theme của bạn áp lên chúng.
- Chuyển động dừng lại khi người dùng đã bật chế độ giảm chuyển động trong hệ điều hành.

Cách đặt màu và dùng giao diện tối có ở trang [Theming](/guides/theming).
