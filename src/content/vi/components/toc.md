---
summary: "Mục lục cho trang dài, gồm các liên kết thật đến các heading của trang. Mục đang đọc được đánh dấu khi bạn cuộn."
keyboard:
  - "đi đến heading"
  - "mở hoặc đóng danh sách trên màn hình hẹp"
reduced:
  - "đổi ngay lập tức"
---
# Table of contents

Mục lục gồm các liên kết thật đến các heading của một trang dài, như bài viết, tài liệu hoặc chính sách. Nhờ vậy, mục lục hoạt động khi không có JavaScript, và người dùng có thể chia sẻ liên kết đến từng mục.

- `items`: danh sách các object `{ id, label, level? }`. `id` là `id` của heading trên trang. `level` là `2` (mặc định) hoặc `3`. Khi là `3`, mục được thụt vào một bước.
- Heading đang đọc là heading cuối cùng nằm phía trên đường đọc, tức 30% phía trên của cửa sổ. Trước khi có heading nào chạm đường này, heading đang đọc là heading đầu tiên. Liên kết tương ứng nhận `aria-current="location"`, có màu đậm hơn và một vạch đánh dấu bên trái. `modelValue` là id của heading đó, và `v-model` hoạt động bình thường.
- Nhấn vào một mục sẽ cuộn đến heading đó. Khi giảm chuyển động, trang cuộn ngay lập tức. Đồng thời, địa chỉ trên thanh địa chỉ đổi thành liên kết của heading đó.
- Trên màn hình nhỏ hơn 1024px, danh sách nằm sau một nút (`aria-expanded`, `aria-controls`) và ban đầu đóng. Từ 1024px trở lên, danh sách luôn hiện. Việc làm cho mục lục dính ở một bên là việc của trang. Hãy truyền `class="sticky top-4"`.
- Khi không có mục nào, component không vẽ gì.

## Chế độ expressive

Khi có `data-motion="expressive"`, màu của liên kết đang hoạt động chuyển mượt trong 150ms.
