---
summary: "Cặp trường chọn ngày bắt đầu và ngày kết thúc, dùng chung một lịch. Hỗ trợ nhập tay, preset và giờ tùy chọn."
keyboard:
  - "Trong trường: mở panel và đưa focus vào đó, đến ngày đã chọn hoặc ngày khả dụng đầu tiên."
  - "Trong trường: xác nhận văn bản đã nhập, hoặc mở panel."
  - "đóng panel, bỏ bản nháp và quay về trường"
  - "trong trường, đóng panel và đi tiếp. Trong panel, đến điểm dừng kế tiếp hoặc trước đó (các preset, các nút ở phần đầu, lưới ngày, từng cột giờ, các nút ở chân panel); đi quá điểm cuối hoặc điểm đầu thì panel đóng và focus đi tiếp từ trường."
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

Component này dùng chung lịch với date picker, nhưng có các khác biệt sau.

- Giá trị là `[start, end]`. Kiểu dữ liệu giống date picker: dayjs, chuỗi kèm `valueFormat`, hoặc `Date`.
- Chọn ngày đầu tiên sẽ đặt ngày bắt đầu, rồi chuyển sang chọn ngày kết thúc. Chọn ngày thứ hai thì khoảng được xác nhận. Nếu ngày thứ hai nằm trước ngày thứ nhất, hai ngày sẽ đổi chỗ cho nhau. Nhờ vậy ngày bắt đầu không bao giờ nằm sau ngày kết thúc. Khi khoảng còn trống, có thể chọn ngày kết thúc trước; ngày này được giữ lại khi chọn tiếp ngày bắt đầu.
- Khi ngày kết thúc còn đang chọn, các ngày nằm giữa ngày bắt đầu và ngày đang được rê chuột hoặc focus sẽ hiện như một khoảng đã chọn.
- Chỉ hiện một lịch, không hiện hai lịch cạnh nhau. Cách này vừa với điện thoại. Các nút tháng và năm giúp bạn đến bất kỳ tháng nào. Các khoảng chọn nhanh được đặt qua `presets`.
- Có thể nhập tay vào từng trường. Khi focus chuyển sang trường còn lại, ngày chọn tiếp theo sẽ đặt vào đầu mút của trường đó. Văn bản được đọc khi bạn nhấn Enter và khi rời khỏi trường, kể cả lúc panel đang mở. Một đầu được nhập trong khi đầu kia còn thiếu thì vẫn nằm trong trường của nó và chưa phải là giá trị: không có gì được phát ra và không có gì được gửi lên cho đến khi biết đầu còn lại. Một đầu được nhập mà sai thứ tự với đầu kia chưa được sửa sẽ chờ trong trường của nó, cho đến khi đầu kia được nhập hoặc focus rời khỏi control.
- Văn bản không đúng định dạng hoặc là một ngày bị vô hiệu hóa vẫn nằm trong trường, được đánh dấu không hợp lệ, kèm lý do bên dưới.
- Khi có `showTime`, khoảng chỉ được xác nhận bằng nút **OK**, và chỉ khi cả hai đầu đều đã có ngày và giờ.

## Bản nháp, xác nhận và hủy

Panel làm việc trên một bản nháp: không có gì được phát ra trong lúc đang chọn.

- **Xác nhận.** Khi không có nút **OK**, cú nhấp hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng. Khi có nút **OK**, **OK** xác nhận, và Enter trong trường với giá trị hợp lệ đã nhập cũng vậy. Preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape và thao tác nhấn bên ngoài sẽ đóng panel, bỏ bản nháp và văn bản đã nhập; trường hiện lại giá trị đã xác nhận, và Escape đưa focus về trường.
- **Rời đi.** Nhấn Tab ra khỏi control, hoặc rời khỏi trường của nó, sẽ xác nhận một bản nháp đầy đủ và hợp lệ. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp.
- **Xóa** (Clear) xác nhận ngay một giá trị rỗng. `change` được phát một lần cho mỗi lần xác nhận và không bao giờ phát cho bản nháp đã hủy.

## Lớp expressive

Giống date picker.
