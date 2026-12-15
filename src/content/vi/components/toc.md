---
summary: "Mục lục cho trang dài, gồm các liên kết thật đến các heading của trang, đánh dấu mục đang đọc khi cuộn."
keyboard:
  - "đi đến heading"
  - "mở hoặc đóng danh sách trên màn hình hẹp"
reduced:
  - "đổi ngay lập tức"
---
# Table of contents

Các liên kết thật đến các heading của một trang dài (bài viết, tài liệu, chính sách), nên nó hoạt động khi không có JavaScript và có thể chia sẻ liên kết.

- `items`: `{ id, label, level? }`. `id` là `id` của heading trên trang; `level` là `2` (mặc định) hoặc `3` (thụt vào một bước).
- Heading đang được đọc là heading cuối cùng nằm phía trên đường đọc (30% phía trên của cửa sổ); trước khi có heading nào chạm đường này thì đó là heading đầu tiên. Liên kết đó nhận `aria-current="location"` và một màu đậm hơn cùng dấu đánh dấu bên trái. `modelValue` là id đó, và `v-model` hoạt động được.
- Một cú nhấp cuộn đến heading (tức thời khi giảm chuyển động) và đưa heading đó lên thanh địa chỉ.
- Trên màn hình dưới 1024px, danh sách nằm sau một button (`aria-expanded`, `aria-controls`), ban đầu đóng; từ 1024px trở lên, nó luôn được hiển thị. Việc làm cho nó dính sang một bên là việc của trang: truyền `class="sticky top-4"`.
- Khi không có mục nào, không có gì được vẽ.

## Expressive

Với `data-motion="expressive"`, màu của liên kết đang hoạt động chuyển mượt trong 150ms.
