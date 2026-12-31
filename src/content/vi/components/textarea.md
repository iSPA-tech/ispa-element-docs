---
summary: "Ô nhập văn bản nhiều dòng, có thể tự giãn theo nội dung và hiển thị số ký tự."
keyboard:
  - "Xuống dòng và phát event pressEnter."
reduced:
  - "Đổi trạng thái ngay lập tức."
---
# Textarea

Đây là ô nhập văn bản nhiều dòng, với nội dung nằm trong `v-model`.

- `rows` đặt chiều cao ban đầu, sau đó người dùng có thể kéo góc của ô để đổi kích thước.
- `autoSize` làm ô tự giãn theo nội dung. Bạn truyền `true`, hoặc `{ minRows, maxRows }` nếu muốn giới hạn. Khi nội dung dài hơn `maxRows`, ô bắt đầu cuộn. Vì chiều cao lúc này đi theo nội dung nên ô không còn tay nắm để kéo ở góc.
- `showCount` hiện số ký tự bên dưới ô, kèm giới hạn nếu có `maxlength`. Ký tự được đếm đúng như mắt người nhìn thấy.
- `change` và `input` mang theo event gốc của trình duyệt và được phát ở mỗi lần gõ phím. Khi bộ gõ đang ghép chữ, component không phát event nào, và nếu ô được render lại trong lúc đó thì chữ đang gõ vẫn còn. Nếu ô mất focus lúc từ còn gõ dở, component phát nội dung đúng như đang có.
  Trong Vue có một giới hạn: nếu form được gửi khi bộ gõ đang ghép chữ và focus vẫn ở trong ô, chẳng hạn do script gọi `requestSubmit()`, thì dữ liệu gửi đi là nội dung có trước khi ghép chữ.

Mỗi dòng chữ cao 22px và khung của ô thêm 10px, nên textarea một dòng cao bằng ô nhập cỡ `base` (32px).

Khi nằm trong form, component báo cho form item mỗi khi nội dung thay đổi và khi ô mất focus, qua tùy chọn plugin `formField`, giống `i-input`. Thông báo lỗi của form item được gắn làm mô tả cho thẻ textarea (`aria-describedby`). `class` và `style` được đặt lên phần tử gốc, còn mọi thuộc tính khác được chuyển cho thẻ textarea.

## Lớp expressive

Khi có `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms) thay vì hiện ra ngay. Nếu không bật công tắc này, viền hiện ra như bình thường.
