---
summary: "Trường chọn giờ trong ngày với các cột giờ, phút và giây, đồng hồ 12 hoặc 24 giờ và các bước nhảy."
keyboard:
  - "trong trường nhập: mở panel và di chuyển vào đó, đến ngày đang chọn hoặc ngày đầu tiên được phép chọn"
  - "trong trường nhập: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, giữ nguyên giá trị và quay lại trường nhập"
  - "đóng panel và chuyển focus khỏi trường nhập"
  - "trong một cột: chuyển đến lựa chọn trước hoặc sau"
  - "chuyển đến cột trước hoặc sau"
  - "trong một cột: lựa chọn đầu tiên và cuối cùng"
  - "chọn lựa chọn đang được focus"
reduced:
  - "hiện ra ngay lập tức"
---
# Time picker

`a-time-picker` của ant-design. Các cột hiển thị được quyết định bởi `format`: `HH:mm` có giờ và phút, `HH:mm:ss` thêm giây, và `use12Hours` (hoặc một token `A` hay `a`) thêm một cột AM và PM.

## Giá trị

- Giá trị dayjs được trả về dưới dạng dayjs, chuỗi với `valueFormat` được trả về dưới dạng chuỗi (`'18:30'`), `Date` được trả về dưới dạng `Date`. Khi chưa có giá trị, nếu đã đặt `valueFormat` thì kết quả là chuỗi, ngược lại là giá trị dayjs của hôm nay tại thời điểm đó.
- Giá trị chuỗi không có `valueFormat` được đọc và ghi theo `format`.
- Chọn trong một cột sẽ thay đổi bản nháp; **OK** xác nhận bản nháp và đóng panel. **Now** đặt giờ hiện tại.
- `hourStep`, `minuteStep` và `secondStep` ẩn các lựa chọn nằm giữa các bước nhảy.

## Bàn phím

Từ trường nhập, ArrowDown đưa vào các cột; ArrowLeft và ArrowRight đổi cột còn các mũi tên lên và xuống di chuyển bên trong cột. Escape đóng panel và quay lại trường nhập.

## Expressive

Panel bật ra từ trường nhập và dùng bề mặt mờ kính (frosted) khi bật các công tắc opt-in.
