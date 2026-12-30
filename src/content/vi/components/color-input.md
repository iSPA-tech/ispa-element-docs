---
summary: "Ô chọn màu gồm ô màu gốc của trình duyệt, ô nhập mã hex, các màu có sẵn (tùy chọn) và phần kiểm tra độ tương phản với màu nền (tùy chọn)."
keyboard:
  - "ở ô hex: nhận màu vừa nhập nếu hợp lệ, nếu không thì hiện thông báo lỗi"
  - "chuyển từ ô màu sang ô hex rồi tới các màu có sẵn (cả nhóm màu có sẵn chỉ là một điểm dừng Tab)"
  - "ở các màu có sẵn: chuyển sang màu kế tiếp hoặc màu trước đó và chọn màu đó"
  - "ở các màu có sẵn: chọn màu đầu tiên hoặc màu cuối cùng"
  - "ở một màu có sẵn: chọn màu đó"
reduced:
  - "ô nhập và màu có sẵn đổi trạng thái ngay lập tức"
  - "màu có sẵn đổi trạng thái ngay lập tức"
---
# Color input

Dùng cho một thiết lập có giá trị là màu, ví dụ màu thương hiệu, màu menu hoặc màu của một danh mục. Giá trị luôn được lưu dạng `#rrggbb`.

## Giá trị

- `v-model` giữ màu dạng `#rrggbb` viết thường, hoặc chuỗi rỗng khi không có màu.
- Ô hex đọc được nhiều cách nhập: `#ABC`, `abc` và ` #AbCdEf ` lần lượt thành `#aabbcc`, `#aabbcc` và `#abcdef`. Văn bản được đọc khi ô mất focus và khi nhấn Enter, không đọc sau mỗi phím gõ, nên giá trị không bị nhấp nháy khi người dùng mới gõ dở.
- Nội dung không hợp lệ sẽ giữ lại giá trị hợp lệ gần nhất, đặt `aria-invalid="true"` cho ô nhập và hiện thông báo "Enter a color like #1a2b3c" bên dưới (chuỗi `ispa.color-input.invalid`). Văn bản người dùng đã gõ vẫn nằm trong ô để họ sửa. Ô trống không phải là lỗi: nó xóa màu hiện tại.
- Vue: khi submit form mà ô còn chứa văn bản chưa phải là giá trị, component đọc văn bản đó trước. Nếu là một màu thì màu được gửi; nội dung khác sẽ chặn lần submit và `validate()`, kèm thông báo dưới ô, nên màu cũ không bao giờ được gửi thay. Blade gửi văn bản nguyên trạng để server đánh giá.
- Vue: văn bản bị từ chối chặn lần submit cả khi nằm trong phần đang ẩn của trang, giống như một control không hợp lệ của trình duyệt. Trong một `<fieldset>` mà trang đã disabled, ô này không tham gia. Reset form đưa ô về giá trị mà trang truyền vào.
- `update:modelValue` và `change` được phát khi chọn màu ở ô màu, khi chọn một màu có sẵn và khi mã hex đã nhập là hợp lệ. Trong lúc kéo bảng chọn màu của hệ thống, ô màu vẫn phát `update:modelValue`, còn `change` chỉ phát khi bảng chọn đóng lại. Giá trị rỗng hiển thị ô màu đen; xác nhận màu đen trong bảng chọn sẽ đặt giá trị `#000000`.
- `name` là tên của ô hex, nên form HTML thông thường gửi được giá trị. Ô màu gốc và các màu có sẵn không được gửi.
- `status="error"` (hoặc form item đang ở trạng thái lỗi) viền ô nhập bằng màu báo lỗi. Thông báo "invalid" hiện cùng với trạng thái này, không thay thế nó.

## Thành phần và props

- Ô hex có `autocomplete="off"`, `spellcheck="false"`. Ô này không có `maxlength`, vì giới hạn đó sẽ cắt mất chuỗi ` #AbCdEf ` được dán vào trước khi nó được đọc. Ô màu gốc mở bảng chọn màu của hệ thống, có nhãn "Choose a color".
- `modelValue` (mặc định rỗng): giá trị hiện tại.
- `presets` (mặc định rỗng): danh sách màu hex có sẵn. Mỗi màu là một radio trong nhóm radio có tên "Preset colors". Màu trùng với giá trị hiện tại có vòng viền và dấu tích, nên trạng thái không chỉ dựa vào màu sắc. Dấu tích màu đen hoặc trắng, tùy màu nào dễ đọc hơn trên nền đó. Giá trị không phải mã hex sẽ bị bỏ qua.
- `contrastWith` (mặc định rỗng): màu nền để kiểm tra độ tương phản.
- `name`: tên của ô hex trong form.
- `disabled`: vô hiệu hóa toàn bộ component.
- `size`: `xs` (24px), `sm` (28px), `base` (32px, mặc định), `md` (36px) hoặc `lg` (40px). Kích thước không hợp lệ được tính là `base`.
- `placeholder`: gợi ý trong ô hex, mặc định `#000000`.
- `status`: rỗng hoặc `error`.

Sự kiện: `update:modelValue` và `change`.

**Độ tương phản.** Khi cả `contrastWith` và giá trị đều hợp lệ, một dòng bên dưới ô nhập cho biết tỉ lệ tương phản WCAG 2.x của màu đã chọn trên màu nền đó, và màu có đạt mức AA cho chữ thường (4.5:1) hay không, ví dụ "Contrast 8.88:1 · Passes AA".

Dòng này có biểu tượng kèm chữ nên không chỉ dựa vào màu sắc, và là vùng live ở mức polite nên trình đọc màn hình sẽ đọc lại khi giá trị thay đổi. Tỉ lệ được làm tròn xuống đến hai chữ số thập phân, và kết quả đạt hay không đạt được tính từ chính con số đã làm tròn. Vì vậy một màu chỉ thấp hơn ngưỡng một chút (4.499:1) sẽ hiện 4.49:1 và không đạt.

## Khi không có script (Blade)

Chỉ ô hex tự gửi được giá trị của nó. Ô màu, các màu có sẵn, dòng độ tương phản cập nhật trực tiếp và thông báo lỗi do Alpine (`ispaColorInput`) xử lý. Tuy vậy, lần render đầu tiên trên server đã hiển thị sẵn dòng độ tương phản và màu có sẵn đang được chọn. Phần tử gốc phát DOM event `ispa-color-change` với `detail.value` ở mỗi bước trong lúc kéo bảng chọn màu; ô hex nhận một event `change` gốc khi bảng chọn đóng lại.

## Lớp expressive

Khi `data-motion="expressive"` được bật, vòng viền của ô nhập và của màu có sẵn nở ra trong 150ms.
