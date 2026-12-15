---
summary: "Tập hợp các checkbox, giữ danh sách các giá trị đã chọn."
keyboard:
  - "Nhấn Tab để di chuyển từ ô này sang ô khác."
  - "Nhấn Space để bật hoặc tắt ô đang được focus."
---
# Checkbox group

`v-model` giữ một mảng các giá trị đã chọn, theo thứ tự người dùng đã chọn.

- `options`: danh sách các giá trị, hoặc các object `{ label, value, disabled }`. Nếu chỉ truyền một giá trị đơn lẻ, giá trị đó tự làm nhãn của chính nó.
- Bạn cũng có thể đặt các phần tử `i-checkbox` có `value` vào slot, nếu muốn tự bố trí giao diện.
- `change` trả về mảng mới.
- `disabled` vô hiệu hóa mọi ô.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`.
