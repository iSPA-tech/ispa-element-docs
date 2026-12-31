---
title: Bắt đầu từ đâu
description: Bốn cách bắt đầu với iSPA Element, dành cho dự án Laravel có sẵn, ứng dụng Vue mới, màn hình CRUD trong React và trang chỉ có HTML với JavaScript.
---

Bạn chọn phần đúng với trường hợp của mình rồi làm lần lượt từ bước đầu đến bước cuối. Nếu không thấy phần nào phù hợp, trang [Chọn package](/getting-started/packages) có danh sách mọi nền tảng.

## Tôi đã có dự án Laravel

Bạn cần PHP 8.3 có `ext-intl`, Laravel 12 hoặc 13, Tailwind CSS 4.2 và Alpine.js 3.13.

1. Trong dự án của bạn, chạy `composer require ispa-tech/element-blade:2026.12.27`.
2. Làm theo trang [Thêm vào dự án Laravel có sẵn](/guides/existing-laravel) cho đến khi có một trang chạy được.
3. Làm bài [CRUD đầu tiên với Laravel Blade](/guides/first-crud-blade) một lần trong thư mục trống, rồi chép những gì cần từ đó sang. Một số bước của bài thay toàn bộ nội dung file, nên bạn đừng làm thẳng trong dự án của mình.
4. Tra cứu những phần cần đến tiếp theo: [CSS](/getting-started/blade#thiet-lap-tailwind), [bảng và phân trang](/getting-started/blade#hien-thi-mot-trang-ban-ghi-tu-eloquent), [form và hộp thoại](/getting-started/blade#form-va-hop-thoai-khi-dang-luu), [thông báo](/getting-started/blade#dung-layout), [kiểm tra dữ liệu](/guides/server-errors#blade).
5. Sau đó đổi sang [màu của bạn](/guides/theming) và chuyển đổi từng trang một.

**Giới hạn.** Bản Blade không có chart, và select của bản này không tải được lựa chọn từ server trong lúc người dùng gõ. Nếu Laravel chỉ trả về JSON hoặc dự án dùng Inertia, bạn hãy chọn package Vue hoặc React.

## Tôi bắt đầu một ứng dụng quản trị mới bằng Vue

Bạn cần Node.js 22.12 trở lên.

1. Chạy `npm create vite@latest my-products -- --template vue-ts --no-interactive`.
2. Làm theo bài [CRUD đầu tiên với Vue](/guides/first-crud-vue). Bài này mở đầu bằng chính lệnh ở trên.
3. Tra cứu những phần cần đến tiếp theo: [CSS](/getting-started/vue#thiet-lap-tailwind), [bảng](/components/table), [form và hộp thoại](/getting-started/vue#form-va-hop-thoai-khi-dang-luu), [thông báo](/getting-started/vue#thong-bao-hop-thoai-xac-nhan-va-theme), [kiểm tra dữ liệu](/guides/server-errors).
4. Khi làm ứng dụng thật, chép [starter kit cho Vue](/starters#vue) về máy. Starter kit có thêm layout, menu và các bài test chạy trong trình duyệt.
5. Tiếp tục với trang [Từ starter kit đến ứng dụng riêng](/guides/from-starter) để đưa dữ liệu của bạn vào, thêm đăng nhập và đổi màu.

**Giới hạn.** Cả bài hướng dẫn lẫn starter kit đều chưa có đăng nhập. Ứng dụng Nuxt chưa được kiểm tra.

## Tôi cần một màn hình CRUD trong React

Dự án mới cần Node.js 22.12 trở lên, còn dự án có sẵn cần React 18 trở lên.

1. Với dự án mới, chạy `npm create vite@latest my-products -- --template react-ts --no-interactive` rồi làm theo bài [CRUD đầu tiên với React](/guides/first-crud-react). Bài này mở đầu bằng chính lệnh đó.
2. Với dự án có sẵn, làm theo trang [Bắt đầu với React và Next.js](/getting-started/react) cho đến khi có một button hiển thị đúng màu. Sau đó làm bài hướng dẫn một lần trong thư mục trống, rồi chép `src/api.ts`, `src/ProductDialog.tsx` và những phần cần dùng trong `src/App.tsx` sang. Các class bố cục trong những file này cần Tailwind CSS 4.
3. Tra cứu những phần cần đến tiếp theo: [CSS](/getting-started/react#nap-css), [bảng](/components/table), [form và hộp thoại](/getting-started/react#form-va-hop-thoai-khi-dang-luu), [thông báo](/getting-started/react#thong-bao-hop-thoai-xac-nhan-va-theme), [kiểm tra dữ liệu](/guides/server-errors#react).
4. Sau đó kết nối với API của bạn, hoặc làm tiếp từ [starter kit cho React](/starters#react).

**Giới hạn.** Không có component nào tự kiểm tra các trường của form, nên bạn phải tự viết phần này hoặc dùng một thư viện form. Package cũng chưa có menu, dropdown, upload và chart.

## Tôi chỉ dùng HTML và JavaScript

Bạn chỉ cần một trình soạn thảo văn bản. Riêng bài hướng dẫn cần thêm Node.js 22.12 trở lên vì có kèm một server nhỏ.

1. Lưu [ví dụ đầu tiên](/getting-started/html#dung-thu) thành một file rồi mở bằng trình duyệt. Bước này không cần chạy lệnh nào.
2. Làm theo bài [CRUD đầu tiên với HTML thuần](/guides/first-crud-html). Lệnh đầu tiên của bài là `mkdir my-products`.
3. Tra cứu những phần cần đến tiếp theo: [CSS](/guides/theming#anh-xa-bang-mau-khi-khong-co-tailwind-css), [bảng](/components/table), [form và kiểm tra dữ liệu](/getting-started/html#form), [hộp thoại](/getting-started/html#hop-thoai), [thông báo](/guides/first-crud-html#5-viet-script).
4. Sau đó kết nối với API của bạn và chép thêm markup từ các [trang component](/components).

**Giới hạn.** Package không có script cho phân trang và thông báo, nên bài hướng dẫn tự viết cả hai. Package cũng chưa có menu, dropdown, upload và chart.

## Dành cho cả bốn trường hợp

- Nếu dự án có CSS riêng, hãy đọc [Dùng trong dự án có CSS riêng](/guides/existing-project) trước khi nạp CSS của thư viện.
- Nếu giao diện hiển thị không đúng, hãy xem trang [Xử lý sự cố](/guides/troubleshooting).
- Trước khi đưa lên mạng, hãy đọc [Trình duyệt được hỗ trợ và giới hạn đã biết](/guides/browser-support), vì phần lớn các bài kiểm tra chỉ chạy trên Chromium.
