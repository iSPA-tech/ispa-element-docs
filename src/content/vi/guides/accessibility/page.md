---
title: Khả năng truy cập và chuyển động
description: Cách iSPA Element được kiểm tra về thao tác bàn phím, ARIA, độ tương phản và giảm chuyển động.
---

Khả năng truy cập là một phần của contract (hợp đồng hành vi) của mỗi component, không phải việc làm sau. Một contract liệt kê bảng phím, role và thuộc tính ARIA, cùng chuyển động và cách xử lý khi giảm chuyển động. Các trang component trình bày chúng dưới dạng bảng, và cổng kiểm tra chất lượng đối chiếu component thật với chúng.

## Cổng kiểm tra kiểm tra gì

Mọi ví dụ component đều được mở trong trình duyệt và kiểm tra các mục sau:

| Kiểm tra | Ý nghĩa |
| --- | --- |
| `light` và `dark` | Component render đúng ở cả hai theme. |
| `375px` | Không có thanh cuộn ngang ở chiều rộng điện thoại. |
| `keyboard` | Có thể thao tác component chỉ bằng bàn phím, và vòng focus nhìn thấy được. |
| `reduced-motion` | Khi giả lập giảm chuyển động, component kết thúc ở trạng thái cuối. |
| `axe` | axe-core không tìm thấy vi phạm nghiêm trọng nào. |
| `no-console-errors` | Ví dụ không ghi lỗi nào ra console. |

Danh sách trên mỗi trang component, trong mục Reference, cho biết những mục kiểm tra nào áp dụng cho component đó.

## Bàn phím

Bảng bàn phím trên mọi trang component liệt kê các phím và tác dụng của chúng, ví dụ `Enter` và `Space` kích hoạt một button, còn `ArrowLeft` và `ArrowRight` di chuyển lựa chọn trong một segmented control. Một unit test đọc contract, nên nếu bảng bị đổi mà code không đổi theo, build sẽ thất bại.

## Focus

Chỉ có một quy tắc focus, nằm trong các token: `:focus-visible` nhận outline 2px màu `--color-focus`. Component không thêm class focus riêng và không bao giờ được bỏ outline. Màu focus có đủ độ tương phản trên cả bề mặt sáng và tối.

## ARIA

Mục Accessibility của một trang component nêu role và các thuộc tính mà component đặt, như `aria-disabled`, `aria-busy` và `aria-label`. Với component có thể chỉ có icon, trang sẽ nói rõ là cần có nhãn, ví dụ button chỉ có icon cần `ariaLabel`.

## Độ tương phản

Mọi cặp token văn bản và bề mặt đều được kiểm chứng ở cả hai theme: 4.5:1 cho văn bản, 3:1 cho văn bản cỡ lớn và các phần tử không phải văn bản. Nếu bạn ánh xạ bảng màu riêng, hãy kiểm tra lại các cặp của bạn. Xem [Theming](/guides/theming).

## Giảm chuyển động

Các token mang một quy tắc nền: với `prefers-reduced-motion: reduce`, mọi animation và transition chỉ kéo dài 0.01ms, để mỗi trạng thái kết thúc ở vị trí cuối mà không có chuyển động. Bảng Motion trên mỗi trang component nêu cách xử lý giảm chuyển động riêng của component, ví dụ "đổi trạng thái ngay lập tức".

Với [lớp expressive](/guides/expressive), cùng quy tắc này vẫn áp dụng. Lớp này không bao giờ thêm chuyển động nằm ngoài phạm vi giới hạn đó.

## Trang không có JavaScript

Các component Blade render trạng thái cuối ngay trên server. Một phần tử đã nằm trên màn hình sẽ không bao giờ bị directive reveal ẩn đi, và khi giảm chuyển động thì không có gì di chuyển. Trang đọc và dùng được trước khi Alpine khởi động.
