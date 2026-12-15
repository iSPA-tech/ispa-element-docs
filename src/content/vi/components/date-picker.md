---
summary: "Trường chọn một ngày, tuần, tháng, quý hoặc năm từ lịch. Bạn có thể gõ tay, chọn giá trị đặt sẵn, và thêm giờ nếu cần."
keyboard:
  - "Khi focus ở trường nhập, nhấn mũi tên xuống để mở panel và di chuyển vào đó. Focus đến ngày đang chọn, hoặc ngày khả dụng đầu tiên."
  - "Khi focus ở trường nhập, nhấn Enter để xác nhận văn bản đã gõ, hoặc để mở panel."
  - "Nhấn Escape để đóng panel, giữ nguyên giá trị và quay về trường nhập."
  - "Nhấn Tab để đóng panel và chuyển focus ra khỏi trường nhập."
  - "Nhấn mũi tên trái hoặc phải để di chuyển một ngày."
  - "Nhấn mũi tên lên hoặc xuống để di chuyển một tuần."
  - "Nhấn Page Up hoặc Page Down để di chuyển một tháng. Giữ Shift để di chuyển một năm."
  - "Nhấn Home hoặc End để đi đến đầu và cuối tuần."
  - "Nhấn Enter hoặc Space để chọn ngày đang được focus. Không thể chọn ngày bị vô hiệu hóa."
  - "Ở lưới tháng, quý và năm: mũi tên trái hoặc phải di chuyển một ô. Mũi tên lên hoặc xuống di chuyển ba ô."
reduced:
  - "Panel hiện ra ngay lập tức."
  - "Đổi trạng thái ngay lập tức."
---
# Date picker

Đây là một trường có thể gõ tay, kèm theo một panel lịch ở bên dưới. Panel được định vị bởi cùng lớp nổi (floating layer) mà select dùng. Nhờ vậy, panel tự lật và dịch chuyển để luôn nằm trong viewport. Panel cũng theo các công tắc expressive.

## Giá trị

- Giá trị **dayjs** được trả về dưới dạng dayjs. Giá trị **chuỗi** được trả về dưới dạng chuỗi, theo đúng `valueFormat`. Giá trị `Date` được trả về dưới dạng `Date`. Khi chưa có giá trị, nếu đã đặt `valueFormat` thì kết quả là chuỗi. Nếu không, kết quả là dayjs. `dayjs` là một peer tùy chọn. Package này chỉ nạp `dayjs` khi thực sự cần một giá trị dayjs.
- `format` là định dạng hiển thị trong trường. Ví dụ `YYYY-MM-DD` cho ngày, `YYYY-MM-DD HH:mm:ss` khi có giờ, `YYYY-MM` cho `month`, `YYYY-[Q]Q` cho `quarter`, `YYYY` cho `year`, và `YYYY-[W]WW` cho `week`. Các token gồm `YYYY YY MM M DD D HH H hh h mm m ss s A a Q WW W` và `[text]`. Các dạng có tên, như `MMMM`, vẫn được hiển thị. Tuy nhiên, bạn không thể gõ lại các dạng này.
- Giá trị của `week`, `month`, `quarter` hoặc `year` là ngày đầu tiên của khoảng thời gian đó.
- Khi chọn một ngày, giá trị giữ nguyên giờ của giá trị hiện tại. Nếu chưa có giá trị, giờ là nửa đêm.

## Panel

- Phần đầu panel có các nút chuyển năm và tháng trước, sau. Ngoài ra có một nút cho tháng và một nút cho năm. Hai nút này mở lưới tháng và lưới năm. Picker kiểu `month`, `quarter` hoặc `year` bắt đầu ở đúng lưới đó.
- Tên tháng, tên thứ và ngày đầu tuần lấy từ `Intl` và `locale` của plugin.
- `disabledDate(current)` nhận một giá trị dayjs. Nếu dayjs chưa được nạp, nó nhận một `Date`. Ngày bị vô hiệu hóa có `aria-disabled` và không thể chọn. Bàn phím vẫn có thể di chuyển đến ngày đó.
- `showTime` (hoặc `{ format, use12Hours, hourStep, minuteStep, secondStep }`) thêm các cột giờ, phút và giây. Giá trị được xác nhận bằng nút **OK**. Nếu không có `showTime`, chọn một ngày sẽ xác nhận luôn và đóng panel.
- `presets` có dạng `[{ label, value }]`. Bấm vào một preset sẽ đặt giá trị tương ứng. Nút **Today** đi theo lưới đang hiển thị.
- Nhập tay: nhấn Enter, hoặc rời khỏi trường, sẽ đọc văn bản theo `format`. Nếu văn bản không khớp, hoặc chọn phải ngày bị vô hiệu hóa, giá trị sẽ trở lại như trước.

## Chiều rộng panel

Panel rộng bằng đúng một lịch, khoảng 17rem. Panel luôn được giữ trong viewport, nên vừa với màn hình 320px.

## Hiệu ứng expressive

Panel bật ra từ trường nhập. Khi bật các công tắc opt-in, panel dùng bề mặt kính mờ. Nếu không bật, không có gì thay đổi.
