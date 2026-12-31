---
summary: "Hai ô nhập để chọn ngày bắt đầu và ngày kết thúc, dùng chung một lịch. Người dùng có thể gõ tay, chọn preset và chọn thêm giờ."
keyboard:
  - "Trong ô nhập: mở bảng chọn và đưa focus vào đó, đến ngày đã chọn hoặc ngày đầu tiên chọn được."
  - "Trong ô nhập: xác nhận nội dung đã gõ, hoặc mở bảng chọn."
  - "đóng bảng chọn, bỏ bản nháp và nội dung đã gõ rồi trả focus về ô nhập. Trong ô nhập khi bảng chọn đang đóng: bỏ nội dung đã gõ chưa trở thành giá trị"
  - "trong ô nhập, đóng bảng chọn và đi tiếp. Trong bảng chọn, đến điểm dừng kế tiếp hoặc trước đó (các preset, các nút ở phần đầu, lưới ngày, từng cột giờ, các nút ở phần chân). Khi đi quá điểm cuối hoặc điểm đầu, bảng chọn đóng lại và focus đi tiếp từ ô nhập."
  - "Mũi tên trái và phải: di chuyển một ngày."
  - "Mũi tên lên và xuống: di chuyển một tuần."
  - "di chuyển một tháng. Giữ Shift để di chuyển một năm."
  - "đến đầu tuần và cuối tuần"
  - "chọn ngày đang có focus. Không thể chọn ngày bị vô hiệu hóa."
reduced:
  - "Hiện ra ngay lập tức."
  - "Đổi ngay lập tức."
---
# Range picker

Range picker dùng chung lịch với date picker, nhưng có những điểm khác sau đây.

- Giá trị là `[start, end]`, với cùng các kiểu dữ liệu như date picker: dayjs, chuỗi kèm `valueFormat`, hoặc `Date`.
- Khi người dùng chọn ngày đầu tiên, component đặt ngày bắt đầu rồi chuyển sang ngày kết thúc. Sau khi chọn ngày thứ hai, khoảng được xác nhận. Nếu ngày thứ hai nằm trước ngày thứ nhất, hai ngày đổi chỗ cho nhau, nên ngày bắt đầu không bao giờ nằm sau ngày kết thúc. Khi khoảng còn trống, người dùng có thể chọn ngày kết thúc trước, và ngày này được giữ lại khi họ chọn tiếp ngày bắt đầu.
- Trong lúc chưa chọn ngày kết thúc, các ngày nằm giữa ngày bắt đầu và ngày đang được trỏ chuột hoặc focus sẽ hiện như một khoảng đã chọn.
- Component chỉ hiện một lịch thay vì hai lịch cạnh nhau, nên vừa với màn hình điện thoại. Người dùng đến được bất kỳ tháng nào bằng các nút tháng và năm. Các khoảng chọn nhanh được đặt qua `presets`.
- Người dùng có thể gõ tay vào từng ô. Khi focus chuyển sang ô còn lại, ngày chọn tiếp theo sẽ đặt vào đầu đó. Nội dung được đọc khi nhấn Enter và khi rời khỏi ô, kể cả lúc bảng chọn đang mở. Nếu mới gõ một đầu mà đầu kia còn thiếu, nội dung vẫn nằm trong ô và chưa phải là giá trị, nên component chưa phát event và chưa gửi gì cho đến khi biết đầu còn lại. Khi focus rời khỏi component, đầu còn thiếu được đánh dấu với `ispa.rangepicker.incomplete`. Nếu đầu vừa gõ sai thứ tự so với đầu chưa thay đổi, nó chờ trong ô cho đến khi người dùng gõ đầu kia hoặc focus rời khỏi component.
- Nội dung không khớp với `format` hay với định dạng nào trong `inputFormats`, hoặc là một ngày bị vô hiệu hóa, vẫn nằm trong ô, được đánh dấu không hợp lệ kèm lý do bên dưới. `inputFormats` áp dụng cho cả hai đầu, giống như ở [date picker](date-picker.md).
- Khi có `showTime`, khoảng được xác nhận bằng nút **OK**, sau khi cả hai đầu đều đã có ngày và giờ.

## Bản nháp, xác nhận và hủy

Bảng chọn làm việc trên một bản nháp, nên trong lúc người dùng đang chọn, component chưa phát event nào.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng bảng chọn. Khi có nút **OK**, người dùng xác nhận bằng nút **OK** hoặc bằng phím Enter trong ô nhập. Phím Enter nhận cả giá trị hợp lệ đã gõ lẫn lựa chọn đã thực hiện trong bảng đang mở. Preset là một lựa chọn hoàn chỉnh nên được xác nhận ngay. Một khoảng chỉ được xác nhận một lần, với cả hai đầu.
- **Hủy.** Phím Escape đóng bảng chọn, bỏ bản nháp và nội dung đã gõ, sau đó ô nhập hiện lại giá trị đã xác nhận và nhận focus. Khi bảng chọn đang đóng, Escape trong ô nhập cũng bỏ nội dung đã gõ như vậy. Ngoài Escape, không có thao tác nào khác được hiểu là hủy. Nếu một nút có mục đích hủy, nút đó phải ghi rõ là hủy.
- **Rời đi.** Nhấn Tab ra khỏi component, rời khỏi ô nhập và bấm ra ngoài đều được xử lý như nhau, dù người dùng bấm vào một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm có tác dụng, và nội dung đã gõ cũng được đọc. Nếu mới có một nửa cặp giá trị, hoặc giá trị không được chấp nhận, nội dung vẫn nằm trong ô và được đánh dấu không hợp lệ kèm lý do. Khi script gửi form, component cũng xử lý như vậy. Còn khi người dùng di chuyển giữa hai ô của một khoảng, hoặc chuyển sang cửa sổ khác, bản nháp vẫn được giữ.
- **Cảm ứng.** Thao tác chạm chỉ có tác dụng khi người dùng nhấc ngón tay lên. Nếu ngón tay đang cuộn trang thì không được tính là một cú bấm, nên bảng chọn vẫn mở và lựa chọn giữ nguyên.
- **Giá trị bị chặn thì cách nào cũng không được nhận.** Dù giá trị đó được gõ tay hay được chọn, component đều không chấp nhận, bất kể người dùng bấm **OK**, nhấn Enter, rời khỏi ô hay gửi form.
- **Xóa** (Clear) xác nhận ngay một giá trị rỗng. Event `change` được phát một lần cho mỗi lần xác nhận và không bao giờ phát cho bản nháp đã hủy.

## Văn bản không được chấp nhận

Từng đầu của khoảng được xử lý như [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan). Nếu một đầu có nội dung lỗi, hoặc còn thiếu trong khi đầu kia đã được gõ, đầu đó chặn lần gửi form và nhận focus. Giá trị cũ của đầu bị lỗi không được dùng, nên ngày bắt đầu mới không được xác nhận cùng với nó.

- Khi người dùng xóa trống một đầu, ngày cũ không quay lại. Đầu đó bị coi là thiếu (`ispa.rangepicker.incomplete`) cho đến khi họ nhập lại, xóa cả hai đầu, hoặc nhấn Escape để bỏ thay đổi. Xóa trống cả hai đầu sẽ xóa khoảng, còn nếu `allow-clear` đang tắt thì khoảng cũ được trả lại.
- Nếu một đầu bị trang vô hiệu hóa (`:disabled="[false, true]"`) và đang trống, component không coi đầu đó là thiếu mà xác nhận cặp giá trị với `null` ở đầu đó.
- Khi trang vô hiệu hóa một đầu, giá trị của đầu đó được giữ cố định. Trong HTML, Astro và Svelte, `readonly` trên một input gốc cũng có tác dụng như vậy. Việc chọn đầu kia không xóa giá trị này, bảng chọn không chuyển tiếp sang đầu đó, và hai đầu không đổi chỗ. Vì vậy, nếu hai đầu sai thứ tự thì component báo lỗi (`ispa.timepicker.end_before_start`).
- Nếu form được gửi, hoặc `validate()` của `IForm` (Vue) được gọi, trong lúc bảng chọn đang mở, kết quả tính theo những gì các ô đang hiển thị. Cặp đã chọn được gửi, còn ngày bắt đầu mới mà chưa có ngày kết thúc thì bị báo lỗi. Điều này gồm cả lựa chọn chưa được **OK** xác nhận. Khi mở lại bảng chọn ở đầu còn thiếu, lịch hiện tháng của đầu kia.
- HTML, Astro và Svelte cho phép cặp giá trị để ngỏ một đầu, vì có hai input gốc và một trong hai có thể trống. Ở đó, cặp được gõ hoặc xóa còn một đầu, hoặc được xác nhận bằng **OK**, vẫn là một giá trị. Riêng lựa chọn dở dang trong bảng chọn thì không, và sẽ chặn lần gửi.

## Lớp expressive

Giống date picker.
