---
summary: "Nút có trạng thái bật hoặc tắt, như thích hoặc lưu. Icon được tô đầy khi bật, có thể kèm số đếm và trạng thái đang tải khi việc lưu chưa xong."
keyboard:
  - { keys: [Enter, Space], action: "bật hoặc tắt" }
reduced:
  - "không đổi kích thước icon"
  - "không có hiệu ứng chấm bay ra"
---
# Toggle button

Lấy cảm hứng từ Lucian UX/UI Prompt #022 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#022

Dùng cho nút thích, lưu hoặc yêu thích. Bấm một lần để bật, bấm lần nữa để tắt.

- `label` là tên của nút và không bao giờ đổi, ví dụ "Thích" hoặc "Lưu bài". Trạng thái được ghi trong `aria-pressed`, không phải trong tên. Vì vậy trình đọc màn hình đọc là "Thích, toggle button, pressed".
- `icon` là `heart` (mặc định), `bookmark` hoặc `star`. Khi tắt, icon là đường viền. Khi bật, icon được tô đầy và đổi sang màu của hành động: đỏ với `heart`, còn các icon khác dùng màu thương hiệu.
- `count` hiện sau nhãn, dùng `tabular-nums` và có chỗ cho ba chữ số. Nhờ vậy, khi số đổi từ 99 sang 100, độ rộng nút không bị nhảy. Số này do trang quản lý: hãy đổi `count` cùng lúc với `pressed`. Khi `count` là `null`, không có số nào hiện ra.
- Trạng thái đổi ngay khi người dùng bấm. Với Vue, component phát `update:pressed` (dùng `v-model:pressed`) và `change` kèm giá trị mới. Với Blade, component phát `ispa-toggle-button-change` với `detail: { pressed }`. Trang tự lưu và tự hoàn tác. Nếu server từ chối, hãy đặt lại `pressed` và `count`.
- Khi `loading` bật, mọi lần bấm đều bị bỏ qua và nút có `aria-busy="true"`. Nút vẫn giữ focus vì không bị `disabled`.
- Với Blade, trang có thể đổi trạng thái của nút bằng sự kiện `ispa-toggle-button-set` gửi đến nút, với `detail: { pressed?, count?, loading? }`.

## Chế độ biểu cảm

Khi có `data-motion="expressive"`, bấm nút sẽ phóng icon từ 1 lên 1.25 rồi về lại trong 300ms. Đồng thời, sáu chấm nhỏ bay ra từ icon trong 400ms. Khi bỏ chọn thì không có hiệu ứng này, và chế độ giảm chuyển động cũng không có.
