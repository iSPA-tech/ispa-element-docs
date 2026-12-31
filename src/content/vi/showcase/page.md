---
title: Ứng dụng mẫu
description: Các ứng dụng xây dựng bằng iSPA Element mà bạn có thể mở và dùng thử, kèm mã nguồn.
---

Các ứng dụng này chạy trong trình duyệt của bạn. Chúng dùng các package đã phát hành, có dữ liệu giả định, không có server và không cần tài khoản. Những gì bạn thay đổi chỉ được lưu trong trình duyệt.

## Quản lý thư viện

Quầy mượn trả của một thư viện nhỏ, làm bằng Vue. Bạn có thể [mở ứng dụng Quản lý thư viện](https://element.ispa.tech/showcase/library/) hoặc xem [mã nguồn](https://github.com/iSPA-tech/ispa-element/tree/main/examples/library-management).

| Màn hình | Công dụng |
| --- | --- |
| Today | Các phiếu quá hạn hoặc đến hạn trong ngày, với thao tác nhận trả và gia hạn |
| Lend a book | Chọn bạn đọc và sách, kiểm tra ngày, thêm bạn đọc mới ngay tại chỗ |
| Loans and returns | Tìm theo bạn đọc, số thẻ, tên sách hoặc ISBN |
| Books | Tìm kiếm và lọc, thêm, sửa, xóa |
| Readers | Tài khoản, sách đang mượn, lịch sử và khóa thẻ |

Một số tình huống bạn có thể thử:

- Trong mục **Demo tools**, cho server trả lời chậm hoặc báo lỗi rồi xem từng màn hình phản hồi ra sao.
- Xóa hết dữ liệu để xem các trạng thái trống. Nút **Reset demo data** khôi phục lại dữ liệu ban đầu.
- Thêm một bạn đọc có email trùng với bạn đọc khác. Lỗi do server trả về được hiển thị ngay tại trường đó.
- Nhận trả sách chỉ bằng bàn phím. Focus sẽ chuyển đến phiếu mượn kế tiếp.

Giao diện của ứng dụng là tiếng Anh. Đây là bản xem trước và mới được kiểm thử trên Chromium.

## Danh sách quản trị

Một danh sách có bộ lọc, bảng và form chỉnh sửa, làm bằng Vue, có tiếng Anh và tiếng Việt. Bạn có thể [mở danh sách quản trị](https://examples-element.ispa.tech/demo/admin-list/?lang=vi) hoặc xem [mã nguồn](https://github.com/iSPA-tech/ispa-element/tree/main/examples/vue-admin-list).

Mục **Simulate** (Mô phỏng) ở đầu trang làm cho các yêu cầu chậm lại hoặc bị lỗi. Bộ lọc, trang đang xem và form vẫn giữ nguyên trạng thái.

## Các ứng dụng nhỏ hơn

Kho mã còn có ứng dụng nhỏ cho [React](https://github.com/iSPA-tech/ispa-element/tree/main/examples/react-admin-list), [Next.js](https://github.com/iSPA-tech/ispa-element/tree/main/examples/next), [Astro](https://github.com/iSPA-tech/ispa-element/tree/main/examples/astro) và [SvelteKit](https://github.com/iSPA-tech/ispa-element/tree/main/examples/sveltekit). Các ứng dụng này chưa được đưa lên mạng, bạn cần chạy trên máy của mình.

Để bắt đầu một dự án riêng, bạn có thể dùng [starter kit](/starters).
