---
summary: "Hai ảnh cùng kích thước xếp chồng lên nhau, có một tay nắm. Người dùng kéo tay nắm hoặc dùng phím mũi tên để xem trước và sau."
keyboard:
  - "di chuyển vạch chia 1%"
  - "di chuyển vạch chia 10%"
  - "đưa vạch chia về mép trái hoặc mép phải"
---
# Compare slider

Lấy cảm hứng từ Lucian UX/UI Prompt #060 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#060

Dùng cho ảnh đã chỉnh sửa, ảnh thiết kế lại hoặc ảnh sửa chữa. Hai ảnh phải có cùng khung hình. Mỗi ảnh được vẽ vừa khít khung.

- `before` và `after`: có dạng `{ src, alt }`. Mỗi ảnh cần có `alt` riêng, để người dùng trình đọc màn hình biết hai ảnh cho thấy gì.
- **`ratio` là bắt buộc** (ví dụ `16/9`). Lý do giống với `image`: khung cần biết kích thước trước khi file tải xong. Nếu thiếu `ratio`, Vue sẽ cảnh báo khi chạy ở chế độ phát triển, còn Blade báo lỗi `InvalidArgumentException`. Cả hai ảnh đều có `loading="lazy"` và `decoding="async"`, và có `width` và `height` lấy từ tỉ lệ.
- `modelValue`: vị trí của vạch chia, từ 0 đến 100 (mặc định là 50). Giá trị nằm ngoài khoảng này sẽ bị kéo về biên gần nhất. Giá trị không phải số sẽ được coi là 50. Prop này hoạt động với `v-model` trong Vue. Sự kiện `change` được phát khi người dùng thả tay.
- Vạch chia là một ô range gốc của trình duyệt, phủ lên toàn bộ khung và vô hình. Kéo ở đâu cũng được, và việc dùng phím cũng do trình duyệt xử lý. Trình đọc màn hình sẽ đọc đây là một thanh trượt có tên lấy từ `label` (mặc định là chuỗi `ispa.compare-slider.label`), và đọc giá trị theo phần trăm.
- Hai nhãn "Before" và "After" lấy từ `beforeLabel` và `afterLabel`. Hai nhãn này có chuỗi mặc định.
- Khung giữ thứ tự từ trái sang phải, kể cả trên trang viết từ phải sang trái. Ảnh trước luôn nằm bên trái.
- Khi không có JavaScript, khung chỉ hiện một lớp chia đôi cố định 50/50. Ô range không được hiện.
