---
summary: "Tập hợp các checkbox, giữ danh sách các giá trị đã chọn."
keyboard:
  - "di chuyển từ ô này sang ô khác"
  - "bật hoặc tắt ô đang được focus"
---
# Checkbox group

`v-model` giữ một mảng các giá trị đã chọn, theo thứ tự được chọn.

- `options`: các giá trị, hoặc `{ label, value, disabled }`. Một giá trị đơn lẻ tự làm nhãn của chính nó.
- Hoặc đặt các phần tử `i-checkbox` có `value` vào slot để tự bố trí giao diện.
- `change` trả về mảng mới, giống nhóm checkbox của ant-design-vue.
- `disabled` vô hiệu hóa mọi ô.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`.
