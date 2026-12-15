---
summary: "Công tắc bật/tắt với núm trượt, có thể kèm văn bản trạng thái, tiêu đề và mô tả bên cạnh."
keyboard:
  - "Bật hoặc tắt."
reduced:
  - "Nhảy sang phía bên kia."
  - "Đổi ngay lập tức."
  - "Đổi ngay lập tức."
---
# Switch

Là một `button` gốc với `role="switch"`, nên Space và Enter bật tắt được và nó bị bỏ qua khi disabled.

## Giá trị

`v-model` giữ `valueOn` hoặc `valueOff` (mặc định là `true` và `false`). Công tắc ở trạng thái bật khi giá trị bằng `valueOn`.

Khi mount, giá trị không phải một trong hai sẽ được chuẩn hóa: công tắc phát `update:modelValue` với `valueOff` một lần. Các trang dựa vào điều này để biến `null` hoặc một giá trị bất ngờ thành trạng thái "tắt" sạch.

Khi bật tắt, công tắc phát `update:modelValue` với giá trị mới, rồi `change` với event và giá trị mới, rồi `toggle` với giá trị mới và event.

Hãy chạy tác dụng phụ (lưu, gửi request) từ `toggle`, không phải từ `update:modelValue`: việc chuẩn hóa khi mount cũng phát `update:modelValue`, và một listener ở đó sẽ chạy ngay khi trang mở. Listener `@change` của ant-design-vue trở thành `@toggle`: cùng thời điểm, cùng thứ tự đối số.

## Văn bản

- `textOn` và `textOff` hiển thị trạng thái sau công tắc. Nếu chỉ có `textOn`, nó hiển thị ở cả hai trạng thái. Nhấp vào văn bản này cũng bật tắt công tắc.
- `title` và `desc` là một tiêu đề và một dòng hướng dẫn đứng trước công tắc; khi đó hàng giãn ra hết chiều rộng. `float="right"` để văn bản chiếm phần không gian trống, đẩy công tắc ra sát mép xa.

## Tên

Công tắc được đặt tên bởi `title` và văn bản trạng thái. `desc` mô tả nó. Khi không có cái nào, hãy truyền `aria-label`: các thuộc tính `aria-*` được chuyển cho button, mọi thuộc tính khác chuyển cho phần tử gốc.

## Màu sắc

`colorOn` và `colorOff` nhận một tông màu: `default` và `secondary` là trung tính (secondary đậm hơn); `primary`, `success`, `warning`, `danger` và `info` dùng token tương ứng. Một tông không xác định sẽ được render theo giá trị mặc định của prop.

## Biểu tượng

`showIcon` đặt dấu tích hoặc dấu chéo lên núm. `iconOn` và `iconOff` nhận một class font-icon thay cho hình vẽ; chúng được giữ lại cho các trang 0.x và đã bị deprecated.

## Kích thước

`small` là một track mảnh với núm chồng lên nó. `default` và `big` giữ núm bên trong track.

## Thay thế 0.x

- `aria-pressed="false"` (cố định, sai) đã trở thành `role="switch"` với `aria-checked` thay đổi theo trạng thái.
- Văn bản trạng thái đọc được ở cả hai trạng thái; bản 0.x tô nó bằng màu của track, gần như không nhìn thấy khi tắt.
- Màu sắc đến từ các token. `violet` và `pink` đã bị bỏ; không có trang nào dùng.
- `valueOn` bằng `0` hoặc `''` giờ hoạt động đúng; bản 0.x coi `valueOn` falsy là `true`.

## Loading

`loading` hiển thị một vòng nhỏ trên núm, đặt `aria-busy`, và không thể bật tắt công tắc cho đến khi loading kết thúc.

## Chuyển từ ant-design

Các trang dùng `a-switch` giữ nguyên prop: `checked` là `modelValue`, `checkedValue` và `unCheckedValue` là `valueOn` và `valueOff`. Có hai điểm khác cần kiểm tra lại sau khi viết lại:

- `checkedChildren` và `unCheckedChildren` trở thành `textOn` và `textOff`. Ant-design vẽ văn bản này bên trong track; ở đây nó là nhãn đứng sau công tắc, nên control rộng hơn.
- `change` của ant-design đưa giá trị mới lên đầu. Nó trở thành `update:modelValue`, cho kết quả tương tự. Event `change` của chính element thì đưa event click lên đầu, rồi đến giá trị.

## Expressive

Không thay đổi: núm vốn đã nảy theo `ease-selection`, mà `data-motion="expressive"` đặt thành `ease-spring`.
