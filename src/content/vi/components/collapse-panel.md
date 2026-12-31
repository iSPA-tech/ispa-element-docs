---
summary: "Một phần của collapse, gồm phần tiêu đề và nội dung."
---
# Collapse panel

Phần tử này chỉ cung cấp dữ liệu cho `i-collapse` bao quanh nó. Collapse đọc `key`, `header` và các slot, rồi tự vẽ phần đó, còn bản thân phần tử không render gì.

`header` là tiêu đề dạng văn bản. Slot `header` nhận markup. Slot `extra` nằm ở cuối phần tiêu đề, và hiển thị trạng thái đang mở hay đang đóng của panel. Nhấp vào slot này cũng sẽ mở hoặc đóng panel. Không nên đặt nút vào đó. Nếu cần đặt nút, hãy chặn sự kiện nhấp của nút.

`forceRender` dựng nội dung trước khi panel được mở lần đầu, ở trạng thái ẩn. Nhờ vậy, các form item bên trong một panel đang đóng vẫn được đăng ký. Nếu không bật `forceRender`, nội dung chỉ được dựng khi panel mở lần đầu.
