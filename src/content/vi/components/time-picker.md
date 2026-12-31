---
summary: "Ô nhập để chọn một giờ trong ngày từ các cột giờ, phút và giây, theo đồng hồ 12 hoặc 24 giờ và có thể đặt bước nhảy."
keyboard:
  - "Khi focus ở ô nhập, nhấn mũi tên xuống để mở bảng chọn và di chuyển vào đó. Focus đến giờ đang chọn, hoặc lựa chọn đầu tiên chọn được."
  - "Khi focus ở ô nhập, nhấn Enter để xác nhận nội dung đã gõ, hoặc để mở bảng chọn."
  - "Nhấn Escape để đóng bảng chọn, bỏ bản nháp cùng nội dung đã gõ và trả focus về ô nhập. Khi focus ở ô nhập và bảng chọn đang đóng: bỏ nội dung đã gõ nếu nội dung đó chưa trở thành giá trị."
  - "Tab hoặc Shift+Tab. Ở ô nhập: đóng bảng chọn và chuyển focus đi tiếp. Trong bảng chọn: đến điểm dừng kế tiếp hoặc trước đó (từng cột, Now, OK). Khi đi quá điểm dừng cuối hoặc đầu, bảng chọn đóng lại và focus đi tiếp từ ô nhập."
  - "Trong một cột, nhấn mũi tên lên hoặc xuống để đến lựa chọn trước hoặc sau."
  - "Nhấn mũi tên trái hoặc phải để đến cột trước hoặc sau."
  - "Trong một cột, nhấn Home hoặc End để đến lựa chọn đầu tiên hoặc cuối cùng."
  - "Nhấn Enter hoặc Space để chọn lựa chọn đang được focus."
reduced:
  - "Bảng chọn hiện ra ngay lập tức."
---
# Time picker

Bảng chọn có những cột nào là do `format` quyết định. Với `HH:mm`, bảng có cột giờ và cột phút, còn `HH:mm:ss` có thêm cột giây. Khi bạn bật `use12Hours` (hoặc `format` có token `A` hay `a`), bảng có thêm cột AM và PM.

## Bản nháp, xác nhận và hủy

Bảng chọn làm việc trên một bản nháp, nên trong lúc người dùng đang chọn, component chưa phát event nào.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng bảng chọn. Khi có nút **OK**, người dùng xác nhận bằng nút **OK** hoặc bằng phím Enter trong ô nhập. Phím Enter nhận cả giá trị hợp lệ đã gõ lẫn lựa chọn đã thực hiện trong bảng đang mở. Preset là một lựa chọn hoàn chỉnh nên được xác nhận ngay. Một khoảng chỉ được xác nhận một lần, với cả hai đầu.
- **Hủy.** Phím Escape đóng bảng chọn, bỏ bản nháp và nội dung đã gõ, sau đó ô nhập hiện lại giá trị đã xác nhận và nhận focus. Khi bảng chọn đang đóng, Escape trong ô nhập cũng bỏ nội dung đã gõ như vậy. Ngoài Escape, không có thao tác nào khác được hiểu là hủy. Nếu một nút có mục đích hủy, nút đó phải ghi rõ là hủy.
- **Rời đi.** Nhấn Tab ra khỏi component, rời khỏi ô nhập và bấm ra ngoài đều được xử lý như nhau, dù người dùng bấm vào một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm có tác dụng, và nội dung đã gõ cũng được đọc. Nếu mới có một nửa cặp giá trị, hoặc giá trị không được chấp nhận, nội dung vẫn nằm trong ô và được đánh dấu không hợp lệ kèm lý do. Khi script gửi form, component cũng xử lý như vậy. Còn khi người dùng di chuyển giữa hai ô của một khoảng, hoặc chuyển sang cửa sổ khác, bản nháp vẫn được giữ.
- **Cảm ứng.** Thao tác chạm chỉ có tác dụng khi người dùng nhấc ngón tay lên. Nếu ngón tay đang cuộn trang thì không được tính là một cú bấm, nên bảng chọn vẫn mở và lựa chọn giữ nguyên.
- **Giá trị bị chặn thì cách nào cũng không được nhận.** Dù giá trị đó được gõ tay hay được chọn, component đều không chấp nhận, bất kể người dùng bấm **OK**, nhấn Enter, rời khỏi ô hay gửi form.
- **Clear** xác nhận ngay một giá trị rỗng. Event `change` được phát một lần cho mỗi lần xác nhận và không bao giờ phát cho bản nháp đã hủy.

## Giá trị

- Giá trị trả về có cùng kiểu với giá trị bạn truyền vào. Truyền dayjs thì nhận lại dayjs, truyền chuỗi kèm `valueFormat` thì nhận lại chuỗi (ví dụ `'18:30'`), còn truyền `Date` thì nhận lại `Date`. Khi chưa có giá trị, kết quả là chuỗi nếu đã đặt `valueFormat`, nếu không thì là dayjs của ngày hôm nay với giờ vừa chọn.
- Nếu giá trị là chuỗi mà không có `valueFormat`, component đọc và ghi chuỗi đó theo `format`.
- Mỗi lần người dùng chọn trong một cột, bản nháp thay đổi. **OK** xác nhận bản nháp và đóng bảng chọn. **Now** đặt giờ hiện tại, lùi về bước nhảy gần nhất.
- `hourStep`, `minuteStep` và `secondStep` ẩn những lựa chọn nằm giữa các bước nhảy.

## Bàn phím

Từ ô nhập, người dùng nhấn mũi tên xuống để đi vào các cột. Trong bảng chọn, mũi tên trái và phải chuyển cột, còn mũi tên lên và xuống di chuyển bên trong cột. Tab và Shift+Tab đi từ cột này sang cột khác rồi đến **Now** và **OK**, nên người dùng có thể xác nhận giờ mà chỉ dùng bàn phím. Khi nhấn Tab qua điểm dừng cuối, bảng đóng lại và focus đi tiếp từ ô nhập. Nếu giá trị nằm giữa hai bước nhảy, trong cột tương ứng không có lựa chọn nào được chọn và focus dừng ở lựa chọn đầu tiên.

## Nhập tay

Khi người dùng nhập tay, component đọc nội dung theo `format` lúc họ nhấn Enter hoặc rời khỏi ô. Nội dung không khớp hoặc giờ không tồn tại (`10:75`) vẫn nằm trong ô, được đánh dấu không hợp lệ kèm dòng chữ `ispa.timepicker.invalid` bên dưới. Nội dung gõ trong lúc bảng chọn đang mở cũng được đọc như vậy khi phím Tab hoặc một cú bấm ra ngoài đóng bảng.

## Văn bản không được chấp nhận

Ở những nơi có đổi giờ mùa hè, một ngày trong năm có thể bị mất một giờ. Giá trị không kèm ngày, chẳng hạn `02:30`, không bị ảnh hưởng và luôn được gửi đúng như đang hiển thị, dù là ngày nào trong năm. Còn giá trị `Date` hoặc dayjs có kèm ngày, nên component không chấp nhận giờ mà ngày đó không có.

Nội dung lỗi được xử lý giống như ở [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan). Model giữ giờ được chấp nhận gần nhất, form không được gửi, và nếu trang không dùng form thì bạn biết lỗi qua `textError`. Khi người dùng gõ giờ, ngày của giá trị được giữ nguyên, còn nếu chưa có giá trị thì component lấy ngày hôm nay.

## Flutter

`showIspaTimePicker` mở các cột cuộn chọn giờ từ bất kỳ thành phần nào bấm được. Hàm trả về giờ mà người dùng đã xác nhận bằng OK, hoặc null nếu họ đóng lại.

## Lớp expressive

Bảng chọn bật ra từ ô nhập và dùng bề mặt kính mờ khi bạn bật các công tắc expressive.
