---
summary: "Ô nhập văn bản một dòng. Có thể kèm nút xóa, bộ đếm ký tự, nút hiện mật khẩu, nút tìm kiếm và văn bản gắn trước hoặc sau ô."
keyboard:
  - "phát pressEnter. Ô tìm kiếm còn phát thêm search kèm nội dung đã nhập."
  - "chuyển sang ô kế tiếp. Các nút xóa và tìm kiếm không nằm trong thứ tự Tab."
  - "trên nút hiện mật khẩu, hiện hoặc ẩn mật khẩu; focus vẫn ở trên nút"
  - "khi đang hiện gợi ý, nút địa chỉ đang có focus sẽ đưa gợi ý đó vào ô"
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Input

Ô nhập văn bản cho một dòng. `v-model` giữ nội dung của ô.

## Giá trị và event

- `update:modelValue` mang theo nội dung văn bản.
- `change` và `input` mang theo event gốc của trình duyệt, phát ra ở mỗi lần gõ phím. Trang nào đọc `$event.target.value` vẫn chạy bình thường.
- Khi bộ gõ đang soạn chữ (như Telex tiếng Việt hoặc pinyin), chưa có event nào được phát. Event chỉ phát sau khi soạn xong. Khi ô được render lại, chữ đang soạn vẫn được giữ, và phím Enter dùng để xác nhận chữ đang soạn không được tính là lệnh tìm kiếm. Ô mất focus khi đang gõ dở một từ sẽ phát văn bản đúng như đang có. Trong React, `onChange` chạy ở mỗi lần gõ phím, theo cách của React, còn `onPressEnter` và `onSearch` bỏ qua phím Enter của bộ gõ.
  Giới hạn trong Vue: một lần submit giữa lúc đang soạn chữ mà focus vẫn ở trong ô, chẳng hạn do script gọi `requestSubmit()`, sẽ gửi văn bản có trước đó.
- Bàn phím không dùng bước soạn chữ (UniKey, bàn phím tiếng Việt của macOS ở một số trường) sửa một từ bằng cách xóa rồi gõ lại: mỗi bước là một event riêng. Trang tìm kiếm theo `input` nên chờ một chút, hoặc bỏ câu trả lời của những văn bản cũ.
- Văn bản không bao giờ bị viết lại sang một dạng Unicode khác: dán vào thế nào thì gửi đi thế ấy.
- `pressEnter` mang theo keyboard event. Với `type="search"`, Enter, nút tìm kiếm và nút xóa cũng phát `search` kèm nội dung văn bản.
- `defaultValue` là nội dung ban đầu, dùng khi không có giá trị nào được ràng buộc.

## Các phần

- `allowClear`: nút làm trống ô. Nút này hiện khi ô có giá trị và ô đang cho phép sửa.
- `showCount`: số ký tự, đếm theo cách người ta vẫn đếm (một emoji tính là một ký tự). Khi có `maxlength`, bộ đếm hiện thêm giới hạn.
- `type="password"`: nút hiện và ẩn mật khẩu. Nút này giữ nguyên vị trí con trỏ. Tên của nút luôn là "Show password", còn `aria-pressed` cho biết mật khẩu có đang hiện hay không. Đặt `visibilityToggle="false"` để bỏ nút.
- `type="search"`: nút tìm kiếm nằm ở cuối ô.
- Slot `prefix` và `suffix` nằm bên trong ô. `addonBefore` và `addonAfter` (văn bản hoặc slot) được gắn bên ngoài ô.

Nút xóa và nút tìm kiếm không nằm trong thứ tự Tab: Tab đi từ ô này sang ô khác, còn người dùng bàn phím xóa bằng cách chọn văn bản rồi xóa, và tìm kiếm bằng Enter. Nút mật khẩu là một điểm dừng Tab, vì không có phím nào làm thay việc của nó.

## Gợi ý email

Với `type="email"` và `suggest`, ô sẽ kiểm tra nội dung khi bạn rời khỏi ô. Nếu phần sau dấu `@` cuối cùng chỉ sai một hoặc hai ký tự so với một tên miền quen thuộc (đảo chữ, thiếu, thừa hoặc gõ sai, ví dụ `gmial.com` thay cho `gmail.com`), một dòng dưới ô sẽ hiện `ispa.input.email-suggest`. Trong dòng này, `{email}` là một nút chứa toàn bộ địa chỉ đã sửa. Bấm nút này sẽ đưa địa chỉ vào ô, rồi trả focus về ô.

- Các tên miền quen thuộc là `gmail.com`, `yahoo.com`, `yahoo.com.vn`, `outlook.com`, `hotmail.com`, `icloud.com` và `live.com`. `suggestDomains` sẽ thay thế danh sách này.
- Không có dòng gợi ý trong các trường hợp sau: địa chỉ có tên miền nằm trong danh sách, tên miền không gần với tên nào trong danh sách (ví dụ `company.vn`), ô trống, hoặc giá trị không có `@`.
- Dòng gợi ý nằm trong một live region kiểu polite, có sẵn trên trang trước lần gợi ý đầu tiên. Khi bạn gõ tiếp, dòng này sẽ biến mất.
- Đây chỉ là gợi ý, không phải quy tắc. Ô không chuyển sang trạng thái lỗi, không kiểm tra thêm gì, và form vẫn gửi đúng nội dung đã nhập. Hàm `suggestEmailDomain` trong gói core thực hiện việc so khớp.
- Khi bật `suggest`, hàng chứa ô giữ nguyên chiều cao, còn dòng gợi ý xuống dòng bên dưới. Không bật thì không có gì thay đổi.

## Trong biểu mẫu

Ô nhập báo cho form item bao quanh về mọi thay đổi và mọi lần mất focus, qua tùy chọn plugin `formField`. Khi nằm trong một form khác, hãy truyền hook ngữ cảnh của form item đó vào `formField`. Lúc này các quy tắc của form item sẽ chạy, và trạng thái lỗi của form item sẽ tô màu cho ô. `status` (`error` hoặc `warning`) đặt trạng thái bằng tay, và giá trị này được ưu tiên hơn trạng thái của form item. Thông báo mà form item hiển thị được gắn làm mô tả cho input gốc (`aria-describedby`).

## Thuộc tính

`class` và `style` được gắn vào phần tử gốc. Các thuộc tính khác được chuyển xuống input gốc, gồm `autocomplete`, `inputmode`, `name`, `aria-*`, `data-*` và các listener như `@keydown`.

## Kích thước

Mọi control dùng chung một thang kích thước: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Input cỡ `base` cao bằng button cỡ `base`. Kích thước không hợp lệ sẽ được hiển thị như `base`.

## Lớp expressive

Khi `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms), thay vì hiện ra ngay. Nếu không bật chế độ này thì không có gì thay đổi.
