---
summary: "Ô nhập văn bản nhiều dòng, có thể tự giãn theo văn bản và hiển thị số ký tự."
keyboard:
  - "thêm một dòng và phát pressEnter"
reduced:
  - "chuyển trạng thái ngay lập tức"
---
# Textarea

Ô nhập văn bản cho nhiều dòng. `v-model` giữ văn bản của nó.

- `rows` đặt chiều cao. Người dùng có thể kéo góc để đổi kích thước.
- `autoSize` làm cho nó tự giãn theo văn bản: `true`, hoặc `{ minRows, maxRows }` để giới hạn. Vượt quá
  `maxRows` thì cuộn. Tay nắm ở góc bị bỏ, vì chiều cao đi theo văn bản.
- `showCount` hiển thị số ký tự dưới ô, và giới hạn nếu có `maxlength`. Ký tự được
  đếm theo cách một người đếm.
- `change` và `input` mang sự kiện gốc ở mỗi lần gõ phím, giống textarea của ant-design-vue. Không có gì được
  phát ra trong khi trình gõ (input method) đang soạn.

Một dòng cao 22px và khung thêm 10px, nên một dòng cao bằng một control `base` (32px).

Trong biểu mẫu, nó báo thay đổi và blur cho form item thông qua tùy chọn plugin `formField`, giống như `i-input`.
`class` và `style` được chuyển cho phần tử gốc; mọi attribute khác được chuyển cho textarea gốc.

## Chế độ expressive

Với `data-motion="expressive"`, viền focus mở rộng dần từ 0 trong `duration-fast` (150ms) thay vì xuất hiện ngay. Không có gì thay đổi nếu không bật công tắc này.
