---
title: Từ starter kit đến ứng dụng riêng
description: Những gì cần thay đổi trong starter kit, và thứ tự thực hiện, để có ứng dụng của riêng bạn. Bài viết đi qua dữ liệu, đăng nhập, tên và màu sắc, đưa lên mạng và các phiên bản sau này.
---

[Starter kit](/starters) là một ứng dụng nhỏ chạy được ngay, nhưng dữ liệu là giả định và chưa có đăng nhập. Trang này hướng dẫn bạn từng bước biến nó thành ứng dụng của mình. Sau mỗi bước ứng dụng vẫn chạy được, nên bạn hãy commit theo từng bước.

Còn nếu muốn hiểu từng dòng mã, bạn có thể tự viết ứng dụng từ thư mục trống [với Vue](/guides/first-crud-vue), [với React](/guides/first-crud-react) hoặc [với Laravel Blade](/guides/first-crud-blade).

## 1. Chép về và đưa vào git

```bash
npx degit iSPA-tech/element-starters/vue my-app
cd my-app
git init
git add .
git commit -m "Start from the Vue starter"
```

Nếu dùng framework khác, bạn thay `vue` bằng `react` hoặc `laravel-blade`. Sau đó khởi động ứng dụng theo hướng dẫn trong file README của thư mục. README cũng cho biết từng file dùng để làm gì, còn `AGENTS.md` ghi lại những thông tin đó cho coding agent.

## 2. Đặt tên của bạn

| Cần sửa | Vue và React | Laravel Blade |
| --- | --- | --- |
| Tên trên trang | Tìm `Riverside Cycling Club` trong `index.html` và `src` | `APP_NAME` trong `.env` và `.env.example` |
| Tên dự án | `name` trong `package.json` | `name` trong `composer.json` và `package.json` |
| Menu | `src/components/MainMenu.vue` hoặc `MainMenu.tsx` | `resources/views/components/navigation.blade.php` |

Các bài test trên trình duyệt cũng tìm một số dòng chữ trong đó. Hãy sửa test cùng lúc với giao diện, để sau này test vẫn báo được khi có phần bị hỏng.

## 3. Đưa dữ liệu của bạn vào

**Vue và React.** Chỉ `src/api.ts` biết dữ liệu đến từ đâu. Trong file này, phía trên dòng `Mock` là các kiểu dữ liệu, còn phía dưới là các bản ghi giả định và những hàm mà các trang gọi đến.

1. Sửa các kiểu dữ liệu cho khớp với bản ghi của bạn, rồi chạy `npm run build` để tìm ra những chỗ không còn khớp.
2. Sửa các cột của danh sách và các trường trong hộp thoại. Trên điện thoại, bảng hiển thị chính những cột đó thành các cặp nhãn và giá trị. Nếu chiều cao của dòng thay đổi, hãy chỉnh theo cả hai chiều cao của khung chờ màu xám trong trang, để nội dung không bị nhảy sau lần tải đầu tiên.
3. Thay toàn bộ phần dưới dòng `Mock` bằng các yêu cầu gửi đến server của bạn. README của starter kit có sẵn đoạn mã này và cho biết server cần trả về những gì.

Bạn chưa cần đến server ở hai bước đầu.

Khi cần danh sách thứ hai, bạn sao chép từ danh sách đầu tiên, gồm trang, hộp thoại, các hàm, phần truy vấn trên địa chỉ, route và dòng trong menu. README của starter kit ghi các bước ở mục "Where things are".

**Laravel Blade.** Hãy lần theo đường đi của một bản ghi trong ứng dụng: từ migration, model, các quy tắc trong `app/Http/Requests`, controller cho đến view. Bạn sửa theo đúng thứ tự này và chạy `composer test` sau mỗi phần. Riêng lệnh `composer reset-database` xóa toàn bộ dữ liệu rồi tạo lại các bảng.

**Kiểm tra trên server.** Phần kiểm tra trong trang chỉ nhằm giúp người đang nhập liệu. Bất kỳ ai cũng có thể gửi yêu cầu mà không cần mở trang, vì vậy server phải kiểm tra lại mọi giá trị.

## 4. Thêm đăng nhập

Các starter kit chưa có đăng nhập vì phần này phụ thuộc vào server của bạn. Bạn cần làm đủ ba việc dưới đây, và việc ẩn một nút trên giao diện không thay được việc nào trong số đó:

1. Người dùng phải chứng minh mình là ai.
2. Server từ chối mọi yêu cầu chưa đăng nhập.
3. Với từng thao tác, server kiểm tra xem người này có được phép thực hiện hay không.

**Laravel Blade.** Với dự án mới, [starter kit của Laravel](https://laravel.com/docs/starter-kits) có sẵn phần đăng nhập. Nếu muốn tự viết một phần đăng nhập nhỏ, bạn làm theo trang [Authentication](https://laravel.com/docs/authentication). Tiếp theo, đặt các route trong `routes/web.php` sau middleware `auth`, rồi quy định ai được làm gì trong `authorize()` của các form request và trong [policy](https://laravel.com/docs/authorization). Thao tác xóa không có form request nên bạn phải kiểm tra quyền ngay trong controller.

**Vue và React.** Việc đăng nhập do API của bạn đảm nhận:

- Nếu API viết bằng Laravel, [Sanctum](https://laravel.com/docs/sanctum) giữ phiên đăng nhập trong cookie nên trình duyệt không phải lưu token. Với server khác, hãy làm theo tài liệu của server đó.
- Những gì phần đăng nhập cần gửi kèm, chẳng hạn một header, được thêm vào hàm `send` của `src/api.ts`. Hàm này cũng là nơi nhận được status 401, và khi đó bạn chuyển người dùng đến trang đăng nhập.
- Để khách chưa đăng nhập không vào được các trang bên trong, bạn dùng [navigation guard của Vue Router](https://router.vuejs.org/guide/advanced/navigation-guards.html), hoặc [middleware của React Router](https://reactrouter.com/how-to/middleware) nếu đang dùng một chế độ có hỗ trợ. Bước này chỉ giúp người dùng thuận tiện hơn, còn việc bảo vệ thật sự nằm ở server.

Bản thân trang đăng nhập chỉ cần hai trường và một nút của thư viện. Hãy đặt `autocomplete="username"` và `autocomplete="current-password"` cho hai trường này để trình quản lý mật khẩu điền được.

## 5. Dùng màu của bạn

Bạn đặt các token ở cuối file CSS, tức là `src/style.css` hoặc `resources/css/app.css`. README của starter kit có một ví dụ để chép. Cả component lẫn các utility như `bg-surface` đều đọc những token này, ở giao diện sáng cũng như giao diện tối. Tên của mọi token có ở trang [Theming](/guides/theming).

Sau mỗi lần đổi màu, hãy kiểm tra lại độ tương phản: chữ cần đạt 4.5:1 so với nền, ở cả hai giao diện.

## 6. Bỏ những phần không cần

Khi xóa một trang không dùng, bạn nhớ xóa cả dòng tương ứng trong router và trong menu. Riêng starter kit cho Vue và React có hai công tắc `?fail=1` và `?empty=1`, chúng sẽ mất theo khi bạn bỏ dữ liệu giả định.

Các bài test trên trình duyệt cũng cần được sửa cùng với trang. Chúng mở ứng dụng, thao tác bằng bàn phím và kiểm tra bằng axe, kể cả ở chiều rộng 390 px. Hiếm có loại test nào tốn ít công mà phát hiện được nhiều lỗi như vậy.

## 7. Đưa lên mạng

**Vue và React.** Lệnh `npm run build` ghi các file hoàn chỉnh vào `dist/`, và web server nào cũng phục vụ được các file này. [Hướng dẫn của Vite](https://vite.dev/guide/static-deploy.html) có cách làm với những dịch vụ thông dụng. Có hai thiết lập rất dễ quên:

- Địa chỉ như `/members` không ứng với file nào trên server. Bạn cần cấu hình để server trả về `index.html` cho những địa chỉ mà nó không biết, nếu không người dùng sẽ gặp lỗi 404 khi tải lại trang.
- Phần proxy trong `vite.config.ts` chỉ hoạt động trong lúc phát triển. Khi đưa lên mạng, web server phải chuyển `/api` đến API của bạn.

**Laravel Blade.** Bạn làm theo trang [Deployment](https://laravel.com/docs/deployment) của Laravel. Đặt `APP_ENV=production` và `APP_DEBUG=false`, trỏ web server vào `public/`, sau đó chạy `npm run build` và `php artisan migrate --force`. Không thêm dữ liệu giả định vào bản này.

Trước khi có người dùng thật, hãy chắc chắn rằng đăng nhập hoạt động, yêu cầu chưa đăng nhập bị từ chối, và cơ sở dữ liệu có bản sao lưu mà bạn đã thử khôi phục một lần. Bạn cũng cần mở thử các trang chính trên những trình duyệt mà người dùng của bạn sử dụng, vì các starter kit [chỉ được kiểm thử trên Chromium](/guides/browser-support).

## 8. Chuyển sang phiên bản mới hơn

Mọi phiên bản package trong starter kit đều được ghim chính xác nên không có gì tự thay đổi. Để nâng cấp iSPA Element:

1. Đọc trang [Nâng cấp](/guides/upgrading), phần ghi các phiên bản nằm giữa bản của bạn và bản mới.
2. Commit những gì đang làm, rồi đổi mọi package iSPA Element về cùng một số phiên bản. Lệnh `npx @ispa-tech/element-codemod check` cho biết dự án đang có những gì, còn lệnh `upgrade` được giải thích ở trang Nâng cấp.
3. Với dự án Laravel, chạy thêm `composer require ispa-tech/element-blade:<version>` và `php artisan view:clear`.
4. Build, chạy các bài test rồi mở xem lại những trang quan trọng nhất.

Bản bạn chép về không còn liên kết với starter kit gốc. Các phiên bản mới của starter kit không ảnh hưởng đến ứng dụng của bạn, và bạn cũng không cần đến chúng, vì ngay từ thay đổi đầu tiên đó đã là mã nguồn của bạn.
