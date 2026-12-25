---
summary: "Tay kéo trên một thanh ray để chọn một số trong khoảng từ giá trị nhỏ nhất đến lớn nhất. Dùng chuột hoặc bàn phím đều được."
keyboard:
  - "tăng một bước"
  - "giảm một bước"
  - "tăng hoặc giảm một phần mười khoảng giá trị, nhưng ít nhất là một bước"
  - "đến giá trị nhỏ nhất hoặc giá trị lớn nhất"
reduced:
  - "đổi ngay lập tức"
---
# Slider

Dùng slider để chọn một giá trị. Chính tay kéo là slider. Nó nhận focus, có `aria-valuenow`, và dùng `aria-label` hoặc `aria-labelledby` mà trang đặt cho nó.

- Nhấn vào thanh ray sẽ đưa tay kéo đến vị trí đó và bắt đầu kéo. Con trỏ có thể rời khỏi thanh ray trong lúc đang kéo.
- `update:modelValue` và `change` được phát mỗi khi giá trị thay đổi. `afterChange` được phát một lần khi nhả chuột, và sau mỗi lần nhấn phím.
- Giá trị được làm tròn theo `step`, tính từ `min`; `max` luôn được chấp nhận. Khi `max` không nằm đúng bước, phím mũi tên đi từ `max` xuống bước gần nhất bên dưới. Giá trị nằm ngoài `min` và `max` sẽ hiện ở đầu gần nhất.
- Bong bóng hiển thị giá trị xuất hiện phía trên tay kéo khi con trỏ đang nằm trên slider, khi slider có focus từ bàn phím, hoặc khi đang kéo.
- Không hỗ trợ `range`, `marks`, `dots` và slider dọc.

## Lớp expressive

Với công tắc expressive, tay kéo phóng to nhẹ khi đang được kéo. Không bật thì không có thay đổi nào.
