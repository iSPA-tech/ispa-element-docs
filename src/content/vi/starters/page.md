---
title: Starter kit
description: Ba ứng dụng nhỏ cho Vue, React và Laravel Blade để bạn chép về và sửa tiếp, đã có danh sách, form và đủ các trạng thái khi tải dữ liệu.
---

Mỗi starter kit là một ứng dụng nhỏ chạy được ngay, dùng để quản lý danh sách thành viên của một câu lạc bộ giả định. Cả ba có cùng danh sách và cùng hộp thoại, nằm chung trong repository [element-starters](https://github.com/iSPA-tech/element-starters) và phát hành theo giấy phép MIT.

{% callout title="Chưa có đăng nhập và phân quyền" type="warning" %}
Starter kit không có sẵn hai phần này, nên bạn cần tự bổ sung trước khi đưa ứng dụng lên mạng.
{% /callout %}

{% screenshot name="starters" alt="Danh sách thành viên với ô tìm kiếm, bảng, số trang và menu ở cạnh trái" caption="Starter kit cho Laravel Blade. Bản Vue và React có giao diện tương tự." /%}

Các lệnh dưới đây chép starter kit vào thư mục mới `my-app`. Nếu npm hỏi có cài `degit` không, bạn chọn đồng ý. Lệnh cuối cùng in ra một địa chỉ, mở địa chỉ đó trong trình duyệt là bạn thấy danh sách thành viên.

## Vue

Starter kit này dùng Vue 3 với TypeScript, Vite và Tailwind CSS. Bạn cần Node.js 22.12 trở lên.

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
npm ci
npm run dev
```

## React

Starter kit này dùng React 19 với TypeScript, Vite, và Tailwind CSS cho phần bố cục. Bạn cần Node.js 22.12 trở lên.

```bash
npx degit iSPA-tech/element-starters/react my-app
cd my-app
npm ci
npm run dev
```

## Laravel Blade

Starter kit này dùng Laravel 13 với SQLite, Blade và Alpine.js, không dùng Livewire. Bạn cần PHP 8.3 trở lên có extension `intl` và `pdo_sqlite`, Composer và Node.js 22.12 trở lên.

```bash
npx degit iSPA-tech/element-starters/laravel-blade my-app
cd my-app
composer install
composer setup
php artisan serve
```

`composer setup` tạo những gì còn thiếu, gồm file `.env`, cơ sở dữ liệu với các bảng đã có thành viên giả định, và CSS đã build. Nếu đã có dữ liệu từ trước, lệnh này giữ nguyên. Còn `composer reset-database` xóa toàn bộ dữ liệu rồi thêm lại các thành viên giả định.

## Có sẵn những gì

- Bố cục có thanh điều hướng, giao diện sáng và tối, dùng được từ chiều rộng 360 px.
- Danh sách có tìm kiếm và phân trang. Trên điện thoại, bảng hiển thị mỗi bản ghi thành các cặp nhãn và giá trị.
- Thêm và sửa trong hộp thoại, xóa sau khi người dùng xác nhận.
- Kiểm tra dữ liệu tại từng trường, kể cả lỗi do server trả về.
- Trạng thái trống và trạng thái lỗi có nút thử lại, riêng bản Vue và React có thêm trạng thái đang tải.
- Các bài test mở ứng dụng trong trình duyệt rồi thao tác như người dùng.

## Kết nối dữ liệu của bạn

Trong starter kit cho Vue và React, mọi thứ liên quan đến dữ liệu đều nằm trong `src/api.ts`, gồm các kiểu dữ liệu, bản ghi giả định và những hàm mà các trang gọi. Bạn giữ nguyên tên hàm và thay nội dung bên trong bằng yêu cầu gửi đến server của mình. Còn starter kit cho Laravel đọc cơ sở dữ liệu qua một controller và một form request.

Trang [Từ starter kit đến ứng dụng riêng](/guides/from-starter) hướng dẫn từng bước, từ kết nối dữ liệu, thêm đăng nhập, đổi tên và màu sắc đến đưa lên mạng và cập nhật phiên bản sau này. Nếu muốn tự viết một ứng dụng như vậy từ dòng đầu tiên, bạn có bài hướng dẫn cho [Vue](/guides/first-crud-vue), [React](/guides/first-crud-react) và [Laravel Blade](/guides/first-crud-blade).

Nếu muốn xem những màn hình lớn hơn trước khi bắt đầu, hãy mở trang [Ứng dụng mẫu](/showcase).
