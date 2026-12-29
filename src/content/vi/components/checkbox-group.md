---
summary: "Tập hợp các checkbox, giữ danh sách các giá trị đã chọn."
keyboard:
  - "Nhấn Tab để di chuyển từ ô này sang ô khác."
  - "Nhấn Space để bật hoặc tắt ô đang được focus."
---
# Checkbox group

`v-model` giữ một mảng các giá trị đã chọn, theo thứ tự người dùng đã chọn.

- `options`: danh sách các giá trị, hoặc các object `{ label, value, disabled }`. Nếu chỉ truyền một giá trị đơn lẻ, giá trị đó tự làm nhãn của chính nó.
- Bạn cũng có thể đặt các phần tử `i-checkbox` có `value` vào slot, nếu muốn tự bố trí giao diện.
- `look="chip"`: mỗi lựa chọn hiện thành một viên bo tròn (chip). Viên đã chọn có nền màu chính và dấu tick. Ô checkbox gốc vẫn nằm trong trang nhưng bị ẩn khỏi mắt. Vì vậy nhãn, form và bàn phím vẫn hoạt động như với ô thường. Các ô đặt trong slot cũng nhận kiểu này.
- `max`: số ô tối đa có thể chọn. Khi đã chọn đủ số này, các ô chưa chọn bị vô hiệu hóa. Một dòng chữ live (polite) bên dưới nhóm sẽ cho người dùng biết lý do. Dòng chữ này được giữ chỗ từ đầu, nên khi nó hiện ra thì không có gì bị xê dịch. `0` (mặc định) nghĩa là không giới hạn. `max` dùng được với cả hai kiểu `look`.
- `change` trả về mảng mới.
- `disabled` vô hiệu hóa mọi ô.
- Bắt buộc nhập: nhóm không có prop `required`, và cả nhóm lẫn các ô trong nhóm đều không nhận `aria-required`, kể cả khi nằm trong một form item bắt buộc. ARIA không cho phép thuộc tính này trên `group`, còn nếu đặt trên một ô thì nó sẽ có nghĩa là chính ô đó phải được tích. Trang nào cần thông báo điều này cho công nghệ hỗ trợ thì viết luôn vào tên của nhóm.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`. Khi nhóm nằm trong một form item, nhãn của item là tên của nhóm.

Trong Blade, các ô đặt trong slot nhận `name` của nhóm dưới dạng `name[]`, cùng với kiểu `look` và `modelValue` của nhóm. Điều này đúng cả khi nhóm không có `modelValue`: khi đó mỗi ô hiện giá trị của riêng nó.

## Dữ liệu cũ (old input) trong Blade

Ô không được tích thì không gửi gì lên. Vì vậy sau một request thất bại, nếu chỉ thấy thiếu tên trường thì chưa biết người dùng đã bỏ chọn hết hay đã gửi một form khác trên trang. Khi có `name` và không bị vô hiệu hóa, control để lại một comment HTML (một comment cho cả nhóm). Một `x-ispa::form` dùng phương thức POST sẽ biến comment này thành một input ẩn `_ispa_fields[]` chứa tên dạng dấu chấm. Khi `old()` không có key của control, control chỉ được coi là trống nếu `old('_ispa_fields')` chứa tên dạng dấu chấm của nó. Nếu không, control giữ giá trị mà trang đã truyền. Máy chủ có thể bỏ qua trường này. Form GET và thẻ `<form>` do trang tự viết không gửi thêm gì. Sau khi một form như vậy thất bại, hễ có dữ liệu cũ thì control được coi là đã nằm trong form đó.
