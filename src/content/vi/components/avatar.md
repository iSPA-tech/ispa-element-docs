---
summary: "Ảnh tròn hoặc vuông của một người hoặc một tài khoản. Khi không có ảnh, component hiển thị chữ hoặc biểu tượng thay thế."
---
# Avatar

Khi có `src`, component vẽ ảnh. Nếu ảnh không tải được, hoặc không có `src`, component vẽ nội dung slot mặc định (ví dụ chữ viết tắt hoặc một đoạn ngắn). Nếu không có slot, component vẽ biểu tượng người. Blade vẽ chữ viết tắt lấy từ `alt` trước khi dùng đến biểu tượng. Ảnh đã tải lỗi trước khi script khởi động cũng được tính là tải lỗi.

- `size`: `small` là 24px, `default` là 32px, `large` là 40px. Bạn cũng có thể truyền một số pixel, ví dụ `72` (trong markup có thể viết dạng chuỗi `"72"`). Chữ trong slot sẽ co giãn theo kích thước này.
- `shape`: `circle` (tròn) hoặc `square` (vuông, có góc bo nhẹ).
- Ảnh được mô tả bằng `alt`. Khi không có ảnh, avatar là một hình ảnh có nhãn chính là `alt`. Nhờ vậy trình đọc màn hình đọc tên người thay vì chữ viết tắt. Nếu không có `alt`, trình đọc sẽ đọc chữ trong slot.
- Sự kiện `error` được phát ra khi ảnh không tải được.

## Lớp expressive

Avatar không có hiệu ứng expressive riêng.
