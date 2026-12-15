---
summary: "Một thanh mỏng cố định ở mép trên hoặc mép dưới cửa sổ. Thanh đầy dần khi người dùng đọc xuống trang hoặc đọc hết một bài viết."
---
# Reading progress

Lấy cảm hứng từ Lucian UX/UI Prompt #058 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#058

Thanh này dành cho bài viết dài và tài liệu. Thanh chỉ mang tính trang trí, nên được ẩn khỏi trình đọc màn hình (`aria-hidden="true"`). Thanh cuộn đã cho người dùng biết họ đang ở đâu. Nếu thanh tiến độ được đọc liên tục, nó chỉ gây nhiễu.

- `target`: một CSS selector trỏ đến bài viết. Khi có giá trị, thanh bắt đầu chạy từ lúc đầu bài viết chạm mép trên cửa sổ, và kết thúc khi cuối bài chạm mép dưới cửa sổ. Nếu để trống, hoặc selector không khớp phần tử nào, thanh đo toàn bộ trang.
- `position`: `top` (mặc định) hoặc `bottom`. Đây là mép trên hay mép dưới của cửa sổ mà thanh nằm sát.
- `color`: `primary` (mặc định), `info`, `success`, `warning` hoặc `danger`.
- Thanh đầy dần từ phía bắt đầu của chiều đọc, nên đúng với trang viết từ phải sang trái. Thanh cập nhật ngay theo thanh cuộn, không có hiệu ứng trễ.
- Nếu trang hoặc bài viết không cuộn được, thanh luôn trống. Khi không có JavaScript, thanh cũng trống.
