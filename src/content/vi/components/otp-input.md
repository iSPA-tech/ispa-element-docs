---
summary: "Ô nhập mã xác minh, được vẽ thành các ô riêng biệt. Hỗ trợ gõ, dán và tự điền."
keyboard:
  - "Gõ ký tự tiếp theo."
  - "Backspace: xóa ký tự cuối."
  - "Ctrl+V hoặc Cmd+V: dán cả mã. Khoảng trắng và dấu gạch ngang sẽ bị bỏ."
reduced:
  - "0ms"
---
# OTP input

Thực tế chỉ có một ô nhập văn bản, được vẽ thành các ô riêng biệt. Việc gõ, dán, tự điền từ tin nhắn, phím Backspace và trình đọc màn hình đều hoạt động trên ô nhập duy nhất đó. Các ô vuông chỉ có tác dụng trang trí, nằm phía trên ô nhập.

- `length` là số ký tự, mặc định là 6. `kind` nhận `numeric` (chỉ chữ số, trên điện thoại hiện bàn phím số) hoặc `alphanumeric` (chữ và số, chữ được viết hoa).
- Mọi dữ liệu đầu vào đều được làm sạch. Khoảng trắng, dấu gạch ngang và các ký tự ô nhập không chấp nhận sẽ bị bỏ đi. Phần còn lại được cắt theo `length`. Ví dụ, dán "12 34-56" vào ô 6 chữ số sẽ cho ra `123456`.
- Ô nhập có `autocomplete="one-time-code"`, nên điện thoại sẽ gợi ý mã vừa nhận được.
- `complete` được phát một lần khi mã đủ `length`. Event này chỉ phát lại sau khi giá trị đã thay đổi và lại đủ mã, dù người dùng hay trang là bên thay đổi: nếu trang xóa mã sau một lần kiểm tra thất bại, `complete` vẫn phát lại cho đúng mã đó. Trong Blade, khi trang đặt giá trị của ô nhập bằng script riêng, trang phải dispatch event `input` trên ô nhập.
- `masked` hiện một dấu chấm trong mỗi ô. Giá trị thật của ô nhập vẫn là mã đầy đủ.
- `name` gửi cả mã cùng form. `invalid` đánh dấu ô nhập và các ô con. `disabled` khóa ô nhập. `label` đặt tên cho ô nhập để trình đọc màn hình đọc, mặc định là "Verification code".
- Ô sẽ nhận ký tự tiếp theo và hiện vòng focus. Bấm vào bất kỳ chỗ nào trong hàng đều đưa focus vào ô nhập, con trỏ nằm ở cuối.
- Sáu ô vừa khít trong màn hình 320px. Các ô cao 44px, và thu nhỏ còn 40px khi màn hình hẹp hơn 360px.

## Lớp expressive

Khi `data-motion="expressive"`, vòng focus của ô đang hoạt động mở rộng ra trong 150ms.
