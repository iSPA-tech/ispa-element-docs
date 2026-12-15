---
summary: "Ô đánh dấu chọn. Dùng riêng cho lựa chọn có hoặc không, hoặc đặt trong một nhóm checkbox để chọn một trong nhiều giá trị."
keyboard:
  - "Nhấn Space để bật hoặc tắt ô."
reduced:
  - "Trạng thái đổi ngay lập tức."
---
# Checkbox

Đây là checkbox gốc của trình duyệt, với giao diện của element. `v-model` giữ giá trị `true` hoặc `false`.

- `change` trả về event gốc của trình duyệt. `$event.target.checked` là trạng thái mới.
- `indeterminate` hiển thị một thanh ngang thay cho dấu tick. Trình đọc màn hình sẽ đọc ô này là trạng thái hỗn hợp. Prop này chỉ dùng để hiển thị. Trang tự quyết định khi nào một số mục (nhưng chưa phải tất cả) được chọn. Thường dùng cho ô "chọn tất cả".
- Bên trong `i-checkbox-group`, hãy đặt `value` cho từng ô. Nhóm sẽ giữ danh sách các giá trị đã chọn, còn ô bỏ qua `v-model`.
- Slot là nhãn của ô. Bấm vào nhãn sẽ bật hoặc tắt ô. Nếu không có nhãn, hãy truyền `aria-label`.

`class` và `style` được chuyển cho nhãn. Mọi attribute khác được chuyển cho checkbox gốc.

## Hiệu ứng expressive

Với `data-motion="expressive"`, dấu tick được vẽ dần (`animate-draw`, 180ms, `stroke-dashoffset`). Nếu không bật công tắc này, không có gì thay đổi.
