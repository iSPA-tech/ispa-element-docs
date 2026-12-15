---
summary: "Số đếm hoặc chấm ở góc của một phần tử, hoặc một chấm trạng thái kèm văn bản."
---
# Badge count

Đây là `a-badge` của ant-design. (`i-badge` là nhãn trạng thái dạng viên thuốc; component này là con số ở góc.)

- Khi bao quanh một phần tử (slot mặc định): số đếm nằm ở góc trên bên phải của phần tử đó. `offset` là `[x, y]` tính bằng pixel.
- Khi không có slot: chỉ hiển thị số đếm, nằm trong dòng.
- `count` lớn hơn `overflowCount` sẽ hiển thị là `99+`. Giá trị 0 bị ẩn trừ khi đặt `showZero`.
- `dot` hiển thị một chấm nhỏ thay cho con số.
- `status` cùng với `text` là một chấm màu kèm nhãn, nằm trong dòng; khi đó không có gì nằm ở góc.
- `numberStyle` là một đối tượng style áp dụng cho số đếm, giống ant-design.

Số đếm là một phần văn bản của trang, nên trình đọc màn hình sẽ đọc nó sau phần tử mà nó gắn vào. Hãy đặt cho phần tử một tên để con số có ý nghĩa ("Inbox", rồi "12").
