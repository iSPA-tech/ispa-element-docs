---
summary: "Các nút tròn cố định ở một góc màn hình, dùng cho thao tác liên hệ như gọi điện, chat hoặc gửi email. Các nút có thể đứng riêng, hoặc nằm sau một nút chính và mở ra khi bấm."
keyboard:
  - { keys: [Escape], action: "khi có nhóm: đóng danh sách và đưa focus về nút chính" }
reduced:
  - "hiện ngay lập tức"
---
# Float button

Lấy cảm hứng từ Lucian UX/UI Prompt #450 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#450

Dùng cho các nút gọi điện, chat và gửi email đi theo khách khi khách cuộn trang. Đặt component một lần trong layout.

- `items`: danh sách các `{ label, href?, icon?, path?, tone? }`. `label` là tên của nút. `icon` là tên lấy từ icon registry. `path` là đường dẫn SVG thô cho icon 24px, và nếu có `path` thì nó được dùng thay cho `icon`. `tone` có thể là `primary`, `neutral` (mặc định) hoặc `success`. Một item có `href` là liên kết (`tel:`, `mailto:`, `https:` hoặc một đường dẫn). Giá trị có thể chạy mã (`javascript:`, `vbscript:`, `data:`, kể cả khi có khoảng trắng hoặc ký tự điều khiển bên trong) bị `safeHref` (core) loại bỏ. Một item không có `href` là nút bấm. Với Vue, component phát sự kiện `select` kèm chỉ số và item. Với Blade, view phát `ispa-float-button-select` với `detail: { index }`.
- Mỗi nút là một hình tròn 48px, có icon. Tên mà trình đọc màn hình đọc lên chính là `label`. Với chuột, `label` còn hiện thành tooltip.
- `position`: `end` (mặc định) hoặc `start`. Đây là phía của góc dưới, theo chiều đọc của trang.
- `group`: các nút nằm sau một nút chính có tên là `label` (`ispa.float-button.label`, hoặc `ispa.float-button.close` khi đang mở). Nút chính có `aria-expanded` và `aria-controls`. Khi đóng, các nút có `inert`: chúng không nằm trong thứ tự Tab và bị ẩn khỏi trình đọc màn hình. Phím Escape đóng danh sách và đưa focus về nút chính. Bấm ra ngoài hoặc chọn một nút cũng đóng danh sách theo cách đó. Hãy dùng `group` khi có hơn ba nút.
- Danh sách cách mép 16px và tránh vùng an toàn ở đáy màn hình của thiết bị (`env(safe-area-inset-bottom)`).
- Khi dùng cùng `back-to-top`: script đặt `--ispa-float-offset-end` (hoặc `-start`) lên phần tử gốc của trang. Giá trị này bằng chiều cao của danh sách cộng 12px. `back-to-top` ở cùng phía sẽ cộng giá trị đó vào khoảng cách của nó tới đáy trang. Hai thành phần xếp theo chiều dọc, không đè lên nhau. Nếu không có float button, giá trị offset là 0. Biến này bị xóa khi component được gỡ bỏ.
- Giữ danh sách ngắn. Ở màn hình 320px, danh sách cao chỉ không che các nút của trang khi có tối đa ba nút hoặc khi dùng `group`.

## Chuyển động

Khi một nhóm mở, các nút bay lên và hiện dần, lần lượt cách nhau 30ms. Với chế độ giảm chuyển động, nhóm mở ngay lập tức.
