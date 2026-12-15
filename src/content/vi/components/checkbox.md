---
summary: "Ô để đánh dấu chọn: dùng riêng cho lựa chọn có hoặc không, hoặc đặt trong một nhóm checkbox để chọn một trong nhiều giá trị."
keyboard:
  - "bật hoặc tắt"
reduced:
  - "đổi trạng thái ngay lập tức"
---
# Checkbox

Checkbox gốc của trình duyệt với giao diện của element. `v-model` giữ giá trị `true` hoặc `false`.

- `change` trả về event gốc của trình duyệt, giống checkbox của ant-design-vue: `$event.target.checked` là trạng thái mới.
- `indeterminate` hiển thị một thanh ngang thay cho dấu tick và được đọc là trạng thái hỗn hợp. Prop này chỉ phục vụ hiển thị: trang tự quyết định khi nào một số mục (chưa phải tất cả) được chọn, thường dùng cho ô "chọn tất cả".
- Bên trong `i-checkbox-group`, hãy đặt `value` cho từng ô; nhóm giữ danh sách các giá trị đã chọn và ô bỏ qua `v-model`.
- Slot là nhãn. Bấm vào nhãn sẽ bật hoặc tắt ô. Nếu không có nhãn, hãy truyền `aria-label`.

`class` và `style` được chuyển cho nhãn; mọi attribute khác được chuyển cho checkbox gốc.

## Expressive

Với `data-motion="expressive"`, dấu tick được vẽ dần (`animate-draw`, 180ms, `stroke-dashoffset`). Nếu không bật công tắc này thì không có gì thay đổi.
