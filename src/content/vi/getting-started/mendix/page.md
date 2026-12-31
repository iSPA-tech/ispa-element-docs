---
title: Bắt đầu với Mendix
description: Thêm widget iSPA Element vào app Mendix bằng file .mpk và chọn màu trong Studio Pro.
---

Bản dành cho Mendix gồm {% component-count platform="mendix" /%} pluggable widget cho web, mỗi widget là một file `.mpk`. Widget đã mang theo CSS của nó, nên app không cần theme module hay Tailwind CSS. Các widget này chỉ dùng cho web app, không dùng được trong native mobile app.

## Cài đặt

1. Tải `ispa-element-mendix-widgets-<version>.zip` ở mục [releases](https://github.com/iSPA-tech/element-mendix-widget/releases) rồi giải nén, hoặc chỉ tải những file `.mpk` bạn cần.
2. Chép các file `.mpk` vào thư mục `widgets` của app Mendix.
3. Trong Studio Pro, chọn **App > Synchronize App Directory**.
4. Tìm widget trong toolbox, ở nhóm **iSPA Element**.

Các widget chưa có trên Mendix Marketplace. Chúng đã được dùng thử trong Studio Pro 11.11 và được build bằng bộ công cụ widget của Mendix 11.16.

{% callout title="Đặt trong data container" %}
Bạn phải đặt widget bên trong một data container, chẳng hạn data view. Nếu widget nằm bên ngoài, Studio Pro sẽ báo lỗi.
{% /callout %}

## Cập nhật

Để cập nhật, bạn chép file `.mpk` mới đè lên file cũ rồi đồng bộ lại thư mục app. Sau đó, bấm chuột phải vào widget trong Studio Pro và chọn **Update all widgets**. Nếu bỏ qua bước này, các trang vẫn giữ thuộc tính của phiên bản cũ.

## Màu chung của app

Các widget lấy màu từ biến CSS, nên bạn chỉ cần đặt các biến này trong phần styling của app là mọi widget đổi theo:

```css
:root {
  --color-primary: #c2410c;
  --color-primary-soft: #ffe4b5;
  --color-primary-ink: #7c2d12;
}
```

Widget chuyển sang chế độ tối khi nằm trong phần tử có class `dark`, thường là `<html>`. Màu đặt trên `:root` cũng có hiệu lực trong chế độ tối, vì vậy bạn cần đặt thêm giá trị riêng cho `.dark`. Tên các biến có ở trang [Theming](/guides/theming).

## Màu của một widget

Badge, Tag và Alert có ba cách chọn màu:

| Màu | Khi nào dùng |
| --- | --- |
| Một tên có sẵn, như **Success** | Màu luôn giống nhau |
| **By expression** | Màu phụ thuộc vào dữ liệu. Biểu thức trả về một trong các tên có sẵn, viết thường, ví dụ `if $currentObject/Paid then 'success' else 'warning'`. Nếu widget không biết tên đó, màu hiển thị là `'default'`. |
| **Own class** | Theme của bạn có sẵn class chứa màu. Nhập tên class, không kèm dấu chấm. |

```css
.badge-gold {
  background: #fef3c7;
  color: #92400e;
  border-color: #f59e0b;
}
```

Những widget khác cũng cho chọn màu, như Progress và Switch, có danh sách màu riêng.

Hộp thoại chỉ hiện những thuộc tính đang có tác dụng. Ví dụ, **Class name** xuất hiện sau khi bạn chọn **Own class**.

## Thuộc tính của widget

Danh sách widget cùng các thuộc tính có trong [README của bộ widget](https://github.com/iSPA-tech/element-mendix-widget#readme). Bạn có thể xem hình dáng component và những phím dùng được ở các [trang component](/components). Tuy nhiên, bảng props ở đó là của các package dùng trong mã nguồn, nên khi cần tên thuộc tính trong Studio Pro, bạn hãy tra trong README.
