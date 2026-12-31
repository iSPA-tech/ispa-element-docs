---
summary: "Hai ô nhập để chọn giờ bắt đầu và giờ kết thúc trong ngày, dùng các cột của time picker."
keyboard:
  - "Khi focus ở ô nhập, nhấn mũi tên xuống để mở bảng chọn và di chuyển vào đó. Focus đến giờ đang chọn, hoặc lựa chọn đầu tiên chọn được."
  - "Khi focus ở ô nhập, nhấn Enter để xác nhận nội dung đã gõ, hoặc để mở bảng chọn."
  - "Nhấn Escape để đóng bảng chọn, bỏ bản nháp cùng nội dung đã gõ và trả focus về ô nhập. Khi focus ở ô nhập và bảng chọn đang đóng: bỏ nội dung đã gõ nếu nội dung đó chưa trở thành giá trị."
  - "Tab hoặc Shift+Tab. Ở ô nhập: đóng bảng chọn và chuyển focus đi tiếp. Trong bảng chọn: đến điểm dừng kế tiếp hoặc trước đó (từng cột, OK). Khi đi quá điểm dừng cuối hoặc đầu, bảng chọn đóng lại và focus đi tiếp từ ô nhập."
  - "Trong một cột, nhấn mũi tên lên hoặc xuống để đến lựa chọn trước hoặc sau."
  - "Nhấn mũi tên trái hoặc phải để đến cột trước hoặc sau."
  - "Nhấn Enter hoặc Space để chọn lựa chọn đang được focus."
reduced:
  - "Bảng chọn hiện ra ngay lập tức."
---
# Time range picker

Time range picker gồm hai time picker ghép lại, một cho giờ bắt đầu và một cho giờ kết thúc.

- Giá trị là `[start, end]`, với các kiểu dữ liệu giống như ở time picker.
- Ở giờ bắt đầu, nút **OK** hiện chữ **Next**. Khi người dùng bấm, giờ bắt đầu được xác nhận và bảng chọn chuyển sang giờ kết thúc. Nếu họ dùng bàn phím, focus cũng chuyển sang các cột của giờ kết thúc. **OK** ở giờ kết thúc xác nhận cả cặp.
- Người dùng có thể gõ tay vào từng ô. Component đọc nội dung khi họ nhấn Enter hoặc rời khỏi ô, kể cả lúc bảng chọn đang mở. Nếu mới gõ một đầu mà đầu kia còn thiếu, nội dung nằm lại trong ô và chưa phải là giá trị, nên component không phát event nào và không gửi gì đi cho đến khi có đầu còn lại.
- Nội dung không khớp định dạng vẫn nằm trong ô, được đánh dấu không hợp lệ kèm dòng chữ `ispa.timepicker.invalid` bên dưới.
- Nếu giờ kết thúc đứng trước giờ bắt đầu, khoảng đó không hợp lệ, dù được gõ tay hay được chọn. Cả hai giờ vẫn giữ nguyên như đã nhập, ô giờ kết thúc được đánh dấu không hợp lệ kèm dòng chữ `ispa.timepicker.end_before_start` bên dưới, nút **OK** ở giờ kết thúc bị vô hiệu hóa và component không phát event nào. Giá trị do trang truyền vào theo thứ tự đó cũng bị đánh dấu như vậy. Hai giờ bằng nhau là hợp lệ.
- Khi có `autoSwap`, component đổi chỗ hai giờ thay vì báo lỗi, và dòng chữ sau ô giờ kết thúc ghi "Swapped".
- Khi có `allowOvernight`, component giữ nguyên hai giờ như đã nhập và dòng chữ đó ghi "Next day". Prop này được ưu tiên hơn `autoSwap`.
- Nếu người dùng gõ một đầu sai thứ tự so với đầu kia, trong khi đầu kia chưa được sửa, nội dung chờ trong ô và component chưa phát event nào. Khi đầu kia được gõ hoặc focus rời khỏi component, cặp giờ được đổi chỗ nếu có `autoSwap`, còn không thì bị báo lỗi. Nhấn Escape khi bảng chọn đang mở sẽ bỏ nội dung đang chờ. Khi có `allowOvernight` thì không có gì phải chờ.

## Bản nháp, xác nhận và hủy

Bảng chọn làm việc trên một bản nháp, nên trong lúc người dùng đang chọn, component chưa phát event nào.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng bảng chọn. Khi có nút **OK**, người dùng xác nhận bằng nút **OK** hoặc bằng phím Enter trong ô nhập. Phím Enter nhận cả giá trị hợp lệ đã gõ lẫn lựa chọn đã thực hiện trong bảng đang mở. Preset là một lựa chọn hoàn chỉnh nên được xác nhận ngay. Một khoảng chỉ được xác nhận một lần, với cả hai đầu.
- **Hủy.** Phím Escape đóng bảng chọn, bỏ bản nháp và nội dung đã gõ, sau đó ô nhập hiện lại giá trị đã xác nhận và nhận focus. Khi bảng chọn đang đóng, Escape trong ô nhập cũng bỏ nội dung đã gõ như vậy. Ngoài Escape, không có thao tác nào khác được hiểu là hủy. Nếu một nút có mục đích hủy, nút đó phải ghi rõ là hủy.
- **Rời đi.** Nhấn Tab ra khỏi component, rời khỏi ô nhập và bấm ra ngoài đều được xử lý như nhau, dù người dùng bấm vào một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm có tác dụng, và nội dung đã gõ cũng được đọc. Nếu mới có một nửa cặp giá trị, hoặc giá trị không được chấp nhận, nội dung vẫn nằm trong ô và được đánh dấu không hợp lệ kèm lý do. Khi script gửi form, component cũng xử lý như vậy. Còn khi người dùng di chuyển giữa hai ô của một khoảng, hoặc chuyển sang cửa sổ khác, bản nháp vẫn được giữ.
- **Cảm ứng.** Thao tác chạm chỉ có tác dụng khi người dùng nhấc ngón tay lên. Nếu ngón tay đang cuộn trang thì không được tính là một cú bấm, nên bảng chọn vẫn mở và lựa chọn giữ nguyên.
- **Giá trị bị chặn thì cách nào cũng không được nhận.** Dù giá trị đó được gõ tay hay được chọn, component đều không chấp nhận, bất kể người dùng bấm **OK**, nhấn Enter, rời khỏi ô hay gửi form.
- **Clear** xác nhận ngay một giá trị rỗng. Event `change` được phát một lần cho mỗi lần xác nhận và không bao giờ phát cho bản nháp đã hủy.

## Văn bản không được chấp nhận

Từng đầu của khoảng được xử lý như ở [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan). Form không được gửi khi một đầu có nội dung không được chấp nhận, khi một đầu còn thiếu trong khi đầu kia đã được gõ (`ispa.timepicker.incomplete`), hoặc khi giờ kết thúc gõ tay đứng trước giờ bắt đầu. Riêng giá trị do trang truyền vào theo thứ tự đó thì chỉ bị đánh dấu. Đó vẫn là giá trị hiện tại, nên ở mọi package web, giá trị này vẫn được gửi cho đến khi người dùng sửa.

Có ba trường hợp được xử lý như ở [range picker](range-picker.md#van-ban-khong-duoc-chap-nhan): một đầu bị xóa trống, một đầu bị trang vô hiệu hóa (đầu này giữ nguyên giá trị nên `autoSwap` không đổi chỗ), và form được gửi khi bảng chọn đang mở.

## Lớp expressive

Hiệu ứng giống như ở time picker.
