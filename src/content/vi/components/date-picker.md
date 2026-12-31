---
summary: "Ô nhập để chọn một ngày, tuần, tháng, quý hoặc năm từ lịch. Người dùng có thể gõ tay hoặc chọn giá trị đặt sẵn, và chọn thêm giờ nếu cần."
keyboard:
  - "Khi focus ở ô nhập, nhấn mũi tên xuống để mở bảng chọn và di chuyển vào đó. Focus đến ngày đang chọn, hoặc ngày đầu tiên chọn được."
  - "Khi focus ở ô nhập, nhấn Enter để xác nhận nội dung đã gõ, hoặc để mở bảng chọn."
  - "Nhấn Escape để đóng bảng chọn, bỏ bản nháp cùng nội dung đã gõ và trả focus về ô nhập. Khi focus ở ô nhập và bảng chọn đang đóng: bỏ nội dung đã gõ nếu nội dung đó chưa trở thành giá trị."
  - "Tab hoặc Shift+Tab. Ở ô nhập: đóng bảng chọn và chuyển focus đi tiếp. Trong bảng chọn: đến điểm dừng kế tiếp hoặc trước đó (các preset, các nút ở phần đầu, lưới, từng cột giờ, các nút ở phần chân). Khi đi quá điểm dừng cuối hoặc đầu, bảng chọn đóng lại và focus đi tiếp từ ô nhập."
  - "Nhấn mũi tên trái hoặc phải để di chuyển một ngày."
  - "Nhấn mũi tên lên hoặc xuống để di chuyển một tuần."
  - "Nhấn Page Up hoặc Page Down để di chuyển một tháng. Giữ Shift để di chuyển một năm."
  - "Nhấn Home hoặc End để đi đến đầu và cuối tuần."
  - "Nhấn Enter hoặc Space để chọn ngày đang được focus. Không thể chọn ngày bị vô hiệu hóa. Khi focus ở một nút của bảng chọn, hai phím này bấm nút đó."
  - "Ở lưới tháng, quý và năm: mũi tên trái hoặc phải di chuyển một ô. Mũi tên lên hoặc xuống di chuyển ba ô."
reduced:
  - "Bảng chọn hiện ra ngay lập tức."
  - "Đổi trạng thái ngay lập tức."
---
# Date picker

Date picker gồm một ô nhập có thể gõ tay và một bảng lịch mở ra bên dưới. Bảng lịch dùng chung cơ chế định vị (floating layer) với select, nên tự lật và dịch chuyển để luôn nằm trong viewport. Bảng cũng thay đổi theo các công tắc expressive.

## Giá trị

- Giá trị trả về có cùng kiểu với giá trị bạn truyền vào. Truyền **dayjs** thì nhận lại dayjs, truyền **chuỗi** thì nhận lại chuỗi viết theo `valueFormat`, còn truyền `Date` thì nhận lại `Date`. Khi chưa có giá trị, kết quả là chuỗi nếu đã đặt `valueFormat`, nếu không thì là dayjs. `dayjs` là một peer tùy chọn và chỉ được nạp khi thực sự cần một giá trị dayjs.
- `format` là định dạng hiển thị trong ô nhập. Ví dụ `YYYY-MM-DD` cho ngày, `YYYY-MM-DD HH:mm:ss` khi có giờ, `YYYY-MM` cho `month`, `YYYY-[Q]Q` cho `quarter`, `YYYY` cho `year`, và `GGGG-[W]WW` cho `week`. Các token gồm `YYYY YY MM M DD D HH H hh h mm m ss s A a Q WW W GGGG` và `[text]`. Khi người dùng gõ tên tháng (`MMMM`, `MMM`), component đọc được đúng dạng mà ô nhập hiển thị, theo locale của plugin và không phân biệt chữ hoa, chữ thường. Riêng tuần thì chỉ hiển thị chứ không gõ được, nên ô nhập sẽ nhắc người dùng chọn trên lịch. `GGGG` là năm mà tuần ISO thuộc về, chẳng hạn tuần chứa ngày 2025-12-29 là `2026-W01`.
- `inputFormats` liệt kê những định dạng khác mà người dùng được gõ, chẳng hạn `['D/M/YYYY', 'YYYYMMDD']` bên cạnh `format` là `D MMM YYYY`. Xem mục "Các định dạng khác khi gõ".
- Giá trị của `week`, `month`, `quarter` hoặc `year` là ngày đầu tiên của khoảng thời gian đó.
- Khi người dùng chọn một ngày, giờ của giá trị hiện tại được giữ nguyên. Nếu chưa có giá trị, giờ là nửa đêm.

## Bản nháp, xác nhận và hủy

Bảng chọn làm việc trên một bản nháp, nên trong lúc người dùng đang chọn, component chưa phát event nào.

- **Xác nhận.** Khi không có nút **OK**, cú bấm hoàn tất lựa chọn (một ngày, hoặc ngày thứ hai của một khoảng) sẽ xác nhận và đóng bảng chọn. Khi có nút **OK**, người dùng xác nhận bằng nút **OK** hoặc bằng phím Enter trong ô nhập. Phím Enter nhận cả giá trị hợp lệ đã gõ lẫn lựa chọn đã thực hiện trong bảng đang mở. Preset là một lựa chọn hoàn chỉnh nên được xác nhận ngay. Một khoảng chỉ được xác nhận một lần, với cả hai đầu.
- **Hủy.** Phím Escape đóng bảng chọn, bỏ bản nháp và nội dung đã gõ, sau đó ô nhập hiện lại giá trị đã xác nhận và nhận focus. Khi bảng chọn đang đóng, Escape trong ô nhập cũng bỏ nội dung đã gõ như vậy. Ngoài Escape, không có thao tác nào khác được hiểu là hủy. Nếu một nút có mục đích hủy, nút đó phải ghi rõ là hủy.
- **Rời đi.** Nhấn Tab ra khỏi component, rời khỏi ô nhập và bấm ra ngoài đều được xử lý như nhau, dù người dùng bấm vào một nút, một trường khác hay vùng trống của trang. Lựa chọn đầy đủ và hợp lệ được xác nhận trước khi cú bấm có tác dụng, và nội dung đã gõ cũng được đọc. Nếu mới có một nửa cặp giá trị, hoặc giá trị không được chấp nhận, nội dung vẫn nằm trong ô và được đánh dấu không hợp lệ kèm lý do. Khi script gửi form, component cũng xử lý như vậy. Còn khi người dùng di chuyển giữa hai ô của một khoảng, hoặc chuyển sang cửa sổ khác, bản nháp vẫn được giữ.
- **Cảm ứng.** Thao tác chạm chỉ có tác dụng khi người dùng nhấc ngón tay lên. Nếu ngón tay đang cuộn trang thì không được tính là một cú bấm, nên bảng chọn vẫn mở và lựa chọn giữ nguyên.
- **Giá trị bị chặn thì cách nào cũng không được nhận.** Dù giá trị đó được gõ tay hay được chọn, component đều không chấp nhận, bất kể người dùng bấm **OK**, nhấn Enter, rời khỏi ô hay gửi form.
- **Clear** xác nhận ngay một giá trị rỗng. Event `change` được phát một lần cho mỗi lần xác nhận và không bao giờ phát cho bản nháp đã hủy.

## Panel

- Phần đầu bảng chọn có các nút chuyển đến năm và tháng trước, sau. Ngoài ra còn một nút cho tháng và một nút cho năm để mở lưới tháng và lưới năm. Tên của hai nút này là nội dung đang hiện, còn `title` cho biết nút dùng để làm gì. Khi người dùng mở bằng bàn phím, focus chuyển luôn vào lưới. Picker kiểu `month`, `quarter` hoặc `year` bắt đầu ngay ở lưới tương ứng.
- Tên tháng, tên thứ và ngày đầu tuần lấy từ `Intl` và `locale` của plugin.
- `disabledDate(current)` nhận một giá trị dayjs, hoặc một `Date` nếu dayjs chưa được nạp. Ngày bị vô hiệu hóa có `aria-disabled` và không chọn được, nhưng bàn phím vẫn di chuyển đến được.
- Trong HTML, Astro và Svelte, ngày nằm ngoài `min` và `max` của input gốc cũng bị từ chối theo cách này, kể cả ngày gõ tay và khi có `novalidate`.
- `showTime` (hoặc `{ format, use12Hours, hourStep, minuteStep, secondStep }`) thêm các cột giờ, phút và giây. Khi đó người dùng phải xác nhận bằng nút **OK**. Nếu không có `showTime`, chỉ cần chọn một ngày là giá trị được xác nhận và bảng chọn đóng lại.
- `presets` có dạng `[{ label, value }]`. Khi người dùng bấm vào một preset, giá trị tương ứng được đặt vào ô. Nút **Today** thay đổi theo lưới đang hiển thị.
- Khi người dùng nhập tay, component đọc nội dung theo `format` lúc họ nhấn Enter hoặc rời khỏi ô. Nội dung không khớp, giờ không tồn tại (`10:75`) hoặc ngày bị vô hiệu hóa vẫn nằm trong ô, được đánh dấu không hợp lệ kèm lý do bên dưới. Nội dung gõ trong lúc bảng chọn đang mở cũng được đọc như vậy khi phím Tab hoặc một cú bấm ra ngoài đóng bảng. Nếu nội dung có thể hiểu thành hai ngày khác nhau, component báo lỗi chứ không đoán.

## Các định dạng khác khi gõ

Một ô hiện `31 Dec 2026` thì dễ đọc nhưng gõ lại lâu. Trong Vue, React và Blade, `inputFormats` cho biết ô nhập chấp nhận thêm những cách viết ngày nào. Mặc định danh sách này trống, và khi đó component chỉ đọc theo `format`.

- Dù người dùng gõ cách nào, ô vẫn hiển thị theo `format` và giá trị vẫn theo `valueFormat`: khi được đọc, `31/12/2026` trở thành `31 Dec 2026`. Nội dung được dán vào cũng được đọc như nội dung gõ tay.
- `format` được thử trước. Chỉ khi nội dung không khớp với nó, component mới thử các định dạng còn lại.
- **Component không đoán.** Thứ tự ngày và tháng lấy từ định dạng mà trang khai báo, không bao giờ lấy theo ngôn ngữ của trang hay của trình duyệt. Khi hai định dạng đọc ra hai ngày khác nhau, như `D/M/YYYY` và `M/D/YYYY` với `01/02/2027`, nội dung bị từ chối. Còn `31/12/2026` chỉ khớp với một trong hai nên được chấp nhận.
- Ngày không tồn tại (`29/2/2027`), ngày gõ dở và ngày bị chặn đều bị từ chối như mô tả bên dưới, và thông báo nêu `format`.
- Khi picker có `showTime`, định dạng không có giờ sẽ giữ giờ của giá trị hiện tại, giống như khi chọn ngày trong bảng. Nếu chưa có giá trị, giờ là 00:00.
- Các ngày này tính theo lịch của trình duyệt. Component không đọc và không chuyển đổi múi giờ.
- `D` và `M` nhận một hoặc hai chữ số, còn `DD` và `MM` luôn cần đủ hai. `YY` là một năm từ 2000 đến 2099.
- Picker kiểu `week` không dùng các định dạng này, vì tuần được chọn trong lịch.
- Trong Blade, khi không có JavaScript, form gửi nội dung đúng như đã gõ. Server nào muốn chấp nhận nội dung đó thì cũng phải đọc được các định dạng này.

## Văn bản không được chấp nhận

Cách xử lý này áp dụng cho mọi package web. Trong lúc người dùng đang gõ, component chưa kiểm tra gì. Nội dung chỉ được đọc khi họ nhấn Enter, rời khỏi ô, bấm ra ngoài hoặc bấm **OK**. Nội dung cũng được đọc khi form được gửi, hoặc khi `validate()` của `IForm` (Vue) được gọi, dù trước đó focus chưa rời khỏi ô nào. Những phím thuộc về bộ gõ (Telex tiếng Việt, pinyin) không làm component đọc nội dung hay đóng bảng chọn. Có ba loại nội dung không được chấp nhận: nội dung không khớp với `format` hay với định dạng nào trong `inputFormats`, ngày không tồn tại (`31/02/2027`) và ngày bị `disabledDate` chặn. Khi gặp chúng, component xử lý như sau:

- Nội dung vẫn nằm trong ô, và ô được đánh dấu không hợp lệ kèm lý do bên dưới. Component không đoán ý người dùng. Trạng thái lỗi kết thúc khi nội dung được sửa hoặc xóa trống, khi người dùng nhấn Escape để bỏ nó hoặc chọn một giá trị trên bảng, khi trang ghi giá trị khác, và khi reset. Nội dung đang gõ dở cũng bị bỏ khi trang vô hiệu hóa picker, và ô nhập khi đó hiện đúng giá trị sẽ được gửi.
- Phần mà `format` không hiển thị được lấy từ giá trị hiện có. Ví dụ, khi gõ `6 May` với định dạng `D MMM`, năm được giữ nguyên, và khi gõ giờ thì ngày được giữ nguyên. Nếu chưa có giá trị, component lấy theo ngày hôm nay. Người dùng gõ ngày thì không cần gõ giờ, nên ngày mới có giờ 00:00.
- **Model giữ giá trị được chấp nhận gần nhất** và component không phát event nào cho nội dung bị lỗi, nên code của trang không nhận phải một `null` mà không ai chọn. Tuy nhiên, nơi gửi dữ liệu cần biết rằng ô nhập đang hiển thị nội dung khác:
- **Trong một item có tên của `IForm` (Vue)**, form hỏi trực tiếp ô nhập này. Khi gửi form, `finishFailed` cho biết item và lý do trong `errorFields`, thay cho kết quả mà quy tắc của item đưa ra về giá trị cũ, và ô nhập nhận focus. `validate()` cũng reject như vậy. `clearValidate()` chỉ xóa thông báo chứ không xóa nội dung, nên lần gửi sau vẫn bị chặn. Event `submit` của form vẫn được phát trước, vì vậy bạn hãy gửi dữ liệu trong `finish`.
- **Trong một item không có tên, hoặc không nằm trong item nào (Vue)**, picker tự chặn lần gửi của `IForm` mà không qua `finishFailed`. `validate()` cho cả form cũng reject, với `name: []` cho picker đó, còn `validate(names)` thì không hỏi tới nó.
- **Trong mọi form khác, và trong mọi form của các package còn lại**, input mang lý do làm custom validity, nên trình duyệt chặn lần gửi, còn script đọc được lý do qua `checkValidity()` và `validationMessage`. Nếu script gửi form trong lúc người dùng còn đang gõ, lần gửi cũng bị chặn, kể cả khi form có `novalidate`. Khi nội dung đang gõ là một ngày mới, hoặc là lựa chọn chưa được **OK** xác nhận, Vue và Blade có `x-model` chặn lần gửi một lần rồi gửi lại bằng đúng nút đó, sau khi trang đã render lại, để input ẩn mang ngày mới. Handler của trang chỉ nhận lần thứ hai. Riêng listener ở capture phase trên form hoặc phía trên form nhận cả hai lần, và lần đầu mang giá trị cũ. Form không được gửi lại nếu picker bị thay thế khi giá trị đổi, chẳng hạn khi `:key` được tạo từ giá trị. Nút có `formnovalidate` bỏ qua bước kiểm tra này và gửi form nguyên trạng, nhưng event `submit` vẫn được phát nên handler của trang có thể chặn lại. Còn `form.submit()` trong script không phát event nào, nên không gì chặn được. Trong cả hai trường hợp, server phải kiểm tra ngày.
- **Khi picker bị gỡ, trạng thái lỗi cũng mất theo**, chẳng hạn trong wizard bỏ từng bước bằng `v-if`. Lúc đó model vẫn giữ giá trị cũ và `textError` trả về chuỗi rỗng, vì vậy bạn hãy gọi `validate()` trước khi chuyển bước. Với `KeepAlive`, trạng thái lỗi được giữ lại nhưng không ai nhìn thấy: lần gửi bị chặn và `textError` đưa lại lý do.
- **Giá trị cũ không nằm trong dữ liệu form** khi HTML, Astro, Svelte, Alpine và Blade đang báo lỗi nội dung. Input gốc bị bỏ `name`, còn input ẩn của Blade bị vô hiệu hóa, cho đến khi hết lỗi. Picker React có `name` gửi đúng nội dung đang hiển thị và không bao giờ gửi giá trị cũ. Nếu trang tự gửi state của mình thì phải gửi trong `onSubmit`, và khi có lỗi hàm này không chạy.
- **Khi trang không dùng form**, `textError` đưa ra lý do khi nội dung không được chấp nhận, và đưa ra chuỗi rỗng khi hết lỗi. Bạn chỉ nên lưu khi chuỗi này rỗng. Trong React, tên tương ứng là `onTextError`, trong Svelte là `ontexterror`. HTML và Astro có event `ispa:text-error` của thẻ, Alpine và Blade có `text-error` của phần tử gốc, cả hai mang lý do trong `detail`.
- **Nếu trang tự đặt custom validity** trên input, giá trị đó được giữ, vì picker chỉ gỡ những gì chính nó đặt.
- **Nội dung do server ghi lại** (Blade, `old()`) mà không phải là ngày được coi như nội dung người dùng đã gõ. Nội dung này ở lại trong ô, và form không được gửi với một giá trị rỗng thay vào.
- Picker bị trang vô hiệu hóa không tham gia bước kiểm tra này, và picker có các ô nằm trong một `<fieldset>` mà trang đã disabled cũng vậy. Riêng `IForm` đang `disabled` vẫn hỏi các picker của nó, vì form thường bị disabled trong lúc đang lưu.
- **Picker đang bị ẩn** mà còn giữ nội dung lỗi vẫn chặn lần gửi, giống như một ô nhập không hợp lệ của trình duyệt. Lý do chỉ hiện ở nơi picker hiện, vì vậy bạn hãy cho phần đó hiện lại, vô hiệu hóa nó bằng một `<fieldset>`, hoặc gỡ nó bằng `v-if`.

## Focus trong panel

Lưới là một điểm dừng, mỗi cột giờ cũng là một điểm dừng, và các phím mũi tên di chuyển bên trong chúng. Tab và Shift+Tab di chuyển giữa các điểm dừng, nên người dùng có thể chọn và xác nhận một giá trị cần bấm **OK** mà chỉ dùng bàn phím. Bảng chọn không phải là focus trap: khi nhấn Tab qua điểm dừng cuối, bảng đóng lại và focus đi tiếp từ ô nhập.

## Blade

`model-value` là một chuỗi theo `value-format`, hoặc một đối tượng ngày (cast ngày của Eloquent).

## Chiều rộng panel

Bảng chọn rộng bằng đúng một lịch, khoảng 17rem, và luôn được giữ trong viewport nên vừa với màn hình 320px.

## Flutter

`showIspaDatePicker` mở lịch từ bất kỳ thành phần nào bấm được, chẳng hạn một hàng trong danh sách. Hàm trả về ngày đã chọn, hoặc null nếu người dùng đóng lịch.

Nếu bạn truyền một giá trị UTC, kết quả trả về cũng ở UTC, đúng ngày và giờ đã hiển thị. Muốn hiển thị theo giờ của người dùng, bạn truyền `value.toLocal()`. "Hôm nay" là ngày hôm nay của người dùng.

## Lớp expressive

Bảng chọn bật ra từ ô nhập và dùng bề mặt kính mờ khi bạn bật các công tắc expressive. Nếu không bật, giao diện không thay đổi.
