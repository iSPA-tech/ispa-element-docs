---
summary: "Ô nhập văn bản một dòng, có thể kèm nút xóa, bộ đếm ký tự, nút hiện mật khẩu, nút tìm kiếm và chữ gắn trước hoặc sau ô."
keyboard:
  - "Phát event pressEnter. Ô tìm kiếm còn phát thêm search kèm nội dung đã nhập."
  - "Chuyển sang ô kế tiếp. Phím Tab bỏ qua nút xóa và nút tìm kiếm."
  - "Khi focus ở nút hiện mật khẩu: hiện hoặc ẩn mật khẩu, focus vẫn ở trên nút."
  - "Khi có gợi ý và focus đang ở nút chứa địa chỉ: đưa địa chỉ đó vào ô."
reduced:
  - "Đổi trạng thái ngay lập tức."
---
# Input

Đây là ô nhập văn bản một dòng, với nội dung nằm trong `v-model`.

## Giá trị và event

- `update:modelValue` mang theo nội dung của ô.
- `change` và `input` mang theo event gốc của trình duyệt và được phát ở mỗi lần gõ phím, nên những trang đang đọc `$event.target.value` vẫn chạy bình thường.
- Khi bộ gõ đang ghép chữ (như Telex tiếng Việt hoặc pinyin), component chờ đến lúc ghép xong mới phát event. Trong lúc đó, nếu ô được render lại thì chữ đang gõ vẫn còn, và khi người dùng nhấn Enter để chốt từ, component không hiểu nhầm đó là lệnh tìm kiếm. Nếu ô mất focus lúc từ còn gõ dở, component phát nội dung đúng như đang có. Trong React, `onChange` chạy ở mỗi lần gõ phím như mọi input của React, còn `onPressEnter` và `onSearch` bỏ qua phím Enter của bộ gõ.
  Trong Vue có một giới hạn: nếu form được gửi khi bộ gõ đang ghép chữ và focus vẫn ở trong ô, chẳng hạn do script gọi `requestSubmit()`, thì dữ liệu gửi đi là nội dung có trước khi ghép chữ.
- Có những bộ gõ không qua bước ghép chữ, như UniKey, hay bàn phím tiếng Việt của macOS ở một số ô nhập. Chúng sửa một từ bằng cách xóa rồi gõ lại, và mỗi bước là một event riêng. Vì vậy, trang tìm kiếm theo `input` nên chờ một chút rồi mới gửi yêu cầu, hoặc bỏ qua phản hồi của những từ khóa cũ.
- Component không bao giờ chuyển nội dung sang một dạng Unicode khác, nên người dùng dán vào thế nào thì dữ liệu gửi đi đúng như vậy.
- `pressEnter` mang theo keyboard event. Với `type="search"`, phím Enter, nút tìm kiếm và nút xóa còn phát `search` kèm nội dung của ô.
- `defaultValue` là nội dung ban đầu, dùng khi bạn không gắn giá trị nào cho ô.

## Các phần

- `allowClear`: nút xóa nội dung ô, chỉ hiện khi ô có giá trị và đang cho phép sửa.
- `showCount`: số ký tự, đếm đúng như mắt người nhìn thấy (một emoji là một ký tự). Khi có `maxlength`, bộ đếm hiện thêm giới hạn.
- `type="password"`: ô có thêm nút hiện và ẩn mật khẩu, và con trỏ nhập liệu vẫn ở nguyên vị trí khi bấm nút. Tên của nút luôn là "Show password", còn `aria-pressed` cho biết mật khẩu có đang hiện hay không. Nếu không cần nút này, bạn đặt `visibilityToggle="false"`.
- `type="search"`: nút tìm kiếm nằm ở cuối ô.
- Slot `prefix` và `suffix` nằm bên trong ô. `addonBefore` và `addonAfter` (chữ hoặc slot) được gắn bên ngoài ô.

Phím Tab đi thẳng từ ô này sang ô khác, không dừng ở nút xóa và nút tìm kiếm, vì người dùng bàn phím có thể bôi đen nội dung rồi xóa, hoặc nhấn Enter để tìm. Riêng nút hiện mật khẩu là một điểm dừng Tab, vì không có phím nào làm thay việc của nó.

## Gợi ý email

Khi có `type="email"` và `suggest`, component kiểm tra địa chỉ lúc người dùng rời khỏi ô. Nếu phần sau dấu `@` cuối cùng chỉ lệch một hoặc hai ký tự so với một tên miền quen thuộc (đảo chữ, thiếu, thừa hoặc gõ sai, ví dụ `gmial.com` thay cho `gmail.com`), bên dưới ô sẽ hiện dòng chữ `ispa.input.email-suggest`. Trong dòng này, `{email}` là một nút chứa toàn bộ địa chỉ đã sửa. Khi người dùng bấm nút, địa chỉ được đưa vào ô và focus trở lại ô.

- Các tên miền quen thuộc là `gmail.com`, `yahoo.com`, `yahoo.com.vn`, `outlook.com`, `hotmail.com`, `icloud.com` và `live.com`. Bạn có thể thay danh sách này bằng `suggestDomains`.
- Dòng gợi ý không hiện khi tên miền đã có trong danh sách, khi tên miền không gần giống tên nào trong danh sách (ví dụ `company.vn`), khi ô trống hoặc khi nội dung không có `@`.
- Dòng gợi ý nằm trong một live region kiểu polite, có sẵn trên trang từ trước lần gợi ý đầu tiên. Khi người dùng gõ tiếp, dòng này biến mất.
- Đây chỉ là lời gợi ý. Ô không chuyển sang trạng thái lỗi, không có bước kiểm tra nào được thêm, và form vẫn gửi đúng nội dung đã nhập. Phần so sánh tên miền do hàm `suggestEmailDomain` trong package core đảm nhận.
- Khi bật `suggest`, hàng chứa ô giữ nguyên chiều cao, còn dòng gợi ý nằm ở hàng bên dưới. Nếu không bật, bố cục của ô không thay đổi.

## Trong biểu mẫu

Mỗi khi nội dung thay đổi hoặc ô mất focus, component báo cho form item bao quanh qua tùy chọn plugin `formField`. Nếu bạn dùng form của một thư viện khác, hãy truyền hook lấy context của form item đó vào `formField`. Khi đó các quy tắc của form item sẽ chạy, và ô đổi màu theo trạng thái lỗi của form item. Bạn cũng có thể tự đặt trạng thái bằng `status` (`error` hoặc `warning`), giá trị này được ưu tiên hơn trạng thái của form item. Thông báo lỗi của form item được gắn làm mô tả cho input gốc (`aria-describedby`).

## Thuộc tính

`class` và `style` được gắn vào phần tử gốc. Mọi thuộc tính khác được chuyển xuống input gốc, chẳng hạn `autocomplete`, `inputmode`, `name`, `aria-*`, `data-*` và các listener như `@keydown`.

## Kích thước

Các ô nhập và nút dùng chung một thang kích thước: `xs` 24px, `sm` 28px, `base` 32px (mặc định), `md` 36px, `lg` 40px. Nhờ vậy, input cỡ `base` cao bằng button cỡ `base`. Kích thước không hợp lệ được hiển thị như `base`.

## Lớp expressive

Khi có `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms) thay vì hiện ra ngay. Nếu không bật công tắc này, viền hiện ra như bình thường.
