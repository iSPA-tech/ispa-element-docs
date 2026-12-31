---
title: Starter kit
description: Ba ứng dụng nhỏ để chép về và chỉnh sửa, dành cho Vue, React và Laravel Blade, có danh sách, form và đủ các trạng thái tải dữ liệu.
---

Mỗi starter kit là một ứng dụng nhỏ chạy được ngay: danh sách thành viên của một câu lạc bộ giả định. Ba starter kit có các màn hình giống nhau, nằm trong một kho mã là [element-starters](https://github.com/iSPA-tech/element-starters) và phát hành theo giấy phép MIT.

{% callout title="Chưa có đăng nhập và phân quyền" type="warning" %}
Starter kit chưa có cả hai phần này. Hãy bổ sung trước khi đưa ứng dụng lên mạng.
{% /callout %}

## Vue

Vue 3 với TypeScript, Vite và Tailwind CSS. Bạn cần Node.js 22.12 trở lên.

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
npm ci
npm run dev
```

## React

React 19 với TypeScript, Vite và Tailwind CSS cho phần bố cục. Bạn cần Node.js 22.12 trở lên.

```bash
npx degit iSPA-tech/element-starters/react my-app
cd my-app
npm ci
npm run dev
```

## Laravel Blade

Laravel 13 với SQLite, Blade và Alpine.js, không dùng Livewire. Bạn cần PHP 8.3 trở lên có extension SQLite, Composer và Node.js 22.12 trở lên.

```bash
npx degit iSPA-tech/element-starters/laravel-blade my-app
cd my-app
composer install
composer setup
php artisan serve
```

`composer setup` tạo cơ sở dữ liệu, xóa sạch rồi thêm các thành viên giả định. Không chạy lệnh này trên dữ liệu bạn muốn giữ.

## Có sẵn những gì

- Bố cục có thanh điều hướng, giao diện sáng và tối, dùng được từ chiều rộng 360 px.
- Danh sách có tìm kiếm và phân trang.
- Thêm và sửa trong hộp thoại, xóa sau khi xác nhận.
- Kiểm tra dữ liệu tại từng trường, kể cả lỗi do server trả về.
- Các trạng thái đang tải, trống và lỗi, có nút thử lại.
- Các bài test mở ứng dụng trong trình duyệt và thao tác trên đó.

## Kết nối dữ liệu của bạn

Trong starter kit cho Vue và React, mọi phần liên quan đến dữ liệu nằm trong `src/api.ts`: các kiểu dữ liệu, bản ghi giả định và bốn hàm. Bạn giữ nguyên các hàm và thay nội dung bên trong bằng yêu cầu của mình. Starter kit cho Laravel đọc cơ sở dữ liệu qua một controller và một form request.

Để xem những màn hình lớn hơn trước khi bắt đầu, bạn có thể mở trang [Ứng dụng mẫu](/showcase).
