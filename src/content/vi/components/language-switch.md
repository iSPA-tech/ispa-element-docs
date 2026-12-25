---
summary: "Các ngôn ngữ của site dưới dạng liên kết. Mỗi ngôn ngữ hiện bằng tên của chính nó, xếp thành một hàng hoặc gom sau một nút."
keyboard:
  - { keys: [Enter, Space, ArrowDown], action: "kiểu menu, ở nút: mở bảng và đưa focus vào mục đầu tiên" }
  - { keys: [ArrowDown, ArrowUp], action: "kiểu menu, trong bảng: chuyển đến mục kế tiếp hoặc mục trước đó; quay vòng khi hết danh sách" }
  - { keys: [Home, End], action: "kiểu menu, trong bảng: chuyển đến mục đầu hoặc mục cuối" }
  - { keys: [Escape], action: "kiểu menu: đóng bảng và đưa focus về nút" }
---
# Language switch

Lấy cảm hứng từ Lucian UX/UI Prompt #448 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#448

Dùng ở đầu trang hoặc chân trang của site có nhiều ngôn ngữ. Mỗi ngôn ngữ hiện bằng tên của chính nó, ví dụ `Tiếng Việt` hoặc `English`. Component không dùng cờ.

- `items`: danh sách `{ code, label, href, current? }`. `label` là tên của ngôn ngữ, viết bằng chính ngôn ngữ đó. `href` là địa chỉ của cùng trang đó trong ngôn ngữ kia.
- `label`: tên của khối điều hướng. Nếu không truyền, component dùng chuỗi `ispa.language-switch.label`.
- Phần tử `<nav>` chứa một danh sách liên kết. Mỗi liên kết có `hreflang` và `lang` bằng `code`. Nhờ vậy, trình đọc màn hình đọc tên bằng đúng ngôn ngữ đó, và công cụ tìm kiếm nhận ra các bản dịch của cùng một trang.
- Ngôn ngữ hiện tại không phải là liên kết. Nó là một `<span aria-current="true">` in đậm.
- `look="list"` (mặc định): các ngôn ngữ nằm thành một hàng, cách nhau bằng vạch mảnh. Trên màn hình hẹp, hàng tự xuống dòng. Kiểu này không cần JavaScript.
- `look="menu"`: một nút hiện mã của ngôn ngữ hiện tại, ví dụ `VI`. Tên truy cập của nút gồm nhãn, dấu hai chấm, tên ngôn ngữ hiện tại và mã, ví dụ "VI, Language: Tiếng Việt". Nhờ vậy, mã hiện trên màn hình cũng nằm trong tên. Khi bấm, nút mở một bảng `dropdown` có các ngôn ngữ. Bàn phím dùng cách của `menu`: phím mũi tên di chuyển giữa các liên kết, Escape đóng bảng và đưa focus về nút.

## Lớp expressive

Bảng của kiểu menu dùng chuyển động và kiểu hiển thị expressive của `dropdown`. Kiểu list không có hiệu ứng nào.
