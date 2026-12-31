---
title: Quản lý thư viện
description: Quầy mượn trả sách làm bằng Vue và iSPA Element. Bạn có thể cho mượn, nhận trả, gia hạn ngay trong trình duyệt rồi xem mã nguồn.
---

Ứng dụng này được làm cho lúc thủ thư vừa có bạn đọc đứng trước quầy, vừa có một chồng sách mới được trả. Vì vậy, màn hình đầu tiên cho biết ngay phiếu nào quá hạn hoặc đến hạn trong ngày, và phần lớn thao tác chỉ gồm một hoặc hai bước.

{% application id="library" alt="Màn hình Today của thư viện, phía trên là các con số, phía dưới là các phiếu quá hạn" /%}

## Chức năng

| Màn hình | Công dụng |
| --- | --- |
| Today | Các phiếu quá hạn hoặc đến hạn trong ngày, với thao tác nhận trả và gia hạn |
| Lend a book | Chọn bạn đọc và sách, kiểm tra ngày, thêm bạn đọc mới ngay tại chỗ |
| Loans and returns | Tìm theo bạn đọc, số thẻ, tên sách hoặc ISBN |
| Books | Tìm kiếm và lọc, thêm, sửa, xóa |
| Readers | Tài khoản, sách đang mượn, lịch sử và khóa thẻ |

{% screenshot name="library-lend" alt="Form cho mượn sách với danh sách bạn đọc khớp với chữ vừa gõ" caption="Cho mượn sách. Danh sách hiển thị những bạn đọc khớp với chữ vừa gõ." /%}

{% screenshot name="library-phone" alt="Ba màn hình của thư viện trên điện thoại: Today, danh sách phiếu mượn và trang của một bạn đọc" caption="Trên điện thoại, mỗi bảng chuyển thành một cột, thông tin và các nút của từng bản ghi nằm cùng một chỗ." /%}

## Một số tình huống bạn có thể thử

- Cho một bạn đọc đã mượn đủ năm cuốn mượn thêm. Form sẽ cho biết vì sao không được.
- Trong mục **Demo tools**, cho server phản hồi chậm hoặc báo lỗi rồi xem từng màn hình xử lý ra sao.
- Thêm một bạn đọc có email trùng với bạn đọc khác. Lỗi do server trả về sẽ hiện ngay tại trường email.
- Nhập dữ liệu vào form rồi bấm nút Back của trình duyệt. Ứng dụng sẽ hỏi lại trước khi bỏ phần đã nhập.
- Nhận trả sách chỉ bằng bàn phím. Focus sẽ chuyển đến phiếu mượn kế tiếp.

Nút **Reset demo data** khôi phục lại toàn bộ dữ liệu ban đầu.

## Chạy trên máy của bạn

Bạn cần Node.js 22.12 trở lên.

```bash
git clone --depth 1 https://github.com/iSPA-tech/ispa-element.git
cd ispa-element/examples/library-management
npm ci
npm run dev
```

Các quy tắc nghiệp vụ, chẳng hạn mỗi bạn đọc mượn tối đa năm cuốn, là những hàm thông thường trong `src/domain/rules.ts`. Màn hình gọi các hàm này để kiểm tra trước, còn server giả lập dùng chúng để chặn những yêu cầu sai quy tắc.

## Giới hạn

- Ứng dụng không có server và không có đăng nhập. Dữ liệu được lưu trong bộ nhớ của trình duyệt.
- Ứng dụng chỉ có một thủ thư. Nếu bạn mở hai tab và lưu dữ liệu ở một tab, tab còn lại không tự cập nhật.
- Giao diện của ứng dụng là tiếng Anh.
- Ứng dụng mới được kiểm thử trên Chromium, chưa thử trên Safari, Firefox và trình đọc màn hình.
