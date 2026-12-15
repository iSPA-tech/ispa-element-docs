---
summary: "Ảnh tròn hoặc vuông của một người hay một tài khoản; khi không có ảnh sẽ thay bằng chữ hoặc biểu tượng."
---
# Avatar

Đây là `a-avatar` của ant-design. Khi có `src`, component vẽ ảnh; nếu ảnh không tải được hoặc không có `src`, component vẽ slot mặc định (chữ viết tắt, một đoạn văn bản ngắn) hoặc, nếu không có slot, vẽ biểu tượng người.

- `size`: `small` 24px, `default` 32px, `large` 40px, hoặc một số pixel (`72`). Chữ trong slot co giãn theo kích thước này.
- `shape`: `circle` hoặc `square` (hình vuông có góc bo nhẹ).
- Ảnh được mô tả bằng `alt`. Khi không có ảnh, avatar là một hình ảnh có nhãn là giá trị `alt`, nên trình đọc màn hình đọc tên thay vì chữ viết tắt; khi không có `alt`, trình đọc sẽ đọc chữ trong slot.
- `error` được phát khi ảnh không tải được.

## Hiệu ứng expressive

Không có hiệu ứng expressive riêng.
