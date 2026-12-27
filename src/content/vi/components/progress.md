---
summary: "Cho biết một tác vụ đã đi được bao xa. Có dạng thanh hoặc vòng tròn, kèm phần trăm bên cạnh."
reduced:
  - "nhảy ngay đến giá trị mới"
---
# Progress

Hiển thị dưới dạng thanh ngang hoặc vòng tròn.

- `percent` được giới hạn trong khoảng 0 đến 100. Khi đạt 100, thanh chuyển sang màu thành công.
- `status`: `exception` dùng màu nguy hiểm, thêm một biểu tượng và ghi "failed" trong văn bản giá trị, `success` dùng màu thành công, còn `active` và `normal` dùng màu chính.
- `strokeColor` chỉ nhận tên token (`primary`, `success`, `warning`, `danger`, `info`). Màu lấy từ các token của hệ thống. Mã màu hex không được chấp nhận.
- `showInfo` hiện phần trăm: bên phải thanh, hoặc ở giữa vòng tròn.
- Phần tô của thanh có chiều rộng bằng track, và trượt lùi lại theo phần chưa hoàn thành (`--gap`). Nhờ vậy khi có giá trị mới, hoạt ảnh chạy bằng `translate`, không bao giờ dùng `width`. Track sẽ cắt phần thừa. Với chiều từ phải sang trái, thanh trượt theo hướng ngược lại.

Hãy đặt tên cho component bằng `aria-label` (ví dụ "Upload" hoặc "Storage used"). Nếu không đặt, tên sẽ lấy từ chuỗi `ispa.progress.label`.
