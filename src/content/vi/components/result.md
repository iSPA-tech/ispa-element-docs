---
summary: "Kết quả của một hành động hoặc trạng thái của trang: có biểu tượng, tiêu đề, một dòng giải thích và các hành động tiếp theo."
---
# Result

Cho người dùng biết một thao tác vừa xảy ra điều gì, và bước tiếp theo nên làm gì. Người dùng chỉ cần nhìn lướt qua là hiểu.

- `status` quyết định biểu tượng và màu của nó: `success`, `error`, `info` hoặc `warning`. `404` và `403` dùng biểu tượng cảnh báo, `500` dùng biểu tượng lỗi. Component không có hình minh họa.
- `title` là kết quả, còn `subTitle` là một dòng giải thích. Mỗi phần đều có slot cùng tên.
- `extra` chứa các hành động tiếp theo, căn giữa bên dưới phần chữ. Slot mặc định dùng để thêm chi tiết, đặt trong một khối lõm.

Tiêu đề là heading cấp 2. Nếu kết quả này là toàn bộ nội dung của trang, hãy thêm một heading cấp 1 riêng cho trang, hoặc đặt `headingLevel` là 1 để tiêu đề đảm nhận vai trò đó. `headingLevel` nhận giá trị từ 1 đến 6 (số khác được coi là 2), đi theo cấu trúc đề mục của trang và không làm đổi hình thức. Đây là prop của Vue; các adapter khác luôn vẽ heading cấp 2.
