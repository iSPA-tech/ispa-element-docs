---
summary: "Ô đánh dấu chọn. Dùng riêng cho lựa chọn có hoặc không, hoặc đặt trong một nhóm checkbox để chọn một trong nhiều giá trị."
keyboard:
  - "Nhấn Space để bật hoặc tắt ô."
reduced:
  - "Trạng thái đổi ngay lập tức."
---
# Checkbox

Đây là checkbox gốc của trình duyệt, với giao diện của element. `v-model` giữ giá trị `true` hoặc `false`.

- `change` trả về event gốc của trình duyệt. `$event.target.checked` là trạng thái mới.
- `indeterminate` hiển thị một thanh ngang thay cho dấu tick. Trình đọc màn hình sẽ đọc ô này là trạng thái hỗn hợp. Prop này chỉ dùng để hiển thị. Trang tự quyết định khi nào một số mục (nhưng chưa phải tất cả) được chọn. Thường dùng cho ô "chọn tất cả".
- Bên trong `i-checkbox-group`, hãy đặt `value` cho từng ô. Nhóm sẽ giữ danh sách các giá trị đã chọn, còn ô bỏ qua `v-model`.
- Slot là nhãn của ô. Bấm vào nhãn sẽ bật hoặc tắt ô. Nếu không có nhãn, hãy truyền `aria-label`.

`class` và `style` được chuyển cho nhãn. Mọi attribute khác được chuyển cho checkbox gốc.

## Dữ liệu cũ (old input) trong Blade

Ô không được đánh dấu thì không gửi gì lên, nên sau một request thất bại, việc thiếu tên đó chưa đủ để biết người dùng đã bỏ chọn ô hay đã gửi một form khác trên trang. Khi có `name` và không bị disabled, control để lại một comment HTML, và `x-ispa::form` dùng phương thức POST sẽ biến comment này thành một input ẩn `_ispa_fields[]` chứa tên dạng dấu chấm. Khi `old()` không có key cho control, control chỉ được để trống nếu `old('_ispa_fields')` chứa tên dạng dấu chấm của nó; nếu không, control giữ giá trị mà trang đưa vào. Máy chủ có thể bỏ qua trường này. Form GET và thẻ `<form>` do trang tự viết không gửi thêm gì; sau khi một form như vậy thất bại, hễ có dữ liệu cũ thì control được coi là đã nằm trong form đó.

## Lớp expressive

Với `data-motion="expressive"`, dấu tick được vẽ dần (`animate-draw`, 180ms, `stroke-dashoffset`). Nếu không bật công tắc này, không có gì thay đổi.
