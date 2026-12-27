---
summary: "Trường chọn một ngày, tuần, tháng, quý hoặc năm từ lịch. Bạn có thể gõ tay, chọn giá trị đặt sẵn, và thêm giờ nếu cần."
keyboard:
  - "Khi focus ở trường nhập, nhấn mũi tên xuống để mở panel và di chuyển vào đó. Focus đến ngày đang chọn, hoặc ngày khả dụng đầu tiên."
  - "Khi focus ở trường nhập, nhấn Enter để xác nhận văn bản đã gõ, hoặc để mở panel."
  - "Nhấn Escape để đóng panel, bỏ bản nháp và quay về trường nhập."
  - "Tab hoặc Shift+Tab. Ở trường nhập: đóng panel và chuyển focus đi tiếp. Trong panel: đến điểm dừng kế tiếp hoặc trước đó (các preset, các nút ở phần đầu, lưới, từng cột giờ, các nút ở phần chân); đi quá điểm dừng cuối hoặc đầu thì panel đóng và focus đi tiếp từ trường nhập."
  - "Nhấn mũi tên trái hoặc phải để di chuyển một ngày."
  - "Nhấn mũi tên lên hoặc xuống để di chuyển một tuần."
  - "Nhấn Page Up hoặc Page Down để di chuyển một tháng. Giữ Shift để di chuyển một năm."
  - "Nhấn Home hoặc End để đi đến đầu và cuối tuần."
  - "Nhấn Enter hoặc Space để chọn ngày đang được focus. Không thể chọn ngày bị vô hiệu hóa. Khi focus ở một nút của panel, hai phím này bấm nút đó."
  - "Ở lưới tháng, quý và năm: mũi tên trái hoặc phải di chuyển một ô. Mũi tên lên hoặc xuống di chuyển ba ô."
reduced:
  - "Panel hiện ra ngay lập tức."
  - "Đổi trạng thái ngay lập tức."
---
# Date picker

Đây là một trường có thể gõ tay, kèm theo một panel lịch ở bên dưới. Panel được định vị bởi cùng lớp nổi (floating layer) mà select dùng. Nhờ vậy, panel tự lật và dịch chuyển để luôn nằm trong viewport. Panel cũng theo các công tắc expressive.

## Giá trị

- Giá trị **dayjs** được trả về dưới dạng dayjs. Giá trị **chuỗi** được trả về dưới dạng chuỗi, theo đúng `valueFormat`. Giá trị `Date` được trả về dưới dạng `Date`. Khi chưa có giá trị, nếu đã đặt `valueFormat` thì kết quả là chuỗi. Nếu không, kết quả là dayjs. `dayjs` là một peer tùy chọn. Package này chỉ nạp `dayjs` khi thực sự cần một giá trị dayjs.
- `format` là định dạng hiển thị trong trường. Ví dụ `YYYY-MM-DD` cho ngày, `YYYY-MM-DD HH:mm:ss` khi có giờ, `YYYY-MM` cho `month`, `YYYY-[Q]Q` cho `quarter`, `YYYY` cho `year`, và `GGGG-[W]WW` cho `week`. Các token gồm `YYYY YY MM M DD D HH H hh h mm m ss s A a Q WW W GGGG` và `[text]`. Các dạng có tên, như `MMMM`, và tuần vẫn được hiển thị. Tuy nhiên, bạn không thể gõ lại các dạng này. `GGGG` là năm mà tuần ISO thuộc về: tuần chứa ngày 2025-12-29 là `2026-W01`.
- Giá trị của `week`, `month`, `quarter` hoặc `year` là ngày đầu tiên của khoảng thời gian đó.
- Khi chọn một ngày, giá trị giữ nguyên giờ của giá trị hiện tại. Nếu chưa có giá trị, giờ là nửa đêm.

## Bản nháp, xác nhận và hủy

Panel làm việc trên một bản nháp: không có gì được phát ra trong lúc người dùng đang chọn.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng panel. Khi có nút **OK**, **OK** xác nhận, và nhấn Enter trong trường với một giá trị đã gõ hợp lệ cũng vậy. Một preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape và thao tác bấm ra ngoài đóng panel, đồng thời bỏ bản nháp và văn bản đã gõ; trường hiện lại giá trị đã xác nhận, và Escape đưa focus về trường.
- **Rời đi.** Nhấn Tab ra khỏi control, hoặc rời khỏi trường của nó, sẽ xác nhận một bản nháp đầy đủ và hợp lệ. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp.
- **Clear** xác nhận ngay một giá trị rỗng. `change` phát một lần cho mỗi lần xác nhận và không bao giờ phát cho một bản nháp đã hủy.

## Panel

- Phần đầu panel có các nút chuyển năm và tháng trước, sau. Ngoài ra có một nút cho tháng và một nút cho năm. Hai nút này mở lưới tháng và lưới năm, và khi bạn kích hoạt chúng bằng bàn phím, focus chuyển vào lưới đó. Picker kiểu `month`, `quarter` hoặc `year` bắt đầu ở đúng lưới đó.
- Tên tháng, tên thứ và ngày đầu tuần lấy từ `Intl` và `locale` của plugin.
- `disabledDate(current)` nhận một giá trị dayjs. Nếu dayjs chưa được nạp, nó nhận một `Date`. Ngày bị vô hiệu hóa có `aria-disabled` và không thể chọn. Bàn phím vẫn có thể di chuyển đến ngày đó.
- `showTime` (hoặc `{ format, use12Hours, hourStep, minuteStep, secondStep }`) thêm các cột giờ, phút và giây. Giá trị được xác nhận bằng nút **OK**. Nếu không có `showTime`, chọn một ngày sẽ xác nhận luôn và đóng panel.
- `presets` có dạng `[{ label, value }]`. Bấm vào một preset sẽ đặt giá trị tương ứng. Nút **Today** đi theo lưới đang hiển thị.
- Nhập tay: nhấn Enter, hoặc rời khỏi trường, sẽ đọc văn bản theo `format`. Nếu văn bản không khớp, là một giờ không tồn tại (`10:75`) hoặc là một ngày bị vô hiệu hóa, văn bản sẽ ở lại trong trường, được đánh dấu là không hợp lệ, kèm lý do bên dưới. Văn bản gõ trong lúc panel đang mở cũng được đọc theo cách này khi Tab đóng panel.

## Focus trong panel

Lưới là một điểm dừng và mỗi cột giờ là một điểm dừng: các phím mũi tên di chuyển bên trong chúng. Tab và Shift+Tab di chuyển giữa các điểm dừng, nên giá trị cần bấm **OK** vẫn có thể được chọn và xác nhận chỉ bằng bàn phím. Panel không phải là focus trap: nhấn Tab qua điểm dừng cuối sẽ đóng panel và đi tiếp từ trường nhập.

## Blade

`model-value` là một chuỗi theo `value-format`, hoặc một đối tượng ngày (cast ngày của Eloquent).

## Chiều rộng panel

Panel rộng bằng đúng một lịch, khoảng 17rem. Panel luôn được giữ trong viewport, nên vừa với màn hình 320px.

## Flutter

`showIspaDatePicker` mở lịch từ bất kỳ thành phần nào bấm được, chẳng hạn một hàng trong danh sách, và trả về ngày đã chọn, hoặc null khi lịch bị đóng.

## Lớp expressive

Panel bật ra từ trường nhập. Khi bật các công tắc opt-in, panel dùng bề mặt kính mờ. Nếu không bật, không có gì thay đổi.
