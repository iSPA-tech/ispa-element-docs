---
summary: "Số đếm hoặc chấm nhỏ ở góc của một phần tử. Cũng có thể là một chấm trạng thái kèm văn bản."
---
# Badge count

Đây là con số nằm ở góc của một phần tử. Nếu bạn cần nhãn trạng thái dạng viên thuốc, hãy dùng `i-badge`.

- Khi bao quanh một phần tử (slot mặc định), số đếm nằm ở góc trên bên phải của phần tử đó. `offset` là `[x, y]`, tính bằng pixel.
- Khi không có slot, component chỉ hiển thị số đếm, nằm trong dòng chữ.
- Nếu `count` lớn hơn `overflowCount`, component hiển thị `99+`. Giá trị 0 bị ẩn, trừ khi bạn đặt `showZero`.
- `dot` hiển thị một chấm nhỏ thay cho con số.
- `status` cùng với `text` tạo ra một chấm màu kèm nhãn, nằm trong dòng chữ. Trong trường hợp này, không có gì nằm ở góc.
- `numberStyle` là một đối tượng style áp dụng cho số đếm.
- Khi `count` là một chuỗi biểu diễn số (`"12"`), component tính nó như số đó. Mọi chuỗi khác được hiển thị nguyên văn.

Số đếm là một phần của văn bản trang, nên trình đọc màn hình sẽ đọc nó ngay sau phần tử mà nó gắn vào. Hãy đặt tên cho phần tử sao cho con số có ý nghĩa, ví dụ "Inbox" rồi "12", hoặc đặt `label` ("3 unread messages"): khi đó nhãn này được đọc thay cho con số hoặc chấm.
