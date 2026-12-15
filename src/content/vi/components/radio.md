---
summary: "Một lựa chọn trong nhóm radio, hiển thị dưới dạng một chấm kèm nhãn."
keyboard:
  - "Space: chọn radio đang có focus."
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Radio

Radio gốc của trình duyệt, với giao diện của Element. Dùng nó bên trong một `i-radio-group`, nơi giữ giá trị. Radio nào có `value` bằng giá trị của nhóm sẽ được chọn. Slot là nhãn.

Khi đặt ngoài nhóm, `checked` quyết định trạng thái, còn `change` (event gốc) báo cho trang biết radio vừa được chọn.

`class` và `style` được chuyển cho nhãn. Mọi attribute khác được chuyển cho radio gốc.

## Chế độ expressive

Khi `data-motion="expressive"`, chấm lớn dần với `ease-spring` trong `duration-base` (240ms). Nếu không bật công tắc này thì không có gì thay đổi.
