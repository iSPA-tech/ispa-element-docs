---
summary: "Một phần của collapse, gồm phần đầu và nội dung."
---
# Collapse panel

Là dữ liệu cho `i-collapse` bao quanh nó: collapse đọc `key`, `header` và các slot, rồi tự vẽ phần đó.
Bản thân phần tử không render gì.

`header` là tiêu đề dạng văn bản; slot `header` nhận markup. Slot `extra` nằm ở cuối phần đầu và
hiển thị dù panel đang mở hay đóng. Nhấp vào slot này cũng mở hoặc đóng panel, giống ant-design; không nên đặt
nút vào đó, hoặc hãy chặn sự kiện nhấp của chúng.

`forceRender` dựng nội dung trước khi panel được mở lần đầu, ở trạng thái ẩn, để các form item bên trong panel đang đóng
được đăng ký. Nếu không có nó, nội dung được dựng vào lần đầu panel mở.
