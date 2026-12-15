---
summary: "Kết quả của một hành động hoặc trạng thái của trang, gồm biểu tượng, tiêu đề, một dòng giải thích và các hành động."
---
# Result

Hiển thị kết quả của một thao tác: điều gì đã xảy ra, nhìn qua là hiểu, và việc cần làm tiếp theo.

- `status` chọn biểu tượng và màu của nó: `success`, `error`, `info`, `warning`. `404` và `403` dùng biểu tượng cảnh báo, `500` dùng biểu tượng lỗi; không có hình minh họa.
- `title` là kết quả, `subTitle` là một dòng giải thích. Cả hai đều có slot cùng tên.
- `extra` chứa các hành động tiếp theo, căn giữa bên dưới văn bản. Slot mặc định dùng cho thêm chi tiết, trong một khối lõm.

Tiêu đề là heading cấp 2. Trên trang mà result là toàn bộ nội dung, hãy đặt cho trang một heading cấp 1 riêng.
