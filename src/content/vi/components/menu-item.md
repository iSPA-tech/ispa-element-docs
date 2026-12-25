---
summary: "Một mục trong menu."
keyboard:
  - "Enter hoặc Space: kích hoạt mục. Menu xử lý các phím còn lại."
---
# Menu item

Đặt khóa của mục bằng `key`. Khi được bấm, `click` trả về `{ key, keyPath, domEvent }`. Listener riêng của mục chạy trước listener của menu. Mục bị disabled không phát `click` và không đóng dropdown. Trong Blade, một mục có thể nhận `href`; địa chỉ chạy mã (`javascript:`, `vbscript:`, `data:`) bị bỏ và mục đó không phải là liên kết.
