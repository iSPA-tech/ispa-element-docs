---
summary: "Một nhóm chip dạng viên để chọn một giá trị hoặc nhiều giá trị, ví dụ bộ lọc theo danh mục. Nhóm được làm từ radio hoặc checkbox gốc của HTML, nên form vẫn hoạt động khi không có script."
keyboard:
  - { keys: [Tab], action: "chế độ nhiều lựa chọn: di chuyển từ chip này sang chip khác; chế độ một lựa chọn: vào và rời nhóm" }
  - { keys: [Space], action: "chế độ nhiều lựa chọn: bật hoặc tắt chip đang có focus" }
  - { keys: [ArrowDown, ArrowRight, ArrowUp, ArrowLeft], action: "chế độ một lựa chọn: chuyển sang chip trước hoặc sau và chọn chip đó (radio gốc)" }
reduced:
  - "đổi màu nền và màu viền ngay lập tức"
---
# Chip group

Lấy cảm hứng từ Lucian UX/UI Prompt #019 và #242 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#019

Dùng cho thanh lọc hoặc danh sách chọn ngắn: danh mục, thẻ, loại địa điểm, buổi trong ngày.

- `options` là danh sách các mục có dạng `{ value, label, count?, disabled? }`. `count` hiện sau nhãn bằng chữ màu nhạt, theo dạng `(12)`.
- Khi `multiple` tắt (mặc định), nhóm dùng radio và chỉ chọn được một giá trị. `v-model` chính là giá trị đó. Nhóm không có trạng thái "không chọn". Nếu trang cần, hãy thêm một mục "Tất cả". Khi `multiple` bật, nhóm dùng checkbox. `v-model` là một mảng, các phần tử xếp theo đúng thứ tự của `options`.
- `name` là tên trường của form. Ở chế độ `multiple`, các input có tên `name[]`, nên form GET gửi `type[]=a&type[]=b`. Nhóm một lựa chọn chỉ gửi một giá trị. Cách này vẫn chạy khi tắt script.
- `label` là bắt buộc và là tên của nhóm. Nó hiện dưới dạng `legend` mà người dùng nhìn thấy, trừ khi bật `hideLabel`. Khi đó, `label` chỉ dành cho trình đọc màn hình.
- Chip đã chọn có dấu tích đứng trước nhãn. Nhờ vậy trạng thái không chỉ dựa vào màu sắc.
- `size`: `base` (cao 44px) hoặc `sm` (cao 36px, vùng bấm được đệm lên 44px).
- Khi tắt `wrap`, các chip nằm trên một hàng và cuộn ngang, có scroll snap. Dùng cách này cho thanh danh mục trên điện thoại.
- `autoSubmit` gửi form gần nhất mỗi khi giá trị đổi (`requestSubmit()`). Tính năng này cần script.
- Vue phát `update:modelValue`, rồi phát `change`, kèm giá trị mới. Blade phát sự kiện `change` gốc từ các input, và sự kiện này nổi bọt lên tới nhóm.
- Blade nhận `value`: một giá trị, hoặc một danh sách khi ở chế độ `multiple`. Sau khi gửi form bị lỗi, Blade điền lại các giá trị từ `old()`.

## Chế độ biểu cảm

Không có lớp biểu cảm. Chỉ có preset calm. Việc đổi màu của chip là toàn bộ chuyển động.
