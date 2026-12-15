---
title: Khả năng truy cập và chuyển động
description: Cách iSPA Element được kiểm tra về thao tác bàn phím, ARIA, độ tương phản và giảm chuyển động.
---

Khả năng truy cập là một phần của contract (bản mô tả hành vi) của mỗi component, không phải việc làm thêm sau cùng. Một contract liệt kê bảng phím, role và thuộc tính ARIA. Nó cũng liệt kê chuyển động và cách xử lý khi người dùng bật giảm chuyển động. Các trang component trình bày những mục này dưới dạng bảng. Cổng kiểm tra chất lượng sẽ đối chiếu component thật với các bảng đó.

## Cổng kiểm tra làm gì

Mọi ví dụ component đều được mở trong trình duyệt và kiểm tra các mục sau:

| Kiểm tra | Ý nghĩa |
| --- | --- |
| `light` và `dark` | Component render đúng ở cả hai theme. |
| `375px` | Không có thanh cuộn ngang ở chiều rộng điện thoại. |
| `keyboard` | Có thể thao tác component chỉ bằng bàn phím. Vòng focus nhìn thấy được. |
| `reduced-motion` | Khi giả lập giảm chuyển động, component kết thúc ở trạng thái cuối. |
| `axe` | axe-core không tìm thấy vi phạm nghiêm trọng nào. |
| `no-console-errors` | Ví dụ không ghi lỗi nào ra console. |

Danh sách trên mỗi trang component, trong mục Tham chiếu, cho biết những mục kiểm tra nào áp dụng cho component đó.

## Bàn phím

Bảng bàn phím trên mọi trang component liệt kê các phím và tác dụng của chúng. Ví dụ, `Enter` và `Space` kích hoạt một button. `ArrowLeft` và `ArrowRight` di chuyển lựa chọn trong một segmented control. Một unit test đọc contract. Nếu bảng thay đổi mà code không đổi theo, build sẽ lỗi.

## Focus

Chỉ có một quy tắc focus, đặt trong token: `:focus-visible` nhận outline 2px màu `--color-focus`. Component không thêm class focus riêng, và không bao giờ được xóa outline. Màu focus đủ tương phản trên cả bề mặt sáng lẫn tối.

## ARIA

Mục Khả năng truy cập của trang component nêu role và các thuộc tính mà component đặt, như `aria-disabled`, `aria-busy` và `aria-label`. Với component có thể chỉ có icon, trang sẽ ghi rõ là cần có nhãn. Ví dụ, button chỉ có icon cần `ariaLabel`.

## Độ tương phản

Mọi cặp token văn bản và bề mặt đều được kiểm tra ở cả hai theme: 4.5:1 cho văn bản, và 3:1 cho văn bản cỡ lớn cùng các phần tử không phải văn bản. Nếu bạn ánh xạ bảng màu riêng, hãy kiểm tra lại các cặp của bạn. Xem [Theming](/guides/theming).

## Giảm chuyển động

Token có một quy tắc nền. Với `prefers-reduced-motion: reduce`, mọi animation và transition chỉ còn 0.01ms. Nhờ vậy mỗi trạng thái kết thúc ngay ở vị trí cuối, không có chuyển động. Bảng Motion trên mỗi trang component ghi cách xử lý giảm chuyển động riêng của component đó. Ví dụ: "đổi trạng thái ngay lập tức".

Lớp expressive cũng tuân theo quy tắc này. Lớp này không thêm chuyển động nào nằm ngoài phạm vi giới hạn đó.

## Trang không có JavaScript

Component Blade render trạng thái cuối ngay trên server. Một phần tử đã hiện trên màn hình sẽ không bao giờ bị directive reveal ẩn đi. Khi bật giảm chuyển động, không có gì di chuyển. Trang đọc và dùng được trước khi Alpine khởi động.
