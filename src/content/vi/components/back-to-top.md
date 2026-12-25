---
summary: "Nút tròn hiện ra sau khi người dùng cuộn xuống. Bấm vào để trở về đầu trang. Có thể thêm một vòng cho biết người dùng đã đọc được bao nhiêu."
keyboard:
  - "cuộn lên đầu trang và đưa focus vào nội dung trang"
reduced:
  - "hiện ngay lập tức"
---
# Back to top

Lấy cảm hứng từ Lucian UX/UI Prompt #343 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#343

Nút này dành cho các trang dài, như bài viết, chính sách hoặc danh sách sản phẩm. Nút cố định ở một góc dưới màn hình. Nếu không dùng nút, trang vẫn hoạt động bình thường.

- `threshold`: số pixel người dùng cần cuộn xuống trước khi nút hiện ra. Mặc định là 400.
- `position`: `end` (mặc định) hoặc `start`. Đây là góc theo chiều đọc của trang, nên nút tự đổi bên khi trang viết từ phải sang trái.
- `progress`: vẽ một vòng quanh nút. Vòng này đầy dần khi người dùng đọc xuống. Vòng cập nhật ngay theo thanh cuộn, không có hiệu ứng trễ.
- `label`: tên mà trình đọc màn hình đọc lên cho nút. Nếu để trống, component dùng chuỗi `ispa.back-to-top.label`.
- Khi nút đang ẩn, nó nằm ngoài thứ tự Tab và bị ẩn khỏi trình đọc màn hình (`tabindex="-1"`, `aria-hidden="true"`, `data-state="hidden"`). Khi nút hiện, nó là một nút bình thường (`data-state="shown"`).
- Khi người dùng bấm nút, trang cuộn lên đầu. Nếu người dùng bật giảm chuyển động, trang nhảy ngay. Nếu không, trang cuộn mượt. Focus bàn phím chuyển đến `main`. Nếu trang không có `main`, focus chuyển đến `body`. Nhờ vậy, lần nhấn Tab tiếp theo đi tới control đầu tiên ở đó. Bản thân control đó không được focus, vì một ô tìm kiếm sẽ làm bàn phím của điện thoại bật lên.
- Trang không cuộn được thì nút không bao giờ hiện. Khi không có JavaScript, nút cũng không hiện.
- Nếu nút nằm cùng phía với một `float-button`, nút sẽ nằm cao hơn cả cụm `float-button`. Khoảng cách từ đáy màn hình là 16px cộng với biến `--ispa-float-offset-end` (hoặc `-start`). `float-button` đặt biến này lên phần tử gốc của trang. Nếu không có `float-button`, biến không được đặt và nút không thay đổi.
