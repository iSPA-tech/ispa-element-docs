---
summary: "Cặp trường chọn ngày bắt đầu và ngày kết thúc, dùng chung một lịch. Hỗ trợ nhập tay, preset và giờ tùy chọn."
keyboard:
  - "Trong trường: mở panel và đưa focus vào đó, đến ngày đã chọn hoặc ngày khả dụng đầu tiên."
  - "Trong trường: xác nhận văn bản đã nhập, hoặc mở panel."
  - "đóng panel, bỏ bản nháp và văn bản đã gõ rồi trả focus về trường. Trong trường khi panel đang đóng: bỏ văn bản đã gõ chưa trở thành giá trị"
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
- Có thể nhập tay vào từng trường. Khi focus chuyển sang trường còn lại, ngày chọn tiếp theo sẽ đặt vào đầu đó. Văn bản được đọc khi nhấn Enter và khi rời khỏi trường, kể cả lúc panel đang mở. Một đầu được nhập trong khi đầu kia còn thiếu vẫn nằm trong trường của nó và chưa phải là giá trị: không có gì được phát ra và không có gì được gửi đi cho đến khi biết đầu còn lại. Khi focus rời khỏi control, đầu còn thiếu được đánh dấu với `ispa.rangepicker.incomplete`. Một đầu được nhập sai thứ tự so với đầu chưa thay đổi sẽ chờ trong trường của nó cho đến khi đầu kia được nhập hoặc focus rời khỏi control.
- Văn bản không đúng định dạng hoặc là một ngày bị vô hiệu hóa vẫn nằm trong trường, được đánh dấu không hợp lệ, kèm lý do bên dưới.
- Khi có `showTime`, khoảng chỉ được xác nhận bằng nút **OK**, và chỉ khi cả hai đầu đều đã có ngày và giờ.

## Bản nháp, xác nhận và hủy

Panel làm việc trên một bản nháp: không có gì được phát ra trong lúc đang chọn.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng panel. Khi có nút **OK**, **OK** xác nhận, và phím Enter trong trường cũng vậy: Enter nhận giá trị hợp lệ đã gõ và lựa chọn đã thực hiện trong panel đang mở. Một preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape đóng panel, bỏ bản nháp và văn bản đã gõ; trường hiện lại giá trị đã xác nhận và nhận focus. Khi panel đang đóng, Escape trong trường cũng bỏ văn bản đã gõ theo cách đó. Ngoài ra không có thao tác nào khác là hủy: control nào có ý định hủy thì phải nói rõ là hủy.
- **Rời đi.** Nhấn Tab ra khỏi control, rời khỏi trường của control và bấm ra ngoài được xử lý như nhau, dù bấm vào đâu: một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm thực hiện việc của nó, và văn bản đã gõ được đọc. Nửa cặp, hoặc giá trị bị từ chối, vẫn nằm trong trường, được đánh dấu không hợp lệ kèm lý do. Lệnh submit từ script cũng được xử lý như vậy. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp, chuyển sang cửa sổ khác cũng vậy.
- **Cảm ứng.** Ngón tay chỉ có tác dụng khi được nhấc lên. Thao tác cuộn trang không được tính là một cú bấm: panel vẫn mở và lựa chọn giữ nguyên.
- **Đã bị từ chối thì ở đâu cũng bị từ chối.** Giá trị bị chặn đều bị từ chối bởi **OK**, Enter, thao tác rời đi và lệnh submit, dù được gõ tay hay được chọn.
- **Xóa** (Clear) xác nhận ngay một giá trị rỗng. `change` được phát một lần cho mỗi lần xác nhận và không bao giờ phát cho bản nháp đã hủy.

## Văn bản không được chấp nhận

Áp dụng như [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan) cho từng đầu. Đầu có văn bản bị từ chối, hoặc đầu còn thiếu bên cạnh một đầu đã gõ, chặn lần submit và nhận focus. Giá trị cũ của đầu bị từ chối không được dùng: ngày bắt đầu mới không được xác nhận cùng nó.

- Xóa trống một đầu không làm ngày cũ quay lại: đầu đó bị coi là thiếu (`ispa.rangepicker.incomplete`) cho đến khi được nhập, cả hai đầu được xóa, hoặc Escape bỏ thay đổi. Xóa trống cả hai sẽ xóa khoảng, còn khi tắt `allow-clear` thì khoảng được trả lại.
- Đầu bị trang vô hiệu hóa (`:disabled="[false, true]"`) và đang trống không bị coi là thiếu: cặp được xác nhận với `null` ở đầu đó.
- Trang cố định giá trị của đầu mà nó vô hiệu hóa, và `readonly` trên một input gốc trong HTML, Astro và Svelte cũng vậy. Việc chọn đầu kia không xóa giá trị này, panel không chuyển tiếp sang đầu đó, và hai đầu không đổi chỗ: thứ tự sai bị từ chối (`ispa.timepicker.end_before_start`).
- Submit, hoặc `validate()` của `IForm` (Vue), khi panel đang mở tính theo những gì các trường đang hiển thị: cặp đã chọn được gửi, còn ngày bắt đầu mới chưa có ngày kết thúc bị từ chối. Điều này gồm cả lựa chọn chưa được **OK** xác nhận. Đầu còn thiếu khi mở lại sẽ hiện tháng của đầu kia.
- HTML, Astro và Svelte có cặp để ngỏ một đầu: hai input gốc, trong đó một input có thể trống. Ở đó, cặp được gõ hoặc xóa còn một đầu, hoặc được xác nhận bằng **OK**, là một giá trị. Lựa chọn dở trong panel thì không, và chặn lần submit.

## Lớp expressive

Giống date picker.
