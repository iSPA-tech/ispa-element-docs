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
- Nhấn vào một mục sẽ cuộn đến heading đó. Khi giảm chuyển động, trang cuộn ngay lập tức. Đồng thời, địa chỉ trên thanh địa chỉ đổi thành liên kết của heading đó (`history.state` của router được giữ nguyên), và focus chuyển đến heading, giống như liên kết của trình duyệt, nên lần nhấn Tab tiếp theo đi tiếp bên trong mục đó. Heading được thêm `tabindex="-1"` cho việc này khi tự nó không nhận được focus.
- Trên màn hình nhỏ hơn 1024px, danh sách nằm sau một nút (`aria-expanded`, `aria-controls`) và ban đầu đóng. Từ 1024px trở lên, danh sách luôn hiện. Việc làm cho mục lục dính ở một bên là việc của trang. Hãy truyền `class="sticky top-4"`.
- Khi không có mục nào, component không vẽ gì.

## Dạng chip

Lấy cảm hứng từ Lucian UX/UI Prompt #242 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#242

`layout="chips"` hiện các liên kết y hệt, nhưng xếp thành một hàng chip nằm ngang. Dạng này hợp với trang ngắn, hoặc với một dải liên kết đặt phía trên bài viết.

- Hàng chip cuộn ngang (`overflow-x-auto`) và ẩn thanh cuộn. Người dùng vẫn đi tới các liên kết bằng Tab. Vòng focus vẽ bên trong chip sẽ không bị hàng cắt mất.
- Chip đang đọc có `aria-current="location"` và màu thương hiệu. Chip này chỉ được cuộn vào tầm nhìn bên trong hàng, không cuộn cả trang. Việc cuộn diễn ra mượt, hoặc ngay lập tức khi giảm chuyển động, nên một hàng nằm ngoài màn hình không kéo trang đi theo.
- Nút dành cho màn hình hẹp và dòng tiêu đề của danh sách không áp dụng cho dạng này. Hàng luôn hiện, và tên của nó là `aria-label` của navigation.
- `sticky` giữ hàng ở đầu cửa sổ. Hãy đặt `scroll-mt-*` cho các heading để khi bấm một liên kết, heading không bị hàng che.
- `items`, `level` và `v-model` hoạt động như ở dạng danh sách. Một `level` là 3 vẫn được vẽ như mọi chip khác.

## Lớp expressive

Khi có `data-motion="expressive"`, màu của liên kết đang hoạt động chuyển mượt trong 150ms, ở cả hai dạng.
