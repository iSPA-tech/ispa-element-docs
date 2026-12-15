---
summary: "Trường chọn một ngày, tuần, tháng, quý hoặc năm từ lịch, hỗ trợ nhập tay, giá trị đặt sẵn và giờ (tùy chọn)."
keyboard:
  - "trong trường nhập: mở panel và di chuyển vào đó, đến ngày đang chọn hoặc ngày đầu tiên được phép chọn"
  - "trong trường nhập: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, giữ nguyên giá trị và quay lại trường nhập"
  - "đóng panel và chuyển focus khỏi trường nhập"
  - "di chuyển một ngày"
  - "di chuyển một tuần"
  - "di chuyển một tháng, giữ Shift để di chuyển một năm"
  - "đi đến đầu và cuối tuần"
  - "chọn ngày đang được focus; không thể chọn ngày bị vô hiệu hóa"
  - "lưới tháng, quý và năm: di chuyển một ô, ba ô khi dùng mũi tên lên và xuống"
reduced:
  - "hiện ra ngay lập tức"
  - "đổi ngay lập tức"
---
# Date picker

`a-date-picker` của ant-design: một trường có thể nhập tay, kèm panel lịch bên dưới. Panel được đặt vị trí bởi cùng lớp nổi (floating layer) với select, nên nó tự lật và dịch chuyển để nằm trong viewport, và theo các công tắc expressive.

## Giá trị

- Giá trị **dayjs** được trả về dưới dạng dayjs. Giá trị **chuỗi** được trả về dưới dạng chuỗi viết theo `valueFormat`. Giá trị `Date` được trả về dưới dạng `Date`. Khi chưa có giá trị, nếu đã đặt `valueFormat` thì kết quả là chuỗi, ngược lại là giá trị dayjs, giống ant-design. `dayjs` là một peer tùy chọn: chỉ được nạp khi cần đến giá trị dayjs.
- `format` là định dạng hiển thị trong trường (`YYYY-MM-DD`, kèm giờ là `YYYY-MM-DD HH:mm:ss`, `YYYY-MM` cho `month`, `YYYY-[Q]Q` cho `quarter`, `YYYY` cho `year`, `YYYY-[W]WW` cho `week`). Các token: `YYYY YY MM M DD D HH H hh h mm m ss s A a Q WW W` và `[text]`. Các dạng tên (`MMMM`) vẫn hiển thị nhưng không thể nhập ngược lại.
- Giá trị `week`, `month`, `quarter` hoặc `year` là ngày đầu tiên của khoảng thời gian đó.
- Chọn một ngày sẽ giữ nguyên giờ của giá trị hiện tại, hoặc là nửa đêm nếu chưa có giá trị.

## Panel

- Phần đầu có các nút cho năm và tháng trước, sau, cùng một nút cho tháng và một nút cho năm: các nút này mở lưới tháng và lưới năm. Picker `month`, `quarter` hoặc `year` bắt đầu ở đúng lưới đó.
- Tên tháng, tên thứ và ngày đầu tuần lấy từ `Intl` và `locale` của plugin.
- `disabledDate(current)` nhận một giá trị dayjs (hoặc `Date` khi dayjs chưa được nạp). Ngày bị vô hiệu hóa mang `aria-disabled` và không thể chọn; bàn phím vẫn có thể di chuyển đến ngày đó.
- `showTime` (hoặc `{ format, use12Hours, hourStep, minuteStep, secondStep }`) thêm các cột giờ, phút và giây. Giá trị được xác nhận bằng **OK**; khi không có `showTime`, chọn một ngày sẽ xác nhận và đóng panel.
- `presets`: `[{ label, value }]`; bấm vào sẽ đặt giá trị. Nút **Today** đi theo lưới đang hiển thị.
- Nhập tay: nhấn Enter hoặc rời khỏi trường sẽ đọc văn bản theo `format`; văn bản không khớp, hoặc một ngày bị vô hiệu hóa, sẽ được trả về giá trị trước đó.

## Chiều rộng panel

Panel rộng bằng một lịch (khoảng 17rem) và được giữ trong viewport, nên vừa với màn hình 320px.

## Expressive

Panel bật ra từ trường nhập và dùng bề mặt mờ kính (frosted) khi bật các công tắc opt-in; nếu không bật thì không có gì thay đổi.
