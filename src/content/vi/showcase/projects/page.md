---
title: Quản lý dự án và công việc
description: Dự án và công việc của một nhóm nhỏ, làm bằng React và iSPA Element. Bạn có thể dùng danh sách và bảng công việc ngay trong trình duyệt rồi xem mã nguồn.
---

Mỗi sáng, một nhóm nhỏ cần biết việc nào đang trễ, ai phụ trách việc gì và tiếp theo phải làm gì. Ứng dụng này cho họ xem những điều đó trên một danh sách và một bảng công việc dùng chung bộ lọc.

{% application id="projects" alt="Bảng công việc với các cột từ To do đến Done" /%}

## Chức năng

| Màn hình | Công dụng |
| --- | --- |
| Overview | Các con số dẫn đến danh sách tương ứng, việc trễ hạn, dự án đang chạy, số việc còn mở của từng người |
| All tasks | Danh sách hoặc bảng công việc, có tìm kiếm, lọc theo dự án, người phụ trách, mức ưu tiên và hạn, sắp xếp và phân trang |
| Trang công việc | Trạng thái, người phụ trách, hạn, mức ưu tiên, mô tả và lịch sử |
| Projects | Tiến độ, trạng thái và thành viên của từng dự án |
| Trang dự án | Các công việc của dự án, xem theo danh sách hoặc bảng |

Nội dung tìm kiếm, bộ lọc, kiểu xem và số trang đều nằm trong địa chỉ, nên khi mở lại đường dẫn hoặc tải lại trang, bạn vẫn thấy đúng những công việc đó.

{% screenshot name="projects-form" alt="Hộp thoại thêm công việc với thông báo tại hai trường còn trống" caption="Thêm một công việc. Thông báo nằm ngay tại trường cần nhập." /%}

{% screenshot name="projects-phone" alt="Ba màn hình của ứng dụng trên điện thoại: tổng quan, danh sách công việc và bảng công việc" caption="Trên điện thoại, bảng công việc hiển thị từng cột một." /%}

## Một số tình huống bạn có thể thử

- Chuyển một thẻ trên bảng bằng ô chọn trên thẻ, dùng được cả với bàn phím, hoặc kéo thẻ bằng chuột. Sau đó, bạn có thể hoàn tác ngay trong thông báo vừa hiện.
- Hoàn thành một dự án vẫn còn việc đang mở. Ứng dụng sẽ cho biết còn thiếu điều gì.
- Đặt hạn của công việc sau ngày kết thúc dự án. Form sẽ nhắc bạn nhưng vẫn cho lưu.
- Trong mục **Demo tools**, cho server báo lỗi khi bạn lưu. Hộp thoại vẫn giữ nguyên những gì bạn đã nhập.
- Xóa một dự án. Bạn phải gõ mã của dự án để xác nhận.

Nút **Reset demo data** khôi phục lại toàn bộ dữ liệu ban đầu.

## Chạy trên máy của bạn

Bạn cần Node.js 22.12 trở lên.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/project-tasks
npm ci
npm run dev
```

Các form dùng hook của package React, xem [Form trong React](/guides/react-form). File README trong thư mục này ghi rõ những phần ứng dụng tự làm vì package chưa có sẵn.

## Giới hạn

- Ứng dụng không có server, không có đăng nhập và chỉ có một người dùng giả định. Dữ liệu được lưu trong bộ nhớ của trình duyệt, vì vậy bạn không nên nhập thông tin mật.
- Thẻ chỉ kéo được bằng chuột. Trên màn hình cảm ứng hoặc khi dùng bàn phím, bạn dùng ô chọn trên thẻ.
- Ứng dụng không có bình luận, tệp đính kèm và thông báo.
- Giao diện của ứng dụng là tiếng Anh.
- Ứng dụng mới được kiểm thử trên Chromium, chưa thử trên Safari, Firefox và trình đọc màn hình.
