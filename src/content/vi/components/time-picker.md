---
summary: "Trường chọn giờ trong ngày, với các cột giờ, phút và giây. Hỗ trợ đồng hồ 12 hoặc 24 giờ và các bước nhảy."
keyboard:
  - "trong trường nhập: mở panel và di chuyển vào đó, đến ngày đang chọn hoặc ngày đầu tiên được phép chọn"
  - "trong trường nhập: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, giữ nguyên giá trị và quay lại trường nhập"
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

## Giá trị

- Giá trị dayjs trả về dưới dạng dayjs. Chuỗi có `valueFormat` trả về dưới dạng chuỗi, ví dụ `'18:30'`. `Date` trả về dưới dạng `Date`. Khi chưa có giá trị: nếu đã đặt `valueFormat`, kết quả là chuỗi; nếu không, kết quả là giá trị dayjs của hôm nay tại thời điểm đó.
- Giá trị chuỗi không đi kèm `valueFormat` được đọc và ghi theo `format`.
- Chọn trong một cột sẽ thay đổi bản nháp. **OK** xác nhận bản nháp và đóng panel. **Now** đặt giờ hiện tại.
- `hourStep`, `minuteStep` và `secondStep` ẩn các lựa chọn nằm giữa các bước nhảy.

## Bàn phím

Từ trường nhập, phím ArrowDown đưa focus vào các cột. ArrowLeft và ArrowRight đổi cột. Các mũi tên lên và xuống di chuyển bên trong cột. Tab và Shift+Tab đi từ cột này sang cột khác rồi đến **Now** và **OK**, nên có thể xác nhận giờ chỉ bằng bàn phím. Nhấn Tab quá điểm dừng cuối thì panel đóng và focus đi tiếp từ trường nhập. Giá trị nằm giữa các bước nhảy không chọn gì trong cột của nó, và điểm dừng là lựa chọn đầu tiên. Escape đóng panel, bỏ bản nháp và đưa focus về trường nhập.

## Nhập tay

Khi nhấn Enter hoặc rời khỏi trường, văn bản được đọc theo `format`. Văn bản không đúng định dạng hoặc giờ không tồn tại (`10:75`) sẽ trở về giá trị hiện có. Văn bản được gõ khi panel đang mở cũng được đọc theo cách đó khi panel đóng do nhấn Tab hoặc bấm ra ngoài; Escape không xác nhận nó.

## Lớp expressive

Panel bật ra từ trường nhập. Khi bật các công tắc opt-in, panel dùng bề mặt mờ kính (frosted).
