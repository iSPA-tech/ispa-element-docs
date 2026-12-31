---
summary: "Ô nhập văn bản nhiều dòng. Có thể tự giãn theo nội dung và hiển thị số ký tự."
keyboard:
  - "thêm một dòng và phát event pressEnter"
reduced:
  - "chuyển trạng thái ngay lập tức"
---
# Textarea

Ô nhập văn bản cho nhiều dòng. `v-model` giữ nội dung của ô.

- `rows` đặt chiều cao. Người dùng có thể kéo góc để đổi kích thước.
- `autoSize` làm ô tự giãn theo nội dung. Bạn có thể truyền `true`, hoặc `{ minRows, maxRows }` để giới hạn. Khi vượt quá `maxRows`, ô sẽ cuộn. Tay nắm ở góc bị bỏ, vì chiều cao lúc này đi theo nội dung.
- `showCount` hiện số ký tự dưới ô. Nếu có `maxlength`, ô còn hiện giới hạn. Ký tự được đếm giống cách người ta đếm bằng mắt.
- `change` và `input` mang event gốc, phát ra ở mỗi lần gõ phím. Không có gì được phát ra trong khi bộ gõ (input method) đang soạn chữ, và nếu ô được render lại trong lúc đó, chữ đang soạn vẫn được giữ. Ô mất focus khi đang gõ dở một từ sẽ phát văn bản đúng như đang có.
  Giới hạn trong Vue: một lần submit giữa lúc đang soạn chữ mà focus vẫn ở trong ô, chẳng hạn do script gọi `requestSubmit()`, sẽ gửi văn bản có trước đó.

Một dòng cao 22px, khung thêm 10px. Vì vậy một dòng có chiều cao bằng một control `base` (32px).

Khi nằm trong biểu mẫu, component báo thay đổi và sự kiện blur cho form item qua tùy chọn plugin `formField`, giống `i-input`. Thông báo mà form item hiển thị được gắn làm mô tả cho textarea gốc (`aria-describedby`). `class` và `style` được chuyển cho phần tử gốc. Mọi attribute khác được chuyển cho thẻ textarea gốc.

## Lớp expressive

Khi có `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms), thay vì hiện ra ngay. Không bật công tắc thì không có gì thay đổi.
