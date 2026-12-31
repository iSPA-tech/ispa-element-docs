---
title: Từ starter kit đến ứng dụng riêng
description: Cần thay đổi gì trong starter kit, theo thứ tự nào, để có ứng dụng của riêng bạn. Dữ liệu, đăng nhập, tên và màu sắc, đưa lên mạng và các phiên bản sau này.
---

[Starter kit](/starters) là một ứng dụng nhỏ chạy được ngay, dùng dữ liệu giả định và chưa có đăng nhập. Trang này hướng dẫn từng bước để biến nó thành ứng dụng của bạn. Sau mỗi bước ứng dụng vẫn chạy được, vì vậy bạn nên commit sau từng bước.

Nếu muốn hiểu từng dòng mã, bạn có thể tự viết một ứng dụng từ thư mục trống: [với Vue](/guides/first-crud-vue), [với React](/guides/first-crud-react) hoặc [với Laravel Blade](/guides/first-crud-blade).

## 1. Chép về và đưa vào git

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
git init
git add .
git commit -m "Start from the Vue starter"
```

Thay `vue` bằng `react` hoặc `laravel-blade` nếu cần. Sau đó khởi động ứng dụng theo README trong thư mục. File này cũng cho biết mỗi file dùng để làm gì, còn `AGENTS.md` cung cấp cùng thông tin đó cho coding agent.

## 2. Đặt tên của bạn

| Cần sửa | Vue và React | Laravel Blade |
| --- | --- | --- |
| Tên trên trang | Tìm `Riverside Cycling Club` trong `index.html` và `src` | `APP_NAME` trong `.env` và `.env.example` |
| Tên dự án | `name` trong `package.json` | `name` trong `composer.json` và `package.json` |
| Menu | `src/components/MainMenu.vue` hoặc `MainMenu.tsx` | `resources/views/components/navigation.blade.php` |

Các bài test trên trình duyệt cũng tìm một số nội dung này. Hãy sửa chúng cùng lúc, để bài test vẫn báo cho bạn khi có phần bị hỏng.

## 3. Đưa dữ liệu của bạn vào

**Vue và React.** Chỉ `src/api.ts` biết dữ liệu đến từ đâu. Phía trên dòng `Mock` là các kiểu dữ liệu, phía dưới là các bản ghi giả định và những hàm mà các trang gọi.

1. Đổi các kiểu dữ liệu theo bản ghi của bạn, rồi chạy `npm run build` để biết những chỗ không còn khớp.
2. Đổi các cột của danh sách, các thẻ hiển thị thay cho bảng trên điện thoại và các trường của hộp thoại. Nếu chiều cao của dòng thay đổi, hãy chỉnh cả hai chiều cao của khung chờ màu xám trong trang, để nội dung không bị nhảy sau lần tải đầu tiên.
3. Thay toàn bộ phần dưới dòng `Mock` bằng yêu cầu gửi đến server của bạn. README của starter kit có sẵn đoạn mã này và cho biết server cần trả lời những gì.

Hai bước đầu chưa cần đến server.

Muốn có danh sách thứ hai, bạn sao chép danh sách đầu tiên: trang, hộp thoại, các hàm, phần truy vấn trên địa chỉ, route và dòng trong menu. README của starter kit ghi các bước ở mục "Where things are".

**Laravel Blade.** Hãy đi theo đường của một bản ghi trong ứng dụng: migration, model, các quy tắc trong `app/Http/Requests`, controller rồi đến view. Sửa theo đúng thứ tự này và chạy `composer test` sau mỗi phần. `composer reset-database` xóa toàn bộ dữ liệu và tạo lại các bảng.

**Kiểm tra trên server.** Phần kiểm tra trong trang giúp người đang nhập liệu. Tuy nhiên, bất kỳ ai cũng có thể gửi yêu cầu mà không cần mở trang, vì vậy server phải kiểm tra lại mọi giá trị.

## 4. Thêm đăng nhập

Các starter kit chưa có đăng nhập, vì phần này phụ thuộc vào server của bạn. Bạn cần đủ ba việc dưới đây; ẩn một button không thay thế được việc nào:

1. Người dùng chứng minh mình là ai.
2. Server từ chối mọi yêu cầu chưa đăng nhập.
3. Với từng thao tác, server kiểm tra người này có được phép thực hiện hay không.

**Laravel Blade.** [Starter kit của Laravel](https://laravel.com/docs/starter-kits) có sẵn phần đăng nhập cho dự án mới, còn trang [Authentication](https://laravel.com/docs/authentication) hướng dẫn tự viết một phần đăng nhập nhỏ. Đặt các route trong `routes/web.php` sau middleware `auth`. Sau đó quy định ai được làm gì trong `authorize()` của các form request và trong [policy](https://laravel.com/docs/authorization). Thao tác xóa không có form request, vì vậy hãy kiểm tra quyền ngay trong controller.

**Vue và React.** Phần đăng nhập thuộc về API của bạn:

- Nếu API viết bằng Laravel, [Sanctum](https://laravel.com/docs/sanctum) giữ phiên đăng nhập trong cookie, nên trình duyệt không phải lưu token. Nếu không dùng Laravel, hãy làm theo tài liệu của server bạn dùng.
- Thêm những gì phần đăng nhập cần, chẳng hạn một header, vào hàm `send` của `src/api.ts`. Đây cũng là nơi bạn nhận được status 401: hãy chuyển người dùng đến trang đăng nhập.
- Chặn khách truy cập vào các trang bên trong bằng [navigation guard của Vue Router](https://router.vuejs.org/guide/advanced/navigation-guards.html), hoặc bằng [middleware của React Router](https://reactrouter.com/how-to/middleware) nếu bạn dùng một chế độ có hỗ trợ. Việc này chỉ để người dùng thuận tiện hơn. Phần bảo vệ thật sự nằm trên server.

Trang đăng nhập chỉ cần hai trường và một button của thư viện. Hãy đặt `autocomplete="username"` và `autocomplete="current-password"` cho hai trường, để trình quản lý mật khẩu điền được.

## 5. Dùng màu của bạn

Đặt các token ở cuối file CSS, là `src/style.css` hoặc `resources/css/app.css`. README của starter kit có một ví dụ để bạn chép. Các component và các utility như `bg-surface` đều đọc những token này, ở cả giao diện sáng và tối. Trang [Theming](/guides/theming) liệt kê mọi tên.

Hãy kiểm tra độ tương phản sau mỗi lần đổi: chữ cần đạt 4.5:1 so với nền, ở cả hai giao diện.

## 6. Bỏ những phần không cần

Khi xóa một trang không dùng, hãy xóa cả dòng tương ứng trong router và trong menu. Trong starter kit cho Vue và React, hai công tắc `?fail=1` và `?empty=1` được bỏ cùng với dữ liệu giả định.

Hãy sửa các bài test trên trình duyệt cùng với các trang. Chúng mở ứng dụng, thao tác bằng bàn phím và kiểm tra bằng axe, kể cả ở chiều rộng 390 px. Ít bài test nào khác phát hiện được nhiều lỗi như vậy với ít công sức như vậy.

## 7. Đưa lên mạng

**Vue và React.** `npm run build` ghi các file hoàn chỉnh vào `dist/`. Web server nào cũng phục vụ được các file này; [hướng dẫn của Vite](https://vite.dev/guide/static-deploy.html) có những dịch vụ thông dụng. Có hai thiết lập dễ bị quên:

- Một địa chỉ như `/members` không phải là file. Server cần trả về `index.html` cho những địa chỉ mà nó không biết, nếu không người dùng sẽ gặp lỗi 404 khi tải lại trang.
- Phần proxy trong `vite.config.ts` chỉ hoạt động khi phát triển. Khi đưa lên mạng, web server phải chuyển `/api` đến API của bạn.

**Laravel Blade.** Làm theo trang [Deployment](https://laravel.com/docs/deployment) của Laravel. Đặt `APP_ENV=production` và `APP_DEBUG=false`, trỏ web server vào `public/`, chạy `npm run build` và `php artisan migrate --force`, và không thêm dữ liệu giả định.

Trước khi người dùng thật đầu tiên vào ứng dụng, hãy chắc chắn rằng: đăng nhập hoạt động, yêu cầu chưa đăng nhập bị từ chối, cơ sở dữ liệu có bản sao lưu mà bạn đã thử khôi phục một lần, và bạn đã mở thử các trang chính trên những trình duyệt mà người dùng của bạn sử dụng. Các starter kit [chỉ được kiểm thử trên Chromium](/guides/browser-support).

## 8. Chuyển sang phiên bản mới hơn

Mọi phiên bản trong starter kit đều được ghim chính xác, nên không có gì tự thay đổi. Để nâng cấp iSPA Element:

1. Đọc trang [Nâng cấp](/guides/upgrading), phần dành cho các phiên bản nằm giữa bản của bạn và bản mới.
2. Commit những gì đang làm, rồi đổi mọi package iSPA Element về cùng một số. `npx @ispa-tech/element-codemod check` cho biết bạn đang có gì, và trang trên cũng giải thích lệnh `upgrade`.
3. Với dự án Laravel, chạy thêm `composer require ispa-tech/element-blade:<version>` và `php artisan view:clear`.
4. Build, chạy các bài test và xem lại những trang quan trọng nhất.

Bản chép về không còn liên kết với starter kit gốc. Các phiên bản mới của starter kit không ảnh hưởng đến ứng dụng của bạn, và bạn cũng không cần đến chúng: từ thay đổi đầu tiên, đó là mã nguồn của bạn.
