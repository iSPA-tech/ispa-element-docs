---
summary: "Trường chọn một ngày, tuần, tháng, quý hoặc năm từ lịch. Bạn có thể gõ tay, chọn giá trị đặt sẵn, và thêm giờ nếu cần."
keyboard:
  - "Khi focus ở trường nhập, nhấn mũi tên xuống để mở panel và di chuyển vào đó. Focus đến ngày đang chọn, hoặc ngày khả dụng đầu tiên."
  - "Khi focus ở trường nhập, nhấn Enter để xác nhận văn bản đã gõ, hoặc để mở panel."
  - "Nhấn Escape để đóng panel, bỏ bản nháp cùng văn bản đã gõ và trả focus về trường nhập. Khi focus ở trường nhập và panel đang đóng: bỏ văn bản đã gõ nếu văn bản đó chưa trở thành giá trị."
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
- `format` là định dạng hiển thị trong trường. Ví dụ `YYYY-MM-DD` cho ngày, `YYYY-MM-DD HH:mm:ss` khi có giờ, `YYYY-MM` cho `month`, `YYYY-[Q]Q` cho `quarter`, `YYYY` cho `year`, và `GGGG-[W]WW` cho `week`. Các token gồm `YYYY YY MM M DD D HH H hh h mm m ss s A a Q WW W GGGG` và `[text]`. Tên tháng (`MMMM`, `MMM`) được đọc lại đúng như trường hiển thị, theo locale của plugin, không phân biệt chữ hoa và chữ thường. Tuần được hiển thị nhưng không gõ được: trường sẽ nhắc người dùng chọn trên lịch. `GGGG` là năm mà tuần ISO thuộc về: tuần chứa ngày 2025-12-29 là `2026-W01`.
- Giá trị của `week`, `month`, `quarter` hoặc `year` là ngày đầu tiên của khoảng thời gian đó.
- Khi chọn một ngày, giá trị giữ nguyên giờ của giá trị hiện tại. Nếu chưa có giá trị, giờ là nửa đêm.

## Bản nháp, xác nhận và hủy

Panel làm việc trên một bản nháp: không có gì được phát ra trong lúc người dùng đang chọn.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng panel. Khi có nút **OK**, **OK** xác nhận, và phím Enter trong trường cũng vậy: Enter nhận giá trị hợp lệ đã gõ và lựa chọn đã thực hiện trong panel đang mở. Một preset là một lựa chọn hoàn chỉnh và được xác nhận ngay. Một khoảng được xác nhận một lần, với cả hai đầu.
- **Hủy.** Escape đóng panel, bỏ bản nháp và văn bản đã gõ; trường hiện lại giá trị đã xác nhận và nhận focus. Khi panel đang đóng, Escape trong trường cũng bỏ văn bản đã gõ theo cách đó. Ngoài ra không có thao tác nào khác là hủy: control nào có ý định hủy thì phải nói rõ là hủy.
- **Rời đi.** Nhấn Tab ra khỏi control, rời khỏi trường của control và bấm ra ngoài được xử lý như nhau, dù bấm vào đâu: một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm thực hiện việc của nó, và văn bản đã gõ được đọc. Nửa cặp, hoặc giá trị bị từ chối, vẫn nằm trong trường, được đánh dấu không hợp lệ kèm lý do. Lệnh submit từ script cũng được xử lý như vậy. Di chuyển giữa hai trường của một khoảng vẫn giữ bản nháp, chuyển sang cửa sổ khác cũng vậy.
- **Cảm ứng.** Ngón tay chỉ có tác dụng khi được nhấc lên. Thao tác cuộn trang không được tính là một cú bấm: panel vẫn mở và lựa chọn giữ nguyên.
- **Đã bị từ chối thì ở đâu cũng bị từ chối.** Giá trị bị chặn đều bị từ chối bởi **OK**, Enter, thao tác rời đi và lệnh submit, dù được gõ tay hay được chọn.
- **Clear** xác nhận ngay một giá trị rỗng. `change` phát một lần cho mỗi lần xác nhận và không bao giờ phát cho một bản nháp đã hủy.

## Panel

- Phần đầu panel có các nút chuyển năm và tháng trước, sau. Ngoài ra có một nút cho tháng và một nút cho năm. Hai nút này mở lưới tháng và lưới năm. Tên của nút là nội dung đang hiện, còn `title` cho biết nút dùng để làm gì. Khi bạn kích hoạt chúng bằng bàn phím, focus chuyển vào lưới đó. Picker kiểu `month`, `quarter` hoặc `year` bắt đầu ở đúng lưới đó.
- Tên tháng, tên thứ và ngày đầu tuần lấy từ `Intl` và `locale` của plugin.
- `disabledDate(current)` nhận một giá trị dayjs. Nếu dayjs chưa được nạp, nó nhận một `Date`. Ngày bị vô hiệu hóa có `aria-disabled` và không thể chọn. Bàn phím vẫn có thể di chuyển đến ngày đó.
- Trong HTML, Astro và Svelte, `min` và `max` của input gốc cũng chặn ngày theo cách này, kể cả với ngày gõ tay và khi có `novalidate`.
- `showTime` (hoặc `{ format, use12Hours, hourStep, minuteStep, secondStep }`) thêm các cột giờ, phút và giây. Giá trị được xác nhận bằng nút **OK**. Nếu không có `showTime`, chọn một ngày sẽ xác nhận luôn và đóng panel.
- `presets` có dạng `[{ label, value }]`. Bấm vào một preset sẽ đặt giá trị tương ứng. Nút **Today** đi theo lưới đang hiển thị.
- Nhập tay: nhấn Enter hoặc rời khỏi trường sẽ đọc văn bản theo `format`. Văn bản không khớp, giờ không tồn tại (`10:75`) hoặc ngày bị vô hiệu hóa vẫn nằm trong trường, được đánh dấu không hợp lệ kèm lý do bên dưới. Văn bản gõ trong lúc panel đang mở cũng được đọc như vậy khi Tab hoặc một cú bấm ra ngoài đóng panel. Văn bản có thể ứng với hai ngày khác nhau bị từ chối, không đoán.

## Văn bản không được chấp nhận

Quy tắc này áp dụng cho mọi package web. Trong lúc người dùng đang gõ, chưa có gì được kiểm tra. Văn bản được đọc khi nhấn Enter, khi rời khỏi trường, khi bấm ra ngoài, khi bấm **OK**, và khi submit, hoặc gọi `validate()` của `IForm` (Vue), mà trước đó chưa rời khỏi trường nào. Phím thuộc về bộ gõ (Telex tiếng Việt, pinyin) không đọc gì và không đóng gì. Văn bản không khớp `format`, ngày không tồn tại (`31/02/2027`) và ngày bị `disabledDate` chặn đều bị từ chối:

- Văn bản vẫn nằm trong trường, trường được đánh dấu không hợp lệ kèm lý do bên dưới. Component không đoán ý người dùng. Việc từ chối kết thúc khi văn bản được sửa hoặc xóa trống, khi Escape bỏ nó, khi người dùng chọn một giá trị trên panel, khi trang ghi giá trị khác, và khi reset. Văn bản đang gõ dở cũng bị bỏ khi trang vô hiệu hóa picker: trường khi đó hiện đúng giá trị sẽ được gửi.
- Phần mà `format` không hiển thị được lấy từ giá trị hiện có: gõ `6 May` với định dạng `D MMM` thì năm giữ nguyên, và giờ gõ tay vẫn giữ ngày. Khi chưa có giá trị thì lấy theo ngày hôm nay. Văn bản của một ngày không cần có giờ, nên ngày mới có giờ 00:00.
- **Model giữ giá trị được chấp nhận gần nhất** và không có event nào được phát cho văn bản đó, nên code của trang không nhận một `null` mà không ai chọn. Nơi gửi dữ liệu cần biết rằng trường đang hiển thị nội dung khác:
- **Trong một item có tên của `IForm` (Vue)**, form hỏi trực tiếp trường này. Khi submit, `finishFailed` cho biết item và lý do trong `errorFields`, thay cho những gì quy tắc của item nói về giá trị cũ, và trường nhận focus; `validate()` cũng reject như vậy. `clearValidate()` chỉ xóa thông báo, không xóa văn bản, nên lần submit sau vẫn bị từ chối. Event `submit` của form vẫn chạy trước: hãy gửi dữ liệu trong `finish`.
- **Trong một item không có tên, hoặc không nằm trong item nào (Vue)**, picker tự chặn lần submit của `IForm`, không qua `finishFailed`. `validate()` cho cả form cũng reject, với `name: []` cho picker đó; `validate(names)` không hỏi tới nó.
- **Trong mọi form khác, và trong mọi form của các package còn lại**, input mang lý do làm custom validity, nên trình duyệt chặn lần submit, còn script đọc được qua `checkValidity()` và `validationMessage`. Lần submit do script gọi trong lúc văn bản còn đang gõ cũng bị chặn, kể cả khi form có `novalidate`. Khi văn bản đó là một ngày mới, hoặc lựa chọn chưa được **OK** xác nhận, Vue và Blade có `x-model` chặn lần submit một lần rồi thực hiện lại, bằng đúng nút đó, sau khi trang đã vẽ lại, để input ẩn mang ngày mới. Handler của trang chỉ nhận lần thứ hai; listener ở capture phase trên form hoặc phía trên form nhận cả hai, và lần đầu mang giá trị cũ. Lần submit không được thực hiện lại khi picker bị thay thế vì giá trị đổi, chẳng hạn khi `:key` được tạo từ giá trị. Nút có `formnovalidate` bỏ qua bước kiểm tra này và gửi form nguyên trạng; event `submit` của nó vẫn chạy, nên handler của trang có thể chặn lại. `form.submit()` trong script không phát event nào, và không gì chặn được. Trong cả hai trường hợp, server phải kiểm tra ngày.
- **Picker bị gỡ thì việc từ chối cũng mất theo**, chẳng hạn trong wizard bỏ từng bước bằng `v-if`: model vẫn giữ giá trị cũ và `textError` trả về chuỗi rỗng. Hãy gọi `validate()` trước khi chuyển bước. `KeepAlive` giữ lại việc từ chối nhưng không ai nhìn thấy: lần submit bị chặn và `textError` đưa lại lý do.
- **Giá trị cũ không nằm trong dữ liệu form** trong lúc HTML, Astro, Svelte, Alpine và Blade đang từ chối văn bản: input gốc bị bỏ `name`, input ẩn của Blade bị vô hiệu hóa, cho đến khi việc từ chối kết thúc. Picker React có `name` gửi đúng văn bản đang hiển thị, không bao giờ gửi giá trị cũ; trang tự gửi state của mình thì gửi trong `onSubmit`, hàm này không chạy.
- **Khi trang không dùng form**, `textError` đưa lý do khi văn bản bị từ chối, và chuỗi rỗng khi việc đó kết thúc. Chỉ lưu khi chuỗi này rỗng. Trong React là `onTextError`, trong Svelte là `ontexterror`, trong HTML và Astro là event `ispa:text-error` của thẻ, trong Alpine và Blade là `text-error` của phần tử gốc, cả hai mang lý do trong `detail`.
- **Trang tự đặt custom validity** trên input thì giá trị đó được giữ: picker chỉ gỡ những gì chính nó đặt.
- **Văn bản do server ghi lại** (Blade, `old()`) mà không phải là ngày được coi như văn bản đã gõ: nó ở lại trong trường, và form không được gửi với một giá trị rỗng thay vào.
- Picker bị trang vô hiệu hóa không tham gia, và picker có các trường nằm trong một `<fieldset>` mà trang đã disabled cũng vậy. `IForm` đang `disabled` vẫn hỏi các picker của nó, vì form bị disabled trong lúc đang lưu.
- **Picker đang bị ẩn** mà còn giữ văn bản bị từ chối vẫn chặn lần submit, giống như một control không hợp lệ của trình duyệt. Lý do chỉ hiện ở nơi picker hiện, vì vậy hãy cho phần đó hiện lại, vô hiệu hóa nó bằng một `<fieldset>`, hoặc gỡ nó bằng `v-if`.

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
