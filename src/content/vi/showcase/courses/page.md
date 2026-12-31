---
title: Đăng ký khóa học
description: Quầy ghi danh của một trung tâm đào tạo nhỏ, làm bằng Laravel, Blade và iSPA Element. Bạn có thể xem đoạn phim ngắn về công việc chính rồi chạy ứng dụng với SQLite.
---

Một phụ huynh gọi đến hỏi lớp gốm thứ Ba còn chỗ không. Trong lúc phụ huynh vẫn giữ máy, người trực quầy phải tìm lớp, xem còn chỗ hay không, rồi ghi tên học viên vào lớp hoặc vào danh sách chờ. Ứng dụng này được làm cho những cuộc gọi như vậy.

{% application id="courses" alt="Trang của một khóa học còn một chỗ trống, kèm danh sách học viên và danh sách chờ" /%}

{% walkthrough name="courses" label="Phim 35 giây, không có tiếng: một khóa học đã đủ người, một lượt ghi vào danh sách chờ, một chỗ bị hủy và người kế tiếp" caption="Lan được ghi vào danh sách chờ của một khóa đã đủ người. Sau đó có người hủy chỗ, ứng dụng cho biết ai là người kế tiếp và một nút bấm chuyển chỗ cho người đó. Phim dài 35 giây, không có tiếng." /%}

## Chức năng

| Màn hình | Công dụng |
| --- | --- |
| Today | Tìm khóa học, xem chỗ trống đang có người chờ và các khóa bắt đầu trong bảy ngày tới |
| Courses | Tìm theo tên, thứ trong tuần, giáo viên hoặc phòng, lọc theo trạng thái và học kỳ, mỗi trang 10 khóa |
| Trang khóa học | Học viên, danh sách chờ theo thứ tự, ghi chú cuộc gọi và các thay đổi gần nhất |
| Enrol a student | Hộp thoại tìm học viên rồi cho chọn một chỗ trong lớp hoặc danh sách chờ |
| Students | Học viên và các khóa họ đang học |
| List for the teacher | Trang để in, có ô điểm danh cho từng buổi |

{% screenshot name="courses-list" alt="Danh sách khóa học với ô tìm kiếm, hai bộ lọc, thanh số chỗ ở từng dòng và số trang" caption="Trang 2 của danh sách khóa học. Các số trang là liên kết do Laravel tạo." /%}

{% screenshot name="courses-enrol" alt="Hộp thoại ghi danh với hai học viên tìm được và lựa chọn giữa một chỗ trong lớp và danh sách chờ" caption="Ghi danh. Trong lúc bạn gõ tên, select hỏi server để tìm học viên." /%}

{% screenshot name="courses-phone" alt="Ba màn hình của ứng dụng trên điện thoại: hôm nay, một khóa học và hộp thoại ghi danh" caption="Trên điện thoại, mỗi dòng của bảng thành một khối gồm các cặp nhãn và giá trị." /%}

## Laravel và component phối hợp ra sao

**Bảng nhận thẳng paginator.** Controller gọi `paginate(10)`, bảng nhận paginator qua `data-source`, còn component phân trang bên dưới tạo các liên kết thông thường với `?page=2`. Nhờ vậy, việc chuyển trang vẫn hoạt động khi không có JavaScript.

**Thông báo lỗi lấy từ validator.** Khi dữ liệu không hợp lệ, form request hoặc `ValidationException` đưa người dùng quay lại form, và `<x-ispa::form-item name="seats">` hiển thị thông báo đầu tiên của `seats` ngay dưới trường đó. Toàn bộ thông báo cũng được liệt kê ở đầu form.

{% screenshot name="courses-error" alt="Form khóa học sau khi bị từ chối lưu: phần tóm tắt lỗi ở đầu và thông báo dưới trường Seats" caption="Mười ba người đã có chỗ nên khóa học không thể giảm xuống còn mười chỗ. Quy tắc này nằm ở server." /%}

**Giới hạn số chỗ được kiểm tra trên server.** Mỗi thay đổi ghi danh là một transaction, và tất cả nằm trong một class. Câu lệnh đầu tiên ghi vào dòng của khóa học, nhờ đó yêu cầu thứ hai phải đợi rồi mới đọc được số chỗ mới. Một bài test gửi sáu yêu cầu cùng lúc cho chỗ cuối cùng và chỉ một yêu cầu thành công. Bài test này mới chạy trên SQLite, chưa chạy trên MySQL hay PostgreSQL.

Mẫu [Bảng phân trang từ server](/patterns#server-pagination) và hướng dẫn [CRUD đầu tiên với Blade](/guides/first-crud-blade) trình bày những bước tương tự trong một ví dụ nhỏ hơn.

## Chạy trên máy của bạn

Bạn cần PHP 8.3 trở lên với hai extension `intl` và `pdo_sqlite`, Composer, và Node.js 22.12 trở lên. Cơ sở dữ liệu là một file SQLite nên bạn không phải cài máy chủ cơ sở dữ liệu.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/course-registration
composer install
composer setup
php artisan serve
```

Sau đó bạn mở `http://127.0.0.1:8000`. Lệnh `composer setup` tạo file `.env`, cơ sở dữ liệu, dữ liệu mẫu và assets, còn `composer reset-database` xóa mọi thứ bạn đã nhập rồi khôi phục dữ liệu mẫu.

## Giới hạn

- Ứng dụng không có bản trực tuyến và trang này cũng không có bản dùng thử, vì mỗi trang đều do Laravel tạo trên server.
- Ứng dụng không có đăng nhập và phân quyền. Người trực quầy được chọn từ một danh sách.
- Ứng dụng không phát hiện hai khóa học trùng phòng, trùng giờ và cũng không biết ngày nghỉ lễ.
- Chỗ trống không tự chuyển cho người kế tiếp, vì cần có người gọi điện hỏi trước.
- Việc ghi danh cần JavaScript.
- Các bài test trên trình duyệt mới chạy trên Chromium.
- Danh sách khóa học không ghi năm của ngày bắt đầu, kể cả khi khóa học kết thúc vào năm sau.
