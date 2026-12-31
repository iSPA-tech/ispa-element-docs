---
summary: "Văn bản biến thành một ô nhập khi khách nhấn vào nút bút chì, và được lưu khi khách nhấn Enter hoặc nút Lưu."
keyboard:
  - "trong ô nhập: lưu văn bản"
  - "trong ô nhập hoặc trên hai nút: đóng mà không lưu và đưa focus về nút bút chì"
reduced:
  - "đứng yên"
---
# Editable text

Dùng cho tiêu đề, tên hoặc nhãn ngắn mà khách đã đăng nhập có thể sửa ngay tại chỗ. Với văn bản dài hoặc nhiều trường, hãy dùng form.

- `label` là bắt buộc. Đây là tên của trường. Component dùng tên này cho chính ô nhập và cho tên của nút bút chì, ví dụ "Edit Project name".
- Khi hiển thị: văn bản nằm trong phần tử `as` (`span`, `p`, `div`, `strong`, `h1` đến `h6`), kèm một nút bút chì nhỏ. Nếu văn bản trống, `placeholder` hiện bằng màu nhạt.
- Khi sửa: có một ô nhập với văn bản đã được chọn sẵn, nút Lưu và nút Hủy. `maxlength` giới hạn số ký tự. Giá trị 0 nghĩa là không giới hạn.
- Enter lưu. Escape đóng mà không lưu, cả khi focus đang ở ô nhập lẫn khi đang ở hai nút, và focus quay về nút bút chì. Rời khỏi ô nhập sẽ lưu, nhưng chỉ khi nội dung đã đổi và focus đã ra ngoài component. Chuyển focus sang nút Lưu hoặc nút Hủy không được tính là rời đi.
- Văn bản được cắt bỏ khoảng trắng ở đầu và cuối. Nếu văn bản mới giống văn bản cũ, component đóng và không phát `save`. Nếu `required` bật (mặc định) mà văn bản rỗng, `ispa.editable-text.required` hiện dưới ô nhập và ô vẫn mở. Nếu `required` tắt, văn bản rỗng vẫn được lưu.
- Khi lưu: với Vue, component phát `save(value, done)`. Với Blade, view phát `ispa-editable-text-save` với `detail: { value, done }`. Nếu có code xử lý sự kiện, ô nhập hiện vòng quay, không sửa được, và giữ nguyên vị trí cho tới khi gọi `done()`. Sau đó văn bản mới được hiện và focus quay về nút bút chì. Nếu gọi `done('message')`, ô nhập vẫn mở với nội dung khách đã gõ, và thông báo lỗi hiện dưới ô, với `role="alert"`, được liên kết bằng `aria-describedby`, và ô có `aria-invalid`. Focus quay về ô nhập. Khi lưu thất bại, ô nhập không bao giờ đóng và văn bản cũ không được khôi phục.
- Nếu không có code nào xử lý sự kiện: với Vue, không có listener `save`; với Blade, trang không gọi `event.preventDefault()`. Khi đó văn bản được nhận ngay và ô nhập đóng. `update:modelValue` được phát khi văn bản được nhận.
- Trong lúc lưu, nút Lưu và nút Hủy bị vô hiệu (`aria-disabled`). Trình đọc màn hình đọc "Saving…", và không thể bắt đầu lưu lần thứ hai.
- `cancel` chỉ phát khi khách hủy bằng Escape hoặc nút Hủy. Sự kiện này không bao giờ phát sau khi đã lưu.
- Vùng chạm của mỗi nút là 36px. Ở 320px, ô nhập và hai nút nằm trên cùng một dòng. Khi chữ được phóng to 200%, ô nhập chiếm cả dòng và hai nút nằm cạnh nó.

Trong React Native và Flutter, nếu một `value` khác được truyền vào trong lúc văn bản đang được sửa hoặc đang được lưu, component coi đó là một bản ghi khác. Việc sửa kết thúc, văn bản không được lưu, và kết quả của lần lưu đang chạy bị bỏ qua. Giá trị lúc bắt đầu sửa, văn bản đã hiển thị và văn bản đang gõ đều được coi là cùng một bản ghi. Bạn hãy cho mỗi bản ghi một `key` riêng.

## Chuyển động

Vòng quay chỉ quay khi đang lưu. Với chế độ giảm chuyển động, vòng quay đứng yên. Không có phần nào khác của component chuyển động.

Component chỉ xử lý phím Escape khi trường đang được sửa. Những lúc khác, phím này đi tới drawer hoặc dialog bao quanh component. Phím Enter dùng để xác nhận ký tự của bộ gõ không lưu văn bản, và phím Escape dùng để bỏ ký tự đó không đóng trường. Rời khỏi cửa sổ không lưu, và khi lưu thất bại, focus không bị kéo về từ một trường khác.
