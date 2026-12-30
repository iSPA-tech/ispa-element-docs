---
summary: "Trường chọn giờ trong ngày, với các cột giờ, phút và giây. Hỗ trợ đồng hồ 12 hoặc 24 giờ và các bước nhảy."
keyboard:
  - "trong trường nhập: mở panel và di chuyển vào đó, đến ngày đang chọn hoặc ngày đầu tiên được phép chọn"
  - "trong trường nhập: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, bỏ bản nháp cùng văn bản đã gõ và quay lại trường nhập. Trong Vue, khi focus ở trường nhập và panel đã đóng: bỏ văn bản đã gõ nếu văn bản đó không phải là giá trị"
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

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng panel. Khi có nút **OK**, **OK** xác nhận, và nhấn Enter trong trường với một giá trị nhập tay hợp lệ cũng xác nhận. Một preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape đóng panel, bỏ bản nháp và văn bản đã gõ; trường hiện lại giá trị đã xác nhận và giữ focus. Khi panel đã đóng, Escape trong trường cũng bỏ văn bản đã gõ theo cách đó. Thao tác bấm ra ngoài đóng panel và bỏ những gì mới chỉ được chọn trong panel. Trong React, HTML, Astro, Svelte và Blade, Escape không làm gì khi panel đã đóng.
- **Văn bản đã gõ.** Thao tác bấm ra ngoài không hủy văn bản đã gõ: văn bản được đọc, giống như khi rời khỏi trường. Người gõ một ngày rồi bấm nút gửi không hề hủy ngày đó.
- **Rời đi.** Nhấn Tab ra khỏi control, hoặc rời khỏi trường của nó, sẽ xác nhận một bản nháp đầy đủ và hợp lệ. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp.
- **Clear** xác nhận ngay một giá trị rỗng. `change` được phát một lần cho mỗi lần xác nhận và không bao giờ cho một bản nháp đã hủy.

## Giá trị

- Giá trị dayjs trả về dưới dạng dayjs. Chuỗi có `valueFormat` trả về dưới dạng chuỗi, ví dụ `'18:30'`. `Date` trả về dưới dạng `Date`. Khi chưa có giá trị: nếu đã đặt `valueFormat`, kết quả là chuỗi; nếu không, kết quả là giá trị dayjs của hôm nay tại thời điểm đó.
- Giá trị chuỗi không đi kèm `valueFormat` được đọc và ghi theo `format`.
- Chọn trong một cột sẽ thay đổi bản nháp. **OK** xác nhận bản nháp và đóng panel. **Now** đặt giờ hiện tại, lùi về đúng các bước nhảy.
- `hourStep`, `minuteStep` và `secondStep` ẩn các lựa chọn nằm giữa các bước nhảy.

## Bàn phím

Từ trường nhập, phím ArrowDown đưa focus vào các cột. ArrowLeft và ArrowRight đổi cột. Các mũi tên lên và xuống di chuyển bên trong cột. Tab và Shift+Tab đi từ cột này sang cột khác rồi đến **Now** và **OK**, nên có thể xác nhận giờ chỉ bằng bàn phím. Nhấn Tab quá điểm dừng cuối thì panel đóng và focus đi tiếp từ trường nhập. Giá trị nằm giữa các bước nhảy không chọn gì trong cột của nó, và điểm dừng là lựa chọn đầu tiên.

## Nhập tay

Khi nhấn Enter hoặc rời khỏi trường, văn bản được đọc theo `format`. Văn bản không đúng định dạng hoặc giờ không tồn tại (`10:75`) sẽ nằm lại trong trường, được đánh dấu là không hợp lệ, với `ispa.timepicker.invalid` ở bên dưới. Văn bản được gõ khi panel đang mở cũng được đọc theo cách đó khi panel đóng do nhấn Tab hoặc bấm ra ngoài.

## Văn bản không được chấp nhận

Giống [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan): model giữ giờ được chấp nhận gần nhất, form không được gửi, và `textError` báo cho trang không dùng form. Giờ được gõ giữ nguyên ngày của giá trị; khi chưa có giá trị thì đó là ngày hôm nay.

## Flutter

`showIspaTimePicker` mở các bánh xe chọn giờ từ bất kỳ thành phần nào bấm được, và trả về giờ mà người dùng xác nhận bằng OK, hoặc null khi bị đóng.

## Lớp expressive

Panel bật ra từ trường nhập. Khi bật các công tắc opt-in, panel dùng bề mặt mờ kính (frosted).
