---
summary: "Một mục trong menu."
keyboard:
  - "Enter hoặc Space: kích hoạt mục. Menu xử lý các phím còn lại."
---
# Menu item

Đặt khóa của mục bằng `key`. Khi được bấm, `click` trả về `{ key, keyPath, domEvent }`. Listener riêng của mục chạy trước listener của menu. Mục bị disabled không phát `click` và không đóng dropdown.
