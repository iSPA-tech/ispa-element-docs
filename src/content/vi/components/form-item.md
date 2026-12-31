---
summary: "Một trường của i-form, gồm nhãn, ô nhập, thông báo lỗi và một dòng bổ sung."
keyboard:
  - "bấm vào nhãn để chuyển focus vào ô nhập"
---
# Form item

Form item được đặt bên trong `i-form`. Item đọc giá trị tại `name` trong model của form, và dùng các quy tắc của tên đó trong form, trừ khi chính item có `rules` riêng. Item cũng gán cho control bên trong một id (`form_item_<name>`, hoặc `<form name>_<name>`) để nhãn trỏ đúng vào control.

Nếu hai form trên cùng một trang có trường trùng tên và cả hai form đều không có `name`, item đầu tiên giữ id gốc, còn item sau nhận thêm một hậu tố riêng, nên nhãn không bao giờ trỏ nhầm sang form kia. Khi trang hoặc test cần chọn trường theo id, bạn hãy đặt `name` cho mỗi form.

```vue
<i-form-item label="Email" name="email" :rules="[{ required: true }, { type: 'email', message: 'Not an email' }]" extra="We never share it.">
  <i-input v-model="form.email" />
</i-form-item>
```

Khi ô nhập của Element bên trong báo có thay đổi hoặc mất focus (blur), item chạy các quy tắc `change` và `blur` rồi hiện trạng thái lên ô. Với `error`, viền chuyển sang màu đỏ và control có thêm `aria-invalid`. Switch, slider, rate, chip group và upload cũng hoạt động như vậy: chúng báo change khi giá trị thay đổi và báo blur khi focus rời khỏi toàn bộ control. Riêng switch không báo giá trị mà nó chuẩn hóa lúc mount.

React không có component form mà có hook [`useIspaForm`](form.md#react). Hook này kiểm tra giá trị bằng cùng bộ quy tắc, và đưa nhãn, dấu sao cùng thông báo vào item. Nếu trang tự kiểm tra giá trị, bạn truyền thông báo qua `error`.

## Tên và thông báo của control

- Nhãn và thông báo đều có id. Khi thông báo đang hiện, control trỏ tới nó bằng `aria-describedby`, đặt sau `aria-describedby` của trang và dòng trợ giúp của chính control. Dòng `extra` cũng được dùng để mô tả control theo cách này.
- Trong Vue và React, item bắt buộc đặt `aria-required="true"` trên control, nếu role của control cho phép. Radio group và segmented control (`radiogroup`) mang thuộc tính này ở phần tử gốc. Checkbox group và chip group thì không mang ở đâu cả, vì ARIA không cho phép `aria-required` trên `group`, còn nếu đặt trên một ô thì lại có nghĩa là chính ô đó phải được tích. Do dấu sao bị ẩn khỏi công nghệ hỗ trợ, người dùng trình đọc màn hình không được báo rằng nhóm này là bắt buộc. Nếu cần báo, bạn hãy viết luôn vào tên của nhóm.
- Trong Blade, Svelte và Astro, item chỉ vẽ dấu sao, còn `required` thì trang tự đặt trên control.
- Control dạng văn bản lấy tên từ `for` của nhãn. Những control mà `<label>` không đặt tên được thì nhận nhãn qua `aria-labelledby`, gồm radio group, checkbox group, slider, rate, checkbox có slot rỗng, switch không có `title`, vùng thả của upload (nhãn, rồi đến chữ trong vùng) và phần tử gốc của upload dùng nút (`role="group"`). Nếu trang có `aria-label` hoặc `aria-labelledby`, giá trị của trang được ưu tiên. Chip group luôn lấy tên từ `legend` của chính nó.
- Khi nằm ngoài `i-form`, item của Vue vẫn gắn nhãn với control. Nếu bên trong chỉ có một control của Element, control đó giữ `id` đang có hoặc nhận một id tự sinh, kể cả khi nằm trong một component của trang, và nhãn trỏ tới id này. Nếu có nhiều control, chúng tạo thành một nhóm mang tên của nhãn (`role="group"`). Lúc này nhãn không trỏ tới control nào, và mỗi control cần tên riêng (`aria-label`). Khi chính slot hiện một control, server ghi sẵn liên kết giữa nhãn và control. Nếu control nằm sau một component của trang, liên kết chỉ được gắn khi trang đã khởi chạy. Riêng `<input>` gốc cần `id` riêng và `htmlFor`.
- Khi người dùng bấm vào nhãn, focus chuyển vào control, kể cả khi control là một nút.
- `aria-invalid` nằm trên chính control. Với radio group, thuộc tính này nằm ở phần tử gốc, còn với checkbox group và chip ở chế độ `multiple` thì nằm trên từng ô.
- Trong Blade, item không thể truyền nhãn cho một control đã render. Nếu trong slot không có trường nào có id, nhãn là một `<span>` và cột chứa control có `role="group"` với `aria-labelledby`, nên bấm vào nhãn đó không có tác dụng. Switch không có tên riêng thì có một `<label for>` thật. Phần tử gốc mang `data-field` chứa tên viết bằng dấu chấm, dùng cho phần tóm tắt lỗi.

## Kiểm tra dữ liệu

Khi không có `validateTrigger`, các quy tắc chạy lúc blur, nên người dùng không thấy lỗi ngay khi vừa gõ ký tự đầu tiên. Sau khi item đã hiện một thông báo, các quy tắc chạy cả khi giá trị thay đổi. Nếu nội dung lỗi thay đổi, trình đọc màn hình đọc nội dung mới một lần qua một vùng live ở mức polite.

Trong Vue, thông báo không bao giờ đẩy một nút ra khỏi vị trí con trỏ. Khi người dùng bấm vào phần tử tiếp theo, họ cũng đồng thời rời khỏi trường đang nhập. Nếu thông báo hiện ngay lúc đó, nút bên dưới form sẽ bị đẩy xuống trước khi họ nhả chuột và cú bấm bị mất. Vì vậy, các quy tắc vẫn chạy lúc blur, nhưng những gì item và phần tóm tắt lỗi hiển thị chỉ thay đổi khi cú bấm đã xong, sau event click. Nếu người dùng nhả chuột ở chỗ khác thì không có thao tác nào được thực hiện, và thông báo vẫn hiện. Khi không có cú bấm nào, chẳng hạn lúc dùng bàn phím hoặc khi kết quả kiểm tra về muộn, thông báo hiện ngay. `errors`, `validate()` và thao tác gửi form không phải chờ. Trong các adapter khác, trang tự đặt thông báo, nên nếu đặt lúc blur, bạn phải chừa sẵn chỗ cho thông báo, hoặc chuyển sang đặt lúc `change`.

## Tùy chọn

- `required` hiện dấu sao. Nếu item có `name` mà chưa có quy tắc bắt buộc nào, item sẽ tự thêm một quy tắc.
- `help` thay thế các thông báo, còn `validateStatus` thay thế trạng thái mà các quy tắc tính ra.
- `noStyle` chỉ render control, không có nhãn, thông báo và margin. Các quy tắc của item vẫn chạy bình thường.
- `labelCol` và `wrapperCol` (`{ span, offset }` trên thang 24) dùng cho bố cục ngang. Nếu không đặt, item dùng giá trị của form.

## Bố cục

Nhãn có cỡ chữ 14px, với dấu `*` màu đỏ đứng trước. Ở bố cục ngang và inline, sau nhãn có thêm dấu hai chấm. Hàng chứa control cao ít nhất 32px. Thông báo dùng cỡ chữ 12px, dòng cao 16px, và nằm trong một dòng 24px thay cho khoảng margin dưới 24px của item, nhờ vậy các trường bên dưới không bị đẩy xuống khi thông báo xuất hiện. Dòng bổ sung dùng cỡ chữ 12px, màu xám. Khi màn hình hẹp hơn 640px, item ở bố cục ngang chuyển sang xếp dọc.
