---
summary: "Một ô nhập mã xác minh, vẽ thành các ô riêng biệt, hỗ trợ gõ, dán và tự điền."
keyboard:
  - "nhập ký tự tiếp theo"
  - "xóa ký tự cuối"
  - "dán cả mã; khoảng trắng và dấu gạch ngang bị bỏ"
reduced:
  - "0ms"
---
# OTP input

Chỉ có một ô nhập văn bản thật, được vẽ thành các ô riêng. Việc gõ, dán, tự điền từ tin nhắn, phím Backspace và trình đọc màn hình đều hoạt động trên ô duy nhất đó; các ô chỉ là phần trang trí phía sau.

- `length` là số ký tự (mặc định 6). `kind` là `numeric` (chỉ chữ số, hiện bàn phím số trên điện thoại) hoặc `alphanumeric` (chữ và số, chữ được viết hoa).
- Mọi dữ liệu đưa vào đều được làm sạch: khoảng trắng, dấu gạch ngang và các ký tự ô nhập không chấp nhận sẽ bị bỏ, phần còn lại được cắt về `length`. Vì vậy dán "12 34-56" vào ô 6 chữ số sẽ cho `123456`.
- Ô nhập có `autocomplete="one-time-code"`, nên điện thoại sẽ gợi ý mã vừa nhận được.
- `complete` được phát một lần khi mã đủ `length`, và chỉ phát lại sau khi giá trị đã thay đổi rồi hoàn thành lần nữa.
- `masked` hiển thị một dấu chấm trong mỗi ô; giá trị của ô nhập vẫn là mã thật.
- `name` gửi cả mã cùng biểu mẫu; `invalid` đánh dấu ô nhập và các ô con; `disabled` khóa ô nhập; `label` đặt tên cho ô nhập với trình đọc màn hình (mặc định "Verification code").
- Ô sẽ nhận ký tự tiếp theo hiển thị vòng focus. Nhấp vào bất kỳ chỗ nào trong hàng sẽ đưa focus vào ô nhập, con trỏ ở cuối.
- Sáu ô vừa trong 320px: các ô cao 44px và thu nhỏ còn 40px khi màn hình hẹp hơn 360px.

## Expressive

Với `data-motion="expressive"`, vòng focus của ô đang hoạt động nở ra trong 150ms.
