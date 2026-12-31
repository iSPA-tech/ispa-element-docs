---
summary: "Một lựa chọn trong nhóm radio, hiển thị dưới dạng một chấm kèm nhãn."
keyboard:
  - "chọn radio đang có focus"
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Radio

Đây là radio gốc của trình duyệt, mang giao diện của Element. Thường bạn đặt nó trong một `i-radio-group`, nhóm giữ giá trị và radio nào có `value` bằng giá trị đó sẽ được chọn. Nội dung trong slot là nhãn.

Khi đặt ngoài nhóm, `checked` quyết định trạng thái, còn `change` (event gốc) báo cho trang biết radio vừa được chọn.

`class` và `style` được chuyển cho nhãn. Mọi attribute khác được chuyển cho radio gốc.

## Lớp expressive

Khi `data-motion="expressive"`, chấm lớn dần với `ease-spring` trong `duration-base` (240ms). Nếu không bật công tắc này thì không có gì thay đổi.
