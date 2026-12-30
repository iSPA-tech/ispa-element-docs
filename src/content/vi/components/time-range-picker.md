---
summary: "Cặp trường chọn giờ bắt đầu và giờ kết thúc trong ngày, dùng các cột của time picker."
keyboard:
  - "trong trường: mở panel và di chuyển vào đó, đến ngày đã chọn hoặc ngày khả dụng đầu tiên"
  - "trong trường: xác nhận văn bản đã nhập, hoặc mở panel"
  - "đóng panel, bỏ bản nháp và văn bản đã gõ rồi trả focus về trường. Trong trường khi panel đang đóng: bỏ văn bản đã gõ chưa trở thành giá trị"
  - "trong trường: đóng panel và đi tiếp. Trong panel: đến điểm dừng kế tiếp hoặc trước đó (từng cột, OK); đi quá điểm dừng cuối hoặc đầu thì panel đóng và focus đi tiếp từ trường"
  - "trong một cột: di chuyển đến tùy chọn trước hoặc sau"
  - "di chuyển đến cột trước hoặc sau"
  - "chọn tùy chọn đang được focus"
reduced:
  - "hiện ra ngay lập tức"
---
# Time range picker

Đây là time picker được dùng hai lần.

- Giá trị là `[start, end]`, với các kiểu giống như time picker.
- **OK** xác nhận giờ bắt đầu và chuyển sang giờ kết thúc. **OK** ở giờ kết thúc sẽ xác nhận cả cặp. Khi dùng bàn phím, **OK** ở giờ bắt đầu chuyển focus sang các cột của giờ kết thúc. Ở giờ bắt đầu, nút hiển thị **Next**.
- Có thể gõ tay vào từng trường. Văn bản được đọc khi nhấn Enter và khi rời khỏi trường, kể cả lúc panel đang mở. Một đầu được gõ khi đầu kia còn thiếu sẽ nằm lại trong trường của nó và chưa phải là giá trị: không có event nào được phát và không có gì được gửi đi cho đến khi biết đầu còn lại.
- Văn bản không đúng định dạng nằm lại trong trường của nó, được đánh dấu là không hợp lệ, với `ispa.timepicker.invalid` ở bên dưới.
- Giờ kết thúc nằm trước giờ bắt đầu là một khoảng không hợp lệ: cả hai giờ giữ nguyên như đã nhập, giờ kết thúc được đánh dấu là không hợp lệ với `ispa.timepicker.end_before_start` dưới trường, **OK** ở giờ kết thúc bị tắt, và không có gì được phát, dù là gõ tay hay chọn. Hai giờ bằng nhau là hợp lệ. Giá trị được bind theo thứ tự đó cũng được đánh dấu như vậy.
- `autoSwap` thay vào đó sẽ đổi chỗ hai giờ, và dòng sau trường kết thúc ghi "Swapped".
- `allowOvernight` giữ nguyên hai giờ như đã nhập và dòng đó ghi "Next day". Nó được ưu tiên hơn `autoSwap`.
- Một đầu được gõ mà sai thứ tự với đầu kia chưa được sửa sẽ chờ trong trường của nó và không có gì được phát, cho đến khi đầu kia được gõ hoặc focus rời khỏi control. Khi đó `autoSwap` quyết định cặp giờ được đổi chỗ hay bị từ chối. Escape trong panel đang mở sẽ bỏ giá trị này. Khi có `allowOvernight`, không có giá trị nào phải chờ.

## Bản nháp, xác nhận và hủy

Panel làm việc trên một bản nháp: không có event nào được phát trong lúc đang chọn.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng panel. Khi có nút **OK**, **OK** xác nhận, và phím Enter trong trường cũng vậy: Enter nhận giá trị hợp lệ đã gõ và lựa chọn đã thực hiện trong panel đang mở. Một preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape đóng panel, bỏ bản nháp và văn bản đã gõ; trường hiện lại giá trị đã xác nhận và nhận focus. Khi panel đang đóng, Escape trong trường cũng bỏ văn bản đã gõ theo cách đó. Ngoài ra không có thao tác nào khác là hủy: điều khiển nào có ý định hủy thì phải tự thực hiện.
- **Rời đi.** Nhấn Tab ra khỏi control, rời khỏi trường của control và bấm ra ngoài được xử lý như nhau, dù bấm vào đâu: một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm thực hiện việc của nó, và văn bản đã gõ được đọc. Nửa cặp, hoặc giá trị bị từ chối, vẫn nằm trong trường, được đánh dấu không hợp lệ kèm lý do. Lệnh submit từ script cũng được xử lý như vậy. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp, chuyển sang cửa sổ khác cũng vậy.
- **Cảm ứng.** Ngón tay chỉ có tác dụng khi được nhấc lên. Thao tác cuộn trang không được tính là một cú bấm: panel vẫn mở và lựa chọn giữ nguyên.
- **Đã bị từ chối thì ở đâu cũng bị từ chối.** Giá trị bị chặn đều bị từ chối bởi **OK**, Enter, thao tác rời đi và lệnh submit, dù được gõ tay hay được chọn.
- **Clear** xác nhận ngay một giá trị rỗng. `change` được phát một lần cho mỗi lần xác nhận và không bao giờ cho một bản nháp đã hủy.

## Văn bản không được chấp nhận

Áp dụng như [date picker](date-picker.md#van-ban-khong-duoc-chap-nhan) cho từng đầu. Văn bản bị từ chối, đầu còn thiếu bên cạnh một đầu đã gõ (`ispa.timepicker.incomplete`) và giờ kết thúc gõ tay đứng trước giờ bắt đầu đều chặn lần submit. Giá trị được bind theo thứ tự đó chỉ bị đánh dấu: đó là giá trị hiện tại và vẫn được gửi, ở mọi package web, cho đến khi người dùng sửa.

Một đầu bị xóa trống, một đầu bị trang vô hiệu hóa (đầu này giữ nguyên giá trị, nên `autoSwap` không đổi chỗ nó) và lệnh submit khi panel đang mở được xử lý như ở [range picker](range-picker.md#van-ban-khong-duoc-chap-nhan).

## Lớp expressive

Giống time picker.
