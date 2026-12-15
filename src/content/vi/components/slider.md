---
summary: "Tay kéo trên một thanh ray để chọn một số trong khoảng từ giá trị nhỏ nhất đến lớn nhất, bằng con trỏ hoặc bàn phím."
keyboard:
  - "tăng một bước"
  - "giảm một bước"
  - "tăng hoặc giảm một phần mười khoảng giá trị, nhưng không bao giờ ít hơn một bước"
  - "giá trị nhỏ nhất và giá trị lớn nhất"
reduced:
  - "đổi ngay lập tức"
---
# Slider

`a-slider` của ant-design, cho một giá trị. Tay kéo chính là slider: nó nhận focus, mang `aria-valuenow` và nhận `aria-label` hoặc `aria-labelledby` của trang.

- Nhấn vào thanh ray sẽ chuyển tay kéo đến đó và bắt đầu kéo; con trỏ có thể rời khỏi thanh ray trong khi đang kéo.
- `update:modelValue` và `change` được phát ở mỗi giá trị mới. `afterChange` được phát một lần khi nhả con trỏ, và ở mỗi lần nhấn phím.
- Giá trị được làm tròn theo `step`, tính từ `min`. Giá trị nằm ngoài `min` và `max` được hiển thị ở đầu gần nhất.
- Một bong bóng hiển thị giá trị xuất hiện phía trên tay kéo khi con trỏ nằm trên slider, khi nó có focus từ bàn phím hoặc khi nó đang được kéo.
- `range`, `marks`, `dots` và slider dọc không được hỗ trợ: codemod sẽ báo cáo chúng.

## Expressive

Với công tắc expressive, tay kéo phóng to nhẹ khi đang kéo; không có gì thay đổi nếu không bật.
