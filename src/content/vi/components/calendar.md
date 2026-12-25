---
summary: "Lịch tháng hiển thị các sự kiện. Lưới luôn có sáu hàng nên chiều cao không đổi khi chuyển tháng. Trong Blade, nút tháng trước, tháng sau và hôm nay là các liên kết, nên lịch vẫn dùng được khi không có script."
keyboard:
  - { keys: [ArrowLeft, ArrowRight], action: "khi có selectable, ở một ngày: chuyển focus lùi hoặc tiến một ngày" }
  - { keys: [ArrowUp, ArrowDown], action: "khi có selectable, ở một ngày: chuyển focus lùi hoặc tiến một tuần" }
  - { keys: [Home, End], action: "khi có selectable, ở một ngày: chuyển focus tới ngày đầu hoặc ngày cuối của tuần" }
  - { keys: [PageUp, PageDown], action: "khi có selectable, ở một ngày: hiển thị tháng trước hoặc tháng sau và giữ focus ở cùng ngày trong tháng" }
  - { keys: [Enter, Space], action: "khi có selectable, ở một ngày: chọn ngày đó" }
  - { keys: [Enter, Space], action: "ở \"+N nữa\": hiện hoặc ẩn các sự kiện còn lại của ngày đó" }
reduced: []
---
# Calendar

Dùng để hiển thị lịch sinh hoạt của một giáo xứ, một trường học hoặc một nhóm làm việc theo từng tháng. Component này chỉ hiển thị sự kiện. Muốn chọn một khoảng ngày, hãy dùng `range-picker`.

- `month` có dạng `YYYY-MM`. Nếu bỏ trống, lịch hiển thị tháng của `today`. Trong Vue có thể dùng `v-model:month`. Khi trang không gắn `month`, component tự giữ tháng đang xem.
- `events` là danh sách các đối tượng `{ title, start, end?, href?, color? }`:
  - `start` có dạng `YYYY-MM-DD`, có thể kèm `T` hoặc dấu cách và giờ `HH:MM`. Ngày giờ được đọc đúng như đã ghi, không quy đổi múi giờ, vì server đã trả về giờ địa phương. Sự kiện nằm ở ngày trong phần ngày của `start`.
  - `end` là ngày cuối cùng và được tính cả ngày đó. Sự kiện có `end` sau `start` hiển thị ở mọi ngày nó bao phủ trong lưới. Nếu `end` không sau `start`, giá trị này bị bỏ qua.
  - Sự kiện thiếu `title`, hoặc có `start` không phải một ngày có thật, sẽ bị loại.
  - Trong một ngày, sự kiện cả ngày (không có giờ) đứng trước, sau đó xếp theo giờ rồi theo tiêu đề.
  - `color` là mã màu hex của chấm tròn. Giá trị khác hex sẽ dùng màu chính. Tiêu đề luôn dùng màu chữ `text-ink`, nên độ tương phản không phụ thuộc vào màu của sự kiện.
- `weekStart` là ngày đầu tuần, từ 0 (Chủ nhật) đến 6. Mặc định là 1, tức thứ Hai, theo thói quen ở Việt Nam.
- `today` cố định giá trị "hôm nay" khi render trên server và khi chạy test. Mặc định là ngày thực.
- `maxEvents` là số tiêu đề tối đa hiển thị trong một ô trước khi xuất hiện "+N nữa" (mặc định 3). "+N nữa" là một nút có `aria-expanded` (trong Blade là thẻ `<details>` gốc nên không cần script): nút này hiện các sự kiện còn lại của ngày ở bên dưới. Chỉ ngày đang mở mới làm hàng của nó cao thêm; khi sang tháng khác, mọi ngày đều ở trạng thái đóng.
- `selectable` biến các ngày thành nút bấm. `selected` là ngày được chọn (`YYYY-MM-DD`). Trong Vue có thể dùng `v-model:selected`.
- `monthParam` chỉ có trong Blade. Đây là tên tham số query mà các liên kết tháng trước, tháng sau và hôm nay sẽ đặt. Bản Vue không có URL nên không dùng tham số này.

Sự kiện của component gồm `update:month`, `update:selected`, `select` và `event-click`. Slot gồm `day` và `header-extra`.

## Kích thước ổn định

Lưới là một `<table>` luôn có sáu hàng, mỗi hàng bảy ngày, nên tháng có bốn tuần và tháng có sáu tuần cao bằng nhau. Các ngày ngoài tháng được làm mờ và vẫn hiển thị sự kiện của chúng.

Từ breakpoint `md` trở lên, mỗi ô cao tối thiểu `min-h-36` và hiển thị tiêu đề sự kiện, đủ chỗ cho ngày, ba tiêu đề và dòng "+N nữa". Dưới `md`, mỗi ô cao `h-12` và chỉ hiển thị ngày cùng các chấm màu. Bên dưới lưới có thêm danh sách các ngày trong tháng có sự kiện, để người dùng điện thoại đọc được cả tháng mà không cần chạm vào từng ô.

## Cấu trúc HTML

- Tiêu đề là tháng và năm theo ngôn ngữ của trang (Vue dùng `Intl.DateTimeFormat`, Blade dùng định dạng đã dịch của Carbon). Thẻ `<caption>` lặp lại tiêu đề này và được ẩn khỏi mắt người dùng nhưng vẫn đọc được bằng trình đọc màn hình.
- Tiêu đề cột là `<th scope="col">` với tên ngày viết tắt, tên đầy đủ nằm trong `abbr`.
- Khi có `selectable`, bảng có `role="grid"`, các ngày là nút bấm và lưới chỉ có một điểm dừng Tab: ngày đang chọn, nếu không có thì hôm nay, nếu không có nữa thì ngày đầu tiên của tháng.
- Hôm nay có `aria-current="date"`. Ngày đang chọn có `aria-pressed="true"`.
- Tiêu đề sự kiện là liên kết khi có `href` an toàn (`safeHref`: địa chỉ chạy mã, ví dụ `javascript:`, sẽ bị bỏ). Nếu không có liên kết mà trang lắng nghe `event-click`, tiêu đề là nút bấm. Còn lại là văn bản thường.
- Slot `day` của Vue (có phạm vi `{ date, events, inMonth, isToday }`) thay thế phần sự kiện bên trong ô. Slot `header-extra` nằm ở phần đầu lịch, phù hợp để đặt nút "Sự kiện mới". Blade không có slot `day`, còn slot `header-extra` hoạt động như bản Vue.

## Blade

`<x-ispa::calendar>` render toàn bộ tháng ngay trên server. `events` có thể là một Collection, với các phần tử là mảng, object hoặc model. Một đối tượng ngày được đọc theo ngày và giờ của nó; nếu đúng nửa đêm thì đó là ngày không kèm giờ (sự kiện cả ngày). Các liên kết tháng trước, tháng sau và hôm nay giữ nguyên các tham số query khác và đặt `?month=YYYY-MM` (tên tham số là `monthParam`), nên lịch hoạt động khi không có script.

Alpine data `ispaCalendar` bổ sung thao tác bàn phím khi có `selectable` và phát các DOM event `calendar-select` (`detail.date`) và `calendar-month` (`detail.month`). Có thể hủy `calendar-month` để trang tự xử lý việc đổi tháng. Khi người dùng dùng bàn phím để sang một tháng chưa nằm trong lưới, trang tải tháng đó qua cùng liên kết nói trên.

Các hàm xử lý tháng dùng chung với Vue: lớp PHP `IspaTech\Element\Blade\CalendarMonth` và module core đọc cùng một bộ trường hợp (`packages/contracts/fixtures/calendar.json`), nên cho ra cùng một lưới và cùng các sự kiện ở từng ngày.

## Lớp expressive

Không có hiệu ứng nào. Tháng đổi ngay lập tức, ngày được chọn chỉ đổi màu.
