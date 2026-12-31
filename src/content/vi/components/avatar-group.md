---
summary: "Hàng ảnh đại diện chồng lên nhau cho những người cùng làm một việc, một nhóm hoặc một luồng trao đổi, kèm một chip +N cho số người còn lại."
keyboard:
  - "trên nút \"+N\": mở hoặc đóng danh sách các tên còn lại"
---
# Avatar group

Dùng cho những người cùng làm một việc hoặc cùng tham gia một luồng trao đổi. Thay cho một danh sách dài, component chỉ xếp vài ảnh đại diện trên một hàng.

- `items`: danh sách `{ name, src? }`. Item có `src` hiện ảnh. Item không có `src` hiện chữ cái đầu của `name`, giống `avatar`. `name` là tên truy cập của từng ảnh. Với Blade, bạn cũng có thể truyền các phần tử `<x-ispa::avatar>` qua slot mặc định. Các phần tử này được vẽ đúng như bạn viết, không giới hạn số lượng và không có chip "+N".
- Các ảnh chồng lên nhau 4px, hoặc 2px khi `small`, và theo một tỷ lệ của kích thước khi kích thước là một số pixel. Mỗi ảnh có viền 2px cùng màu nền, nên mép ảnh vẫn rõ trên mọi nền. Chữ cái đầu nhỏ hơn một chút so với khi `avatar` đứng một mình, nên ảnh kế tiếp không che chữ cái thứ hai.
- `max` (mặc định 4) là số ảnh hiện ra. Nếu có nhiều item hơn, một nút "+N" nằm cuối hàng, với N là số item bị ẩn. Chip có tên truy cập lấy từ chuỗi `ispa.avatar-group.more`, ví dụ "3 more: Linh, Minh, An". Thuộc tính `title` của chip cũng liệt kê các tên đó, nên khi rê chuột, bạn vẫn thấy được. Khi bấm, một popover mở ra với các tên đó dưới dạng danh sách, nên người dùng bàn phím và cảm ứng cũng xem được.
- `size` là kích thước của `avatar`, áp dụng cho cả ảnh lẫn chip.
- Hàng là một `group`, có tên lấy từ `label`. Nếu không truyền `label`, tên là chuỗi `ispa.avatar-group.label`.

## Lớp expressive

Không thay đổi.
