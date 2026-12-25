---
title: Bắt đầu với Mendix
description: Thêm widget iSPA Element vào app Mendix bằng file .mpk và chọn màu trong Studio Pro.
---

Bản dành cho Mendix gồm {% component-count platform="mendix" /%} pluggable widget cho web, mỗi widget là một file `.mpk`. Widget mang theo kiểu dáng của nó, nên app không cần theme module hay Tailwind CSS. Các widget này dành cho web app, không dùng được trong native mobile app.

## Cài đặt

1. Tải `ispa-element-mendix-widgets-<version>.zip` ở mục [releases](https://github.com/iSPA-tech/element-mendix-widget/releases) rồi giải nén, hoặc chỉ tải những file `.mpk` bạn cần.
2. Chép các file `.mpk` vào thư mục `widgets` của app Mendix.
3. Trong Studio Pro, chọn **App > Synchronize App Directory**.
4. Tìm widget trong toolbox, ở nhóm **iSPA Element**.

Các widget chưa có trên Mendix Marketplace. Chúng đã được dùng thử trong Studio Pro 11.11 và được build bằng bộ công cụ widget của Mendix 11.16.

{% callout title="Đặt trong data container" %}
Hãy đặt widget bên trong một data container, chẳng hạn data view. Studio Pro báo lỗi khi widget nằm bên ngoài.
{% /callout %}

## Cập nhật

Chép file `.mpk` mới đè lên file cũ rồi đồng bộ lại thư mục app. Sau đó, bấm chuột phải vào widget trong Studio Pro và chọn **Update all widgets**. Nếu bỏ qua bước này, các trang vẫn giữ thuộc tính của phiên bản cũ.

## Màu chung của app

Các widget đọc màu từ biến CSS. Khi bạn đặt các biến này trong phần styling của app, mọi widget đổi theo:

```css
:root {
  --color-primary: #c2410c;
  --color-primary-soft: #ffe4b5;
  --color-primary-ink: #7c2d12;
}
```

Widget chuyển sang chế độ tối khi nằm trong phần tử có class `dark`, thường là `<html>`. Màu đặt trên `:root` cũng áp dụng cho chế độ tối, nên hãy đặt thêm giá trị cho `.dark`. Trang [Theming](/guides/theming) liệt kê tên các biến.

## Màu của một widget

Badge, Tag và Alert có ba cách chọn màu:

| Màu | Khi nào dùng |
| --- | --- |
| Một tên có sẵn, như **Success** | Màu luôn giống nhau |
| **By expression** | Màu phụ thuộc vào dữ liệu. Biểu thức trả về một trong các tên có sẵn, viết thường, ví dụ `if $currentObject/Paid then 'success' else 'warning'`. Tên mà widget không biết sẽ hiện như `'default'`. |
| **Own class** | Theme của bạn có sẵn class chứa màu. Nhập tên class, không kèm dấu chấm. |

```css
.badge-gold {
  background: #fef3c7;
  color: #92400e;
  border-color: #f59e0b;
}
```

Các widget khác có phần chọn màu, như Progress và Switch, có danh sách màu riêng.

Một thuộc tính chỉ hiện trong hộp thoại khi nó có tác dụng. Ví dụ, **Class name** xuất hiện sau khi bạn chọn **Own class**.

## Thuộc tính của widget

[README của bộ widget](https://github.com/iSPA-tech/element-mendix-widget#readme) liệt kê từng widget cùng các thuộc tính. Các [trang component](/components) cho xem hình dáng component và những phím dùng được. Bảng props ở đó dành cho các package viết bằng mã, nên hãy tra tên thuộc tính trong Studio Pro ở README.
