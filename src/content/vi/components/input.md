---
summary: "Ô nhập văn bản một dòng. Có thể kèm nút xóa, bộ đếm ký tự, nút hiện mật khẩu, nút tìm kiếm và văn bản gắn trước hoặc sau ô."
keyboard:
  - "Enter: phát pressEnter. Ô tìm kiếm còn phát thêm search kèm nội dung đã nhập."
  - "Tab: chuyển sang ô kế tiếp. Các nút xóa, hiện mật khẩu và tìm kiếm không nằm trong thứ tự Tab."
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Input

Ô nhập văn bản cho một dòng. `v-model` giữ nội dung của ô.

## Giá trị và event

- `update:modelValue` mang theo nội dung văn bản.
- `change` và `input` mang theo event gốc của trình duyệt, phát ra ở mỗi lần gõ phím. Trang nào đọc `$event.target.value` vẫn chạy bình thường.
- Khi bộ gõ đang soạn chữ (như Telex tiếng Việt hoặc pinyin), chưa có event nào được phát. Event chỉ phát sau khi soạn xong.
- `pressEnter` mang theo keyboard event. Với `type="search"`, Enter, nút tìm kiếm và nút xóa cũng phát `search` kèm nội dung văn bản.
- `defaultValue` là nội dung ban đầu, dùng khi không có giá trị nào được ràng buộc.

## Các phần

- `allowClear`: nút làm trống ô. Nút này hiện khi ô có giá trị và ô đang cho phép sửa.
- `showCount`: số ký tự, đếm theo cách người ta vẫn đếm (một emoji tính là một ký tự). Khi có `maxlength`, bộ đếm hiện thêm giới hạn.
- `type="password"`: nút hiện và ẩn mật khẩu. Nút này giữ nguyên vị trí con trỏ. Đặt `visibilityToggle="false"` để bỏ nút.
- `type="search"`: nút tìm kiếm nằm ở cuối ô.
- Slot `prefix` và `suffix` nằm bên trong ô. `addonBefore` và `addonAfter` (văn bản hoặc slot) được gắn bên ngoài ô.

Ba nút này không nằm trong thứ tự Tab. Tab sẽ đi từ ô này sang ô khác, đúng như người dùng mong đợi khi điền form.

## Trong biểu mẫu

Ô nhập báo cho form item bao quanh về mọi thay đổi và mọi lần mất focus, qua tùy chọn plugin `formField`. Khi nằm trong một form khác, hãy truyền hook ngữ cảnh của form item đó vào `formField`. Lúc này các quy tắc của form item sẽ chạy, và trạng thái lỗi của form item sẽ tô màu cho ô. `status` (`error` hoặc `warning`) đặt trạng thái bằng tay, và giá trị này được ưu tiên hơn trạng thái của form item.

## Thuộc tính

`class` và `style` được gắn vào phần tử gốc. Các thuộc tính khác được chuyển xuống input gốc, gồm `autocomplete`, `inputmode`, `name`, `aria-*`, `data-*` và các listener như `@keydown`.

## Kích thước

Mọi control dùng chung một thang kích thước: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Input cỡ `base` cao bằng button cỡ `base`. Kích thước không hợp lệ sẽ được hiển thị như `base`.

## Chế độ expressive

Khi `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms), thay vì hiện ra ngay. Nếu không bật chế độ này thì không có gì thay đổi.
