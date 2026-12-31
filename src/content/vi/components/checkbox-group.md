---
summary: "Nhóm checkbox cho phép chọn nhiều giá trị và giữ danh sách các giá trị đã chọn."
keyboard:
  - "Nhấn Tab để di chuyển từ ô này sang ô khác."
  - "Nhấn Space để bật hoặc tắt ô đang được focus."
---
# Checkbox group

`v-model` giữ một mảng các giá trị đã chọn, theo đúng thứ tự người dùng đã chọn.

- `options`: danh sách các giá trị, hoặc các object `{ label, value, disabled }`. Nếu phần tử chỉ là một giá trị thì giá trị đó cũng là nhãn.
- Nếu muốn tự bố trí giao diện, bạn đặt các phần tử `i-checkbox` có `value` vào slot.
- `look="chip"`: mỗi lựa chọn hiện thành một viên bo tròn (chip), viên đã chọn có nền màu chính và dấu tick. Checkbox gốc vẫn nằm trong trang, chỉ không nhìn thấy, nên nhãn, form và bàn phím vẫn hoạt động như với ô thường. Các ô đặt trong slot cũng nhận kiểu này.
- `max`: số ô tối đa có thể chọn. Khi đã chọn đủ, các ô còn lại bị vô hiệu hóa, và một dòng chữ bên dưới nhóm (live region kiểu polite) cho người dùng biết lý do. Chỗ cho dòng chữ này được chừa sẵn từ đầu, nên khi nó hiện ra thì bố cục không bị xê dịch. `0` (mặc định) nghĩa là không giới hạn. `max` dùng được với cả hai kiểu `look`.
- `change` mang theo mảng mới.
- `disabled` vô hiệu hóa mọi ô.
- Bắt buộc chọn: nhóm không có prop `required`, và cả nhóm lẫn các ô trong nhóm đều không nhận `aria-required`, kể cả khi nằm trong một form item bắt buộc. Lý do là ARIA không cho phép đặt thuộc tính này trên `group`, còn nếu đặt trên một ô thì lại có nghĩa là chính ô đó phải được đánh dấu. Nếu cần báo cho người dùng trình đọc màn hình rằng nhóm này là bắt buộc, bạn hãy viết điều đó vào tên của nhóm.

Hãy đặt tên cho nhóm bằng `aria-label` hoặc `aria-labelledby`. Khi nhóm nằm trong một form item, nhãn của item là tên của nhóm.

Trong Blade, các ô đặt trong slot nhận `name` của nhóm dưới dạng `name[]`, cùng với `look` và `modelValue` của nhóm. Nếu nhóm không có `modelValue` thì mỗi ô hiện giá trị của riêng nó.

## Dữ liệu cũ (old input) trong Blade

Trình duyệt không gửi gì cho một ô không được đánh dấu. Vì vậy, sau một request thất bại, nếu chỉ thấy thiếu tên của nhóm thì chưa thể biết người dùng đã bỏ chọn hết hay đã gửi một form khác trên trang. Để phân biệt, nhóm có `name` và không bị disabled để lại một comment HTML (một comment cho cả nhóm), rồi `x-ispa::form` dùng phương thức POST biến comment này thành một input ẩn `_ispa_fields[]` chứa tên của nhóm viết theo dạng dấu chấm. Khi `old()` không có key của nhóm, component xem `old('_ispa_fields')` có chứa tên đó hay không. Nếu có, nhóm được để trống. Nếu không, nhóm giữ giá trị mà trang đưa vào. Server có thể bỏ qua trường này. Form GET và thẻ `<form>` do trang tự viết không gửi thêm trường nào, nên sau khi một form như vậy thất bại, hễ có dữ liệu cũ thì nhóm được coi là đã nằm trong form đó.
