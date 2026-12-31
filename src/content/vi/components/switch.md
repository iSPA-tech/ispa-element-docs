---
summary: "Công tắc bật tắt có núm trượt, có thể kèm chữ trạng thái, tiêu đề và mô tả bên cạnh."
keyboard:
  - "Bật hoặc tắt công tắc."
reduced:
  - "Núm nhảy ngay sang phía bên kia."
  - "Rãnh trượt đổi màu ngay lập tức."
  - "Biểu tượng đổi ngay lập tức."
---
# Switch

Switch là một thẻ `button` có `role="switch"`, nên người dùng bật tắt được bằng cả Space và Enter. Khi công tắc bị disabled, phím Tab bỏ qua nó.

## Giá trị

`v-model` giữ `valueOn` hoặc `valueOff` (mặc định là `true` và `false`). Công tắc ở trạng thái bật khi giá trị bằng `valueOn`.

Nếu lúc mount giá trị không phải là một trong hai giá trị trên, công tắc phát `update:modelValue` với `valueOff` đúng một lần để đưa giá trị về dạng chuẩn. Nhờ vậy, trang nhận được trạng thái tắt rõ ràng thay vì `null` hay một giá trị lạ.

Khi người dùng bật hoặc tắt, công tắc lần lượt phát `update:modelValue` kèm giá trị mới, `change` kèm event và giá trị mới, rồi `toggle` kèm giá trị mới và event.

Nếu cần lưu dữ liệu hoặc gửi request, bạn hãy làm trong `toggle` chứ đừng làm trong `update:modelValue`. Bước chuẩn hóa lúc mount cũng phát `update:modelValue`, nên listener đặt ở đó sẽ chạy ngay khi trang mở. Bạn cũng nên dùng `@toggle` thay cho `@change`.

## Trong form

Khi nằm trong form item, công tắc báo cho item mỗi lần được bật tắt (change) và khi mất focus (blur), để item chạy các quy tắc của mình. Riêng bước chuẩn hóa lúc mount thì không báo.

Trong Blade, công tắc có `name` trở thành một trường của form. Một input ẩn gửi `valueOn` hoặc `valueOff` ở cả hai trạng thái (`true` và `false` được gửi thành `1` và `0`), Alpine cập nhật input này theo công tắc, còn `old()` điền lại giá trị cũ. Khi có lỗi, thẻ button mang `aria-invalid` và id của thông báo. Trường này luôn được gửi nên không cần đánh dấu bằng `_ispa_fields[]`, trừ khi công tắc bị disabled thì không gửi gì. Khi có `name`, giá trị được so sánh với `valueOn` dưới dạng chuỗi, vì vậy số `1` lấy từ một cột trong cơ sở dữ liệu được hiểu là bật. Khi không có `name`, công tắc không gửi gì và so sánh cả kiểu dữ liệu, giống như trong Vue.

## Văn bản

- `textOn` và `textOff` là chữ cho biết trạng thái, nằm sau công tắc. Nếu chỉ có `textOn`, chữ đó hiện ở cả hai trạng thái. Bấm vào chữ này cũng bật tắt được công tắc.
- `title` và `desc` là tiêu đề và một dòng hướng dẫn nằm trước công tắc. Khi có hai prop này, hàng chứa công tắc giãn hết chiều rộng. Nếu thêm `float="right"`, phần chữ chiếm hết khoảng trống và đẩy công tắc sang sát mép bên kia.

## Tên

Trình đọc màn hình đọc tên công tắc từ `title` và chữ trạng thái. Khi không có `title`, tên gồm nhãn của form item và chữ trạng thái. `desc` được dùng làm phần mô tả thêm. Nếu không có gì trong số này, hãy truyền `aria-label`. Các thuộc tính `aria-*` được chuyển cho thẻ button, còn mọi thuộc tính khác được đặt lên phần tử gốc.

## Màu sắc

`colorOn` và `colorOff` nhận tên một tông màu. `default` và `secondary` là màu trung tính, trong đó `secondary` đậm hơn. Còn `primary`, `success`, `warning`, `danger` và `info` dùng token màu tương ứng. Nếu tên không hợp lệ, công tắc dùng giá trị mặc định của prop.

## Biểu tượng

`showIcon` đặt dấu tích hoặc dấu chéo lên núm. Muốn thay hai hình này bằng font icon, bạn truyền tên class vào `iconOn` và `iconOff`. Tuy nhiên, hai prop này chỉ được giữ lại cho các trang của bản 0.x và đã bị đánh dấu là deprecated.

## Kích thước

Ở cỡ `small`, rãnh trượt mảnh và núm nằm đè lên rãnh. Ở cỡ `default` và `big`, núm nằm gọn trong rãnh.

## Thay thế bản 0.x

- Bản 0.x luôn đặt `aria-pressed="false"`, tức là sai khi công tắc đang bật. Bản này dùng `role="switch"` với `aria-checked` thay đổi theo trạng thái.
- Chữ trạng thái đọc được ở cả hai trạng thái. Bản 0.x tô chữ cùng màu với rãnh trượt nên khi tắt gần như không nhìn thấy.
- Màu sắc lấy từ token. `violet` và `pink` đã bị bỏ vì không trang nào dùng.
- `valueOn` bằng `0` hoặc `''` nay hoạt động đúng, còn bản 0.x coi mọi `valueOn` falsy là `true`.

## Loading

`loading` hiện một vòng xoay nhỏ trên núm và đặt `aria-busy` cùng `aria-disabled`. Cho đến khi loading kết thúc, không gì đổi được trạng thái của công tắc, kể cả việc reset form. Công tắc vẫn giữ được focus vì không mang thuộc tính `disabled`.

## Lớp expressive

Công tắc không có hiệu ứng nào thêm, vì núm vốn đã nảy theo `ease-selection`. Khi có `data-motion="expressive"`, token này nhận giá trị của `ease-spring`.
