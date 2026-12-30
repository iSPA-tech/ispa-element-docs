---
summary: "Công tắc bật/tắt có núm trượt. Có thể kèm chữ trạng thái, tiêu đề và mô tả."
keyboard:
  - "bật hoặc tắt công tắc"
reduced:
  - "núm nhảy ngay sang phía bên kia"
  - "track đổi màu ngay lập tức"
  - "biểu tượng đổi ngay lập tức"
---
# Switch

Là một `button` gốc với `role="switch"`. Vì vậy Space và Enter đều bật tắt được, và công tắc bị bỏ qua khi disabled.

## Giá trị

`v-model` giữ `valueOn` hoặc `valueOff` (mặc định là `true` và `false`). Công tắc ở trạng thái bật khi giá trị bằng `valueOn`.

Khi mount, nếu giá trị không khớp với cả hai, công tắc sẽ chuẩn hóa nó: phát `update:modelValue` với `valueOff` đúng một lần. Các trang dựa vào hành vi này để đưa `null` hoặc giá trị lạ về trạng thái "tắt" sạch.

Khi bật hoặc tắt, công tắc phát `update:modelValue` kèm giá trị mới. Sau đó phát `change` kèm event và giá trị mới, rồi phát `toggle` kèm giá trị mới và event.

Hãy chạy tác vụ phụ (lưu dữ liệu, gửi request) từ `toggle`, không phải từ `update:modelValue`. Lý do: bước chuẩn hóa khi mount cũng phát `update:modelValue`, nên listener đặt ở đó sẽ chạy ngay khi trang mở. Hãy dùng `@toggle` thay cho `@change`.

## Trong form

Khi nằm trong form item, thao tác bật tắt được báo là một thay đổi và việc rời khỏi công tắc được báo là blur, nên form item chạy các quy tắc của nó. Bước chuẩn hóa khi mount không báo gì.

Trong Blade, `name` biến công tắc thành một trường của form: một input ẩn gửi `valueOn` hoặc `valueOff` ở cả hai trạng thái (`true` và `false` được gửi thành `1` và `0`), Alpine giữ input này đồng bộ, `old()` điền lại giá trị, và button mang `aria-invalid` cùng id của thông báo. Trường này luôn được gửi nên không cần marker `_ispa_fields[]`; công tắc bị disabled không gửi gì. Khi có `name`, giá trị được so sánh với `valueOn` dưới dạng chuỗi, nên `1` từ một cột trong cơ sở dữ liệu là bật. Khi không có `name`, công tắc không gửi gì và so sánh cả kiểu dữ liệu, giống như trong Vue.

## Văn bản

- `textOn` và `textOff` hiện trạng thái đặt sau công tắc. Nếu chỉ có `textOn`, chữ đó hiện ở cả hai trạng thái. Nhấn vào chữ này cũng bật tắt được công tắc.
- `title` và `desc` là tiêu đề và một dòng hướng dẫn đặt trước công tắc. Khi có hai thứ này, hàng sẽ giãn hết chiều rộng. `float="right"` cho phép chữ chiếm khoảng trống, đẩy công tắc sát mép bên kia.

## Tên

Công tắc được đặt tên bởi `title` và chữ trạng thái; khi không có `title`, tên gồm nhãn của form item chứa nó và chữ trạng thái. `desc` mô tả thêm. Nếu không có cái nào trong số này, hãy truyền `aria-label`. Các thuộc tính `aria-*` sẽ chuyển cho button, còn các thuộc tính khác chuyển cho phần tử gốc.

## Màu sắc

`colorOn` và `colorOff` nhận một tông màu. `default` và `secondary` là trung tính (secondary đậm hơn). `primary`, `success`, `warning`, `danger` và `info` dùng token màu tương ứng. Tông màu không xác định sẽ được render theo giá trị mặc định của prop.

## Biểu tượng

`showIcon` đặt dấu tích hoặc dấu chéo lên núm. `iconOn` và `iconOff` nhận một class font-icon thay cho hình vẽ. Hai prop này được giữ lại cho các trang của bản 0.x và đã bị đánh dấu deprecated.

## Kích thước

`small` là track mảnh, núm đè lên track. `default` và `big` giữ núm nằm gọn bên trong track.

## Thay thế bản 0.x

- `aria-pressed="false"` (cố định và sai) đã đổi thành `role="switch"` với `aria-checked` thay đổi theo trạng thái.
- Chữ trạng thái luôn đọc được ở cả hai trạng thái. Bản 0.x tô chữ bằng màu của track, nên khi tắt gần như không nhìn thấy.
- Màu sắc lấy từ token. `violet` và `pink` đã bị bỏ, vì không trang nào dùng.
- `valueOn` bằng `0` hoặc `''` giờ hoạt động đúng. Bản 0.x coi `valueOn` falsy là `true`.

## Loading

`loading` hiện một vòng nhỏ trên núm, đặt `aria-busy` và `aria-disabled`. Khi đang loading, công tắc không bật tắt được cho đến khi loading kết thúc, kể cả khi form được reset. Công tắc vẫn giữ focus vì nó không mang thuộc tính `disabled`.

## Lớp expressive

Không thay đổi. Núm vốn đã nảy theo `ease-selection`. Khi có `data-motion="expressive"`, token này đổi thành `ease-spring`.
