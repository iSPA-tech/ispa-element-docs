---
summary: "Ô để đánh dấu chọn, dùng riêng cho câu hỏi có hoặc không, hoặc đặt trong một nhóm checkbox để đại diện cho một trong nhiều giá trị."
keyboard:
  - "Nhấn Space để bật hoặc tắt ô."
reduced:
  - "Trạng thái đổi ngay lập tức."
---
# Checkbox

Đây là checkbox gốc của trình duyệt với giao diện của iSPA Element. `v-model` giữ giá trị `true` hoặc `false`.

- `change` mang theo event gốc của trình duyệt, nên bạn đọc trạng thái mới ở `$event.target.checked`.
- `indeterminate` hiển thị một thanh ngang thay cho dấu tick, và trình đọc màn hình đọc ô này là trạng thái hỗn hợp. Prop này thường dùng cho ô "chọn tất cả" khi mới có một số mục được chọn. Vì prop chỉ thay đổi cách hiển thị, trang phải tự xác định khi nào cần bật.
- Bên trong `i-checkbox-group`, hãy đặt `value` cho từng ô. Khi đó nhóm giữ danh sách các giá trị đã chọn, còn từng ô bỏ qua `v-model` của mình.
- Nội dung của slot là nhãn, và bấm vào nhãn cũng bật hoặc tắt ô. Nếu không có nhãn, hãy truyền `aria-label`.

`class` và `style` được đặt lên nhãn, còn mọi thuộc tính khác được chuyển cho checkbox gốc.

## Dữ liệu cũ (old input) trong Blade

Trình duyệt không gửi gì cho một ô không được đánh dấu. Vì vậy, sau một request thất bại, nếu chỉ thấy thiếu tên của ô thì chưa thể biết người dùng đã bỏ chọn ô đó hay đã gửi một form khác trên trang. Để phân biệt, ô có `name` và không bị disabled để lại một comment HTML, rồi `x-ispa::form` dùng phương thức POST biến comment này thành một input ẩn `_ispa_fields[]` chứa tên của ô viết theo dạng dấu chấm. Khi `old()` không có key của ô, component xem `old('_ispa_fields')` có chứa tên đó hay không. Nếu có, ô được để trống. Nếu không, ô giữ giá trị mà trang đưa vào. Server có thể bỏ qua trường này. Form GET và thẻ `<form>` do trang tự viết không gửi thêm trường nào, nên sau khi một form như vậy thất bại, hễ có dữ liệu cũ thì ô được coi là đã nằm trong form đó.

## Lớp expressive

Với `data-motion="expressive"`, dấu tick được vẽ dần (`animate-draw`, 180ms, `stroke-dashoffset`). Nếu không bật công tắc này, dấu tick hiện ra như bình thường.
