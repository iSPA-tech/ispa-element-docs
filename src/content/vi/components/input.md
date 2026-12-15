---
summary: "Ô nhập văn bản một dòng, có thể kèm nút xóa, bộ đếm ký tự, nút hiện mật khẩu, nút tìm kiếm và văn bản gắn trước hoặc sau ô."
keyboard:
  - "phát pressEnter; ô tìm kiếm còn phát thêm search kèm nội dung đã nhập"
  - "chuyển sang ô kế tiếp: các nút xóa, hiện mật khẩu và tìm kiếm không phải điểm dừng của Tab"
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Input

Ô nhập văn bản cho một dòng. `v-model` giữ nội dung của nó.

## Giá trị và event

- `update:modelValue` mang theo nội dung văn bản.
- `change` và `input` mang theo event gốc của trình duyệt, ở mỗi lần gõ phím, giống input của ant-design-vue: trang đọc `$event.target.value` vẫn hoạt động bình thường.
- Khi bộ gõ đang soạn thảo (Telex tiếng Việt, pinyin), không có event nào được phát cho đến khi việc soạn thảo kết thúc.
- `pressEnter` mang theo keyboard event. Với `type="search"`, phím Enter, nút tìm kiếm và nút xóa cũng phát `search` kèm nội dung văn bản.
- `defaultValue` là nội dung ban đầu khi không có giá trị nào được ràng buộc.

## Các phần

- `allowClear`: một nút làm trống ô, hiển thị khi ô có giá trị và có thể chỉnh sửa.
- `showCount`: số ký tự theo cách người dùng đếm (một emoji tính là một), kèm giới hạn khi có `maxlength`.
- `type="password"`: một nút hiện và ẩn mật khẩu, đồng thời giữ nguyên vị trí con trỏ. `visibilityToggle="false"` sẽ bỏ nút này.
- `type="search"`: một nút tìm kiếm đóng ô ở phía cuối.
- Các slot `prefix` và `suffix` nằm bên trong ô. `addonBefore` và `addonAfter` (văn bản hoặc slot) được gắn bên ngoài ô.

Ba nút này không phải điểm dừng của Tab: Tab đi từ ô này sang ô khác, đúng như người dùng mong đợi khi điền biểu mẫu.

## Trong biểu mẫu

Ô nhập báo cho form item bao quanh về mọi thay đổi và mọi lần mất focus, thông qua tùy chọn plugin `formField`. Với biểu mẫu ant-design-vue, hãy truyền `Form.useInjectFormItemContext`; khi đó các quy tắc của form item chạy giống như với input của ant-design, và trạng thái lỗi của nó tô màu cho ô. `status` (`error` hoặc `warning`) đặt trạng thái thủ công và được ưu tiên hơn form item.

## Thuộc tính

`class` và `style` được chuyển đến phần tử gốc. Mọi thuộc tính khác được chuyển đến input gốc: `autocomplete`, `inputmode`, `name`, `aria-*`, `data-*`, và các listener như `@keydown`.

## Kích thước

Một thang kích thước chung cho mọi điều khiển: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Input `base` cao bằng button `base`. Kích thước không hợp lệ sẽ được hiển thị như `base`.

## Thay thế ant-design-vue

`a-input`, `a-input-password` (trở thành `type="password"`) và `a-input-search` (trở thành `type="search"`). Kích thước: `small` thành `xs`, `middle` thành `base`, `large` giữ nguyên là `lg`. `enterButton` và `loading` trên input tìm kiếm không có thuộc tính tương đương.

## Expressive

Với `data-motion="expressive"`, đường viền focus mở rộng dần từ 0 trong `duration-fast` (150ms) thay vì xuất hiện ngay. Không có gì thay đổi nếu không bật công tắc này.
