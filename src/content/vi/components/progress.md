---
summary: "Cho biết một tác vụ đã tiến được bao xa, dạng đường hoặc vòng tròn, kèm phần trăm bên cạnh."
reduced:
  - "Nhảy ngay đến giá trị mới."
---
# Progress

Là `a-progress` của ant-design, dạng đường hoặc vòng tròn.

- `percent` được giới hạn trong khoảng 0..100. Ở mức 100, thanh chuyển sang màu thành công.
- `status`: `exception` dùng màu nguy hiểm; `success` dùng màu thành công; `active` và `normal` dùng màu chính.
- `strokeColor` chỉ nhận tên token (`primary`, `success`, `warning`, `danger`, `info`): màu đến từ các token. Trang nào đã truyền mã màu hex cho ant-design sẽ được codemod liệt kê để sửa tay.
- `showInfo` hiển thị phần trăm: sau đường, hoặc ở giữa vòng tròn.
- Phần tô của đường rộng bằng track và trượt lùi lại theo phần chưa hoàn thành (`--gap`), nên giá trị mới chạy hoạt ảnh `translate`, không bao giờ là `width`; track cắt phần thừa. Với chiều từ phải sang trái, nó trượt theo hướng ngược lại.

Hãy đặt tên cho nó bằng `aria-label` ("Upload", "Storage used"). Nếu không có, tên được lấy từ chuỗi `ispa.progress.label`.
