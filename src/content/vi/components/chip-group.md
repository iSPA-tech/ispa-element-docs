---
summary: "Một nhóm chip dạng viên để chọn một giá trị hoặc nhiều giá trị, ví dụ bộ lọc theo danh mục. Nhóm được làm từ radio hoặc checkbox gốc của HTML, nên form vẫn hoạt động khi không có script."
keyboard:
  - "chế độ nhiều lựa chọn: di chuyển từ chip này sang chip khác; chế độ một lựa chọn: vào và rời nhóm"
  - "chế độ nhiều lựa chọn: bật hoặc tắt chip đang có focus"
  - "chế độ một lựa chọn: chuyển sang chip trước hoặc sau và chọn chip đó (radio gốc)"
reduced:
  - "đổi màu nền và màu viền ngay lập tức"
---
# Chip group

Dùng cho thanh lọc hoặc danh sách chọn ngắn: danh mục, thẻ, loại địa điểm, buổi trong ngày.

- `options` là danh sách các mục có dạng `{ value, label, count?, disabled? }`. `count` hiện sau nhãn bằng chữ màu nhạt, theo dạng `(12)`.
- Khi `multiple` tắt (mặc định), nhóm dùng radio và chỉ chọn được một giá trị; `v-model` là giá trị đó. Không có trạng thái "không chọn gì": hãy thêm tùy chọn "All" nếu trang cần. Khi `multiple` bật, nhóm dùng checkbox; `v-model` là một mảng theo thứ tự của `options`.
  Vue, React, Svelte, React Native và Flutter giữ lại ở đầu danh sách những giá trị chưa có tùy chọn tương ứng (chưa tải xong), và khi có `name`, form gốc gửi cả các giá trị này.
  Khóa đã bị server xóa sẽ không bao giờ có tùy chọn, và người dùng không bỏ được nó. Nếu server từ chối khóa như vậy, hãy loại chúng sau khi đã tải xong toàn bộ:
  `value = value.filter((v) => options.some((o) => o.value === v))`.
- `name` là tên trường của form. Ở chế độ `multiple`, các input có tên `name[]`, nên form GET gửi `type[]=a&type[]=b`. Nhóm một lựa chọn chỉ gửi một giá trị. Cách này vẫn chạy khi tắt script.
- `label` là bắt buộc và là tên của nhóm. Nó hiện dưới dạng `legend` mà người dùng nhìn thấy, trừ khi bật `hideLabel`. Khi đó, `label` chỉ dành cho trình đọc màn hình.
- Chip đã chọn có dấu tích đứng trước nhãn. Nhờ vậy trạng thái không chỉ dựa vào màu sắc.
- `size`: `base` (cao 32px, là chiều cao của control; 44px trên màn hình cảm ứng) hoặc `sm` (28px; 36px trên màn hình cảm ứng, vùng bấm được đệm lên 44px).
- Khi tắt `wrap`, các chip nằm trên một hàng và cuộn ngang, có scroll snap. Dùng cách này cho thanh danh mục trên điện thoại.
- Flutter: hàng duy nhất đó đưa giá trị đang chọn vào tầm nhìn, cả lúc đầu lẫn khi giá trị thay đổi. `clipBehavior: Clip.none` cho phép hàng kéo dài qua padding của trang, ra tới mép màn hình.
- `autoSubmit` gửi form gần nhất mỗi khi giá trị đổi (`requestSubmit()`). Tính năng này cần script.
- Bắt buộc nhập: ở cả hai chế độ, nhóm không có prop `required`, và cả nhóm lẫn các chip đều không nhận `aria-required`, kể cả khi nằm trong một form item bắt buộc. ARIA không cho phép thuộc tính này trên `group`, còn nếu đặt trên một chip thì nó sẽ có nghĩa là chính chip đó phải được chọn. Trang nào cần thông báo điều này cho công nghệ hỗ trợ thì viết luôn vào `label`.
- Vue phát `update:modelValue`, rồi phát `change`, kèm giá trị mới. Blade phát sự kiện `change` gốc từ các input, và sự kiện này nổi bọt lên tới nhóm.
- Blade nhận `value`: một giá trị, hoặc một danh sách khi ở chế độ `multiple`. Sau khi gửi form bị lỗi, Blade điền lại các giá trị từ `old()`.

## Dữ liệu cũ (old input) trong Blade

Ô checkbox không được chọn thì không gửi gì, nên sau một request bị lỗi, việc thiếu tên trường chưa đủ để biết người dùng đã bỏ chọn hết hay đã gửi một form khác trên trang. Khi có `name` và không bị disabled, control để lại một HTML comment (một comment cho cả nhóm), và `x-ispa::form` dùng phương thức POST sẽ đổi comment đó thành một input ẩn `_ispa_fields[]` chứa tên dạng dấu chấm. Khi `old()` không có key của control, control chỉ rỗng nếu `old('_ispa_fields')` có tên dạng dấu chấm của nó. Nếu không, control giữ giá trị mà trang đã truyền. Server có thể bỏ qua field này. Form GET và `<form>` do trang tự viết không gửi thêm gì. Sau khi một form như vậy bị lỗi, hễ có dữ liệu cũ thì control được coi là đã nằm trong form đó.

## Lớp expressive

Không có lớp expressive. Chỉ có preset calm. Việc đổi màu của chip là toàn bộ chuyển động.
