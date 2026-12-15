---
summary: "Một lựa chọn trong nhóm radio, được vẽ dưới dạng một chấm kèm nhãn."
keyboard:
  - "chọn radio đang được focus"
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Radio

Radio gốc của trình duyệt với giao diện của element. Hãy dùng nó bên trong một `i-radio-group`, nơi giữ giá trị: radio nào có `value` bằng giá trị của nhóm sẽ được chọn. Slot là nhãn.

Bên ngoài một nhóm, `checked` đặt trạng thái và `change` (event gốc) báo cho trang biết radio đã được chọn.

`class` và `style` được chuyển cho nhãn; mọi attribute khác được chuyển cho radio gốc.

## Expressive

Với `data-motion="expressive"`, chấm lớn dần với `ease-spring` trong `duration-base` (240ms). Nếu không bật công tắc này thì không có gì thay đổi.
