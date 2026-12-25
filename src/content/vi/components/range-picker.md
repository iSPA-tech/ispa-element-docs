---
summary: "Cặp trường chọn ngày bắt đầu và ngày kết thúc, dùng chung một lịch. Hỗ trợ nhập tay, preset và giờ tùy chọn."
keyboard:
  - "Trong trường: mở panel và đưa focus vào đó, đến ngày đã chọn hoặc ngày khả dụng đầu tiên."
  - "Trong trường: xác nhận văn bản đã nhập, hoặc mở panel."
  - "Escape: đóng panel, giữ nguyên giá trị và quay về trường."
  - "Tab và Shift+Tab: trong trường, đóng panel và đi tiếp. Trong panel, đến điểm dừng kế tiếp hoặc trước đó (các preset, các nút ở phần đầu, lưới ngày, từng cột giờ, các nút ở chân panel); đi quá điểm cuối hoặc điểm đầu thì panel đóng và focus đi tiếp từ trường."
  - "Mũi tên trái và phải: di chuyển một ngày."
  - "Mũi tên lên và xuống: di chuyển một tuần."
  - "PageUp và PageDown: di chuyển một tháng. Giữ Shift để di chuyển một năm."
  - "Home và End: đến đầu tuần và cuối tuần."
  - "Enter hoặc Space: chọn ngày đang có focus. Không thể chọn ngày bị vô hiệu hóa."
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
- Có thể nhập tay vào từng trường. Khi focus chuyển sang trường còn lại, ngày chọn tiếp theo sẽ đặt vào đầu mút của trường đó. Văn bản được đọc khi bạn nhấn Enter và khi rời khỏi trường, kể cả lúc panel đang mở. Một đầu được nhập trong khi đầu kia còn thiếu thì vẫn nằm trong trường của nó và chưa phải là giá trị: không có gì được phát ra và không có gì được gửi lên cho đến khi biết đầu còn lại. Escape không xác nhận.
- Khi có `showTime`, khoảng chỉ được xác nhận bằng nút **OK**, và chỉ khi cả hai đầu đều đã có ngày và giờ.

## Lớp expressive

Giống date picker.
