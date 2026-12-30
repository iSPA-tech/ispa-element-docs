---
summary: "Trường chọn giờ trong ngày, với các cột giờ, phút và giây. Hỗ trợ đồng hồ 12 hoặc 24 giờ và các bước nhảy."
keyboard:
  - "trong trường nhập: mở panel và di chuyển vào đó, đến ngày đang chọn hoặc ngày đầu tiên được phép chọn"
  - "trong trường nhập: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, bỏ bản nháp và văn bản đã gõ rồi trả focus về trường. Trong trường khi panel đang đóng: bỏ văn bản đã gõ chưa trở thành giá trị"
  - "trong trường nhập: đóng panel và đi tiếp. Trong panel: đến điểm dừng kế tiếp hoặc trước đó (từng cột, Now, OK); đi quá điểm cuối hoặc điểm đầu thì panel đóng và focus đi tiếp từ trường nhập"
  - "trong một cột: chuyển đến lựa chọn trước hoặc sau"
  - "chuyển đến cột trước hoặc sau"
  - "trong một cột: đi đến lựa chọn đầu tiên và cuối cùng"
  - "chọn lựa chọn đang được focus"
reduced:
  - "hiện ra ngay lập tức"
---
# Time picker

Các cột hiển thị được quyết định bởi `format`. `HH:mm` có giờ và phút. `HH:mm:ss` thêm giây. Khi bật `use12Hours` (hoặc có token `A` hay `a` trong `format`), panel thêm một cột AM và PM.

## Bản nháp, xác nhận và hủy

Panel làm việc trên một bản nháp: không có event nào được phát trong lúc đang chọn.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng panel. Khi có nút **OK**, **OK** xác nhận, và phím Enter trong trường cũng vậy: Enter nhận giá trị hợp lệ đã gõ và lựa chọn đã thực hiện trong panel đang mở. Một preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape đóng panel, bỏ bản nháp và văn bản đã gõ; trường hiện lại giá trị đã xác nhận và nhận focus. Khi panel đang đóng, Escape trong trường cũng bỏ văn bản đã gõ theo cách đó. Ngoài ra không có thao tác nào khác là hủy: điều khiển nào có ý định hủy thì phải tự thực hiện.
- **Rời đi.** Nhấn Tab ra khỏi control, rời khỏi trường của control và bấm ra ngoài được xử lý như nhau, dù bấm vào đâu: một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm thực hiện việc của nó, và văn bản đã gõ được đọc. Nửa cặp, hoặc giá trị bị từ chối, vẫn nằm trong trường, được đánh dấu không hợp lệ kèm lý do. Lệnh submit từ script cũng được xử lý như vậy. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp, chuyển sang cửa sổ khác cũng vậy.
- **Cảm ứng.** Ngón tay chỉ có tác dụng khi được nhấc lên. Thao tác cuộn trang không được tính là một cú bấm: panel vẫn mở và lựa chọn giữ nguyên.
- **Đã bị từ chối thì ở đâu cũng bị từ chối.** Giá trị bị chặn đều bị từ chối bởi **OK**, Enter, thao tác rời đi và lệnh submit, dù được gõ tay hay được chọn.
- **Clear** xác nhận ngay một giá trị rỗng. `change` được phát một lần cho mỗi lần xác nhận và không bao giờ cho một bản nháp đã hủy.

## Giá trị

- Giá trị dayjs trả về dưới dạng dayjs. Chuỗi có `valueFormat` trả về dưới dạng chuỗi, ví dụ `'18:30'`. `Date` trả về dưới dạng `Date`. Khi chưa có giá trị: nếu đã đặt `valueFormat`, kết quả là chuỗi; nếu không, kết quả là giá trị dayjs của hôm nay tại thời điểm đó.
- Giá trị chuỗi không đi kèm `valueFormat` được đọc và ghi theo `format`.
- Chọn trong một cột sẽ thay đổi bản nháp. **OK** xác nhận bản nháp và đóng panel. **Now** đặt giờ hiện tại, lùi về đúng các bước nhảy.
- `hourStep`, `minuteStep` và `secondStep` ẩn các lựa chọn nằm giữa các bước nhảy.

## Bàn phím

Từ trường nhập, phím ArrowDown đưa focus vào các cột. ArrowLeft và ArrowRight đổi cột. Các mũi tên lên và xuống di chuyển bên trong cột. Tab và Shift+Tab đi từ cột này sang cột khác rồi đến **Now** và **OK**, nên có thể xác nhận giờ chỉ bằng bàn phím. Nhấn Tab quá điểm dừng cuối thì panel đóng và focus đi tiếp từ trường nhập. Giá trị nằm giữa các bước nhảy không chọn gì trong cột của nó, và điểm dừng là lựa chọn đầu tiên.

## Nhập tay

Khi nhấn Enter hoặc rời khỏi trường, văn bản được đọc theo `format`. Văn bản không đúng định dạng hoặc giờ không tồn tại (`10:75`) vẫn nằm trong trường, được đánh dấu không hợp lệ, với `ispa.timepicker.invalid` ở bên dưới. Văn bản gõ trong lúc panel đang mở cũng được đọc như vậy khi Tab hoặc một cú bấm ra ngoài đóng panel.

## Văn bản không được chấp nhận

Giá trị không kèm ngày, chẳng hạn `02:30`, không chịu ảnh hưởng của việc đổi giờ: nó được gửi đúng như đang hiển thị, vào bất kỳ ngày nào trong năm. Giá trị `Date` hoặc dayjs có kèm ngày, nên giờ bị ngày đó bỏ qua sẽ bị từ chối.

Áp dụng như [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan): model giữ giờ được chấp nhận gần nhất, form không được gửi, và `textError` báo cho trang không dùng form. Giờ gõ tay giữ nguyên ngày của giá trị; khi chưa có giá trị thì lấy ngày hôm nay.

## Flutter

`showIspaTimePicker` mở các bánh xe chọn giờ từ bất kỳ thành phần nào bấm được, và trả về giờ mà người dùng xác nhận bằng OK, hoặc null khi bị đóng.

## Lớp expressive

Panel bật ra từ trường nhập. Khi bật các công tắc opt-in, panel dùng bề mặt mờ kính (frosted).
