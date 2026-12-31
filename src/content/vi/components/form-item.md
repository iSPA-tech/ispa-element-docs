---
summary: "Một trường của i-form, gồm nhãn, control, thông báo xác thực và một dòng bổ sung."
keyboard:
  - "nhấp vào nhãn để chuyển focus vào control"
---
# Form item

Đặt bên trong `i-form`. Item đọc giá trị của nó tại `name` trong model của form. Nó lấy các quy tắc kiểm tra của tên đó từ form, trừ khi chính item có `rules` riêng. Item cũng gán cho control bên trong một id (`form_item_<name>`, hoặc `<form name>_<name>`), để nhãn trỏ đúng vào control.

Khi hai form trên cùng một trang có field trùng tên và cả hai form đều không có `name`, item đầu tiên giữ id thuần, còn item sau nhận một hậu tố riêng, nên nhãn không bao giờ trỏ sang form kia. Hãy đặt `name` cho mỗi form khi trang hoặc test chọn field theo id.

```vue
<i-form-item label="Email" name="email" :rules="[{ required: true }, { type: 'email', message: 'Not an email' }]" extra="We never share it.">
  <i-input v-model="form.email" />
</i-form-item>
```

Khi input của Element bên trong báo có thay đổi hoặc mất focus (blur), item chạy các quy tắc `change` và `blur` của nó. Sau đó item hiện trạng thái của mình. Với `error`, viền chuyển sang màu đỏ và control có thêm `aria-invalid`. Switch, slider, rate, chip group và upload cũng báo: change khi giá trị thay đổi, blur khi focus rời khỏi toàn bộ control. Switch không báo giá trị mà nó chuẩn hóa lúc mount.

Trong React không có form: trang tự kiểm tra giá trị, ví dụ bằng `validateValue` của `@ispa-tech/element-core`, hàm này chạy cùng bộ quy tắc, rồi truyền thông báo qua `error`.

## Tên và thông báo của control

- Nhãn và thông báo đều có id. Khi thông báo đang hiện, control trỏ tới nó bằng `aria-describedby`, đặt sau `aria-describedby` của trang và dòng trợ giúp của chính control. Dòng `extra` cũng được dùng để mô tả control theo cách này. 
- Trong Vue và React, một item bắt buộc đặt `aria-required="true"` trên control, nếu role của control cho phép. Radio group và segmented control (`radiogroup`) mang thuộc tính này ở phần tử gốc. Checkbox group và chip group không mang thuộc tính này ở bất cứ đâu: ARIA không cho phép `aria-required` trên `group`, còn nếu đặt trên một ô thì nó sẽ có nghĩa là chính ô đó phải được tích. Vì vậy công nghệ hỗ trợ không được báo rằng nhóm như vậy là bắt buộc (dấu sao bị ẩn khỏi công nghệ hỗ trợ); trang nào cần thông báo điều này thì viết luôn vào tên của nhóm.
- Trong Blade, Svelte và Astro, item chỉ vẽ dấu sao: control lấy `required` từ trang.
- Control dạng văn bản lấy tên từ `for` của nhãn. Control mà `<label>` không đặt tên được thì nhận nhãn qua `aria-labelledby`: radio group, checkbox group, slider, rate, checkbox có slot rỗng, switch không có `title`, vùng thả của upload (nhãn, rồi đến chữ trong vùng) và phần tử gốc của upload dùng nút (`role="group"`). `aria-label` hoặc `aria-labelledby` của trang được ưu tiên. Chip group luôn lấy tên từ `legend` của chính nó.
- Ngoài `i-form`, item của Vue vẫn gắn nhãn với control. Khi bên trong chỉ có một control của Element, control đó nhận id tự sinh, kể cả khi nằm trong một component của trang, hoặc giữ `id` đang có; nhãn trỏ tới id này. Nhiều control tạo thành một nhóm mang tên của nhãn (`role="group"`), và mỗi control cần tên riêng (`aria-label`); nhãn không trỏ tới control nào. Server ghi liên kết này khi chính slot hiện một control; nếu control nằm sau một component của trang thì liên kết được gắn khi trang đã khởi chạy. `<input>` gốc cần `id` riêng và `htmlFor`.
- Nhấp vào nhãn sẽ chuyển focus vào control, kể cả khi control là một nút.
- `aria-invalid` nằm trên chính control: radio group đặt ở phần tử gốc, checkbox group và chip ở chế độ `multiple` đặt trên từng ô.
- Trong Blade, item không thể truyền nhãn của nó cho một control đã render. Khi slot không có field nào có id, nhãn là một `<span>` và cột control là `role="group"` với `aria-labelledby`; nhấp vào nhãn đó không có tác dụng. Switch không có tên riêng thì có một `<label for>` thật. Phần tử gốc mang `data-field` chứa tên dạng dấu chấm, dùng cho phần tóm tắt lỗi.

## Kiểm tra dữ liệu

Khi không có `validateTrigger`, các quy tắc chạy lúc blur, nên không có lỗi nào hiện ngay ở ký tự đầu tiên; sau khi item đã hiện một thông báo, chúng cũng chạy khi giá trị thay đổi. Nội dung lỗi thay đổi được đọc một lần qua một vùng live lịch sự (polite).

Trong Vue, thông báo không bao giờ đẩy một nút ra khỏi vị trí con trỏ. Rời khỏi một trường cũng là lúc người dùng nhấn vào phần tử tiếp theo, nên nếu thông báo hiện ngay, nút bên dưới form bị đẩy xuống trước khi họ nhả chuột và cú bấm bị mất. Các quy tắc vẫn chạy lúc blur; những gì item và phần tóm tắt lỗi hiển thị chỉ thay đổi khi cú nhấn đã xong, sau sự kiện click. Nếu người dùng nhả chuột ở chỗ khác thì không có thao tác nào được thực hiện, và thông báo vẫn hiện. Khi không có cú nhấn nào, chẳng hạn lúc dùng bàn phím hoặc khi kết quả kiểm tra đến muộn, thông báo hiện ngay. `errors`, `validate()` và thao tác gửi form không phải chờ. Trong các adapter khác, trang tự đặt thông báo: nếu đặt lúc blur, trang phải chừa sẵn chỗ cho thông báo, hoặc đặt lúc `change`.

## Tùy chọn

- `required` hiện dấu sao. Nếu có `name` nhưng chưa có quy tắc bắt buộc nào, item sẽ tự thêm một quy tắc.
- `help` thay thế các thông báo. `validateStatus` thay thế trạng thái mà các quy tắc tính ra.
- `noStyle` chỉ render control, không có nhãn, không có thông báo và không có margin. Các quy tắc của nó vẫn chạy bình thường.
- `labelCol` và `wrapperCol` (`{ span, offset }` trên thang 24) dùng cho bố cục ngang. Nếu không đặt, item dùng giá trị của form.

## Bố cục

Trong trang quản trị, nhãn có cỡ chữ 14px và dấu `*` màu đỏ đứng trước. Ở bố cục ngang và inline, nhãn có thêm dấu hai chấm phía sau. Hàng control cao ít nhất 32px. Thông báo dùng cỡ 12px, dòng cao 16px, nằm trong một dòng 24px thay cho khoảng margin dưới 24px của item. Nhờ vậy các trường bên dưới không bị đẩy xuống khi thông báo xuất hiện. Dòng bổ sung dùng cỡ 12px, màu xám. Item bố cục ngang sẽ xếp chồng khi màn hình hẹp hơn 640px.
