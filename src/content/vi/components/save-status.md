---
summary: "Một dòng nhỏ cho biết form hoặc tài liệu đang lưu, đã lưu hay lưu lỗi. Khi lỗi, có nút thử lại."
keyboard:
  - { keys: [Enter, Space], action: "nhấn nút Thử lại" }
reduced:
  - "đổi ngay, không chuyển động"
  - "đứng yên"
---
# Save status

Lấy cảm hứng từ Lucian UX/UI Prompt #355 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#355

Dùng cho form hoặc trình chỉnh sửa tự lưu. Component nằm cạnh tiêu đề hoặc các nút thao tác, và luôn chỉ chiếm một dòng.

- `idle`: không hiện gì, nhưng phần tử vẫn nằm trên trang. Nhờ vậy vùng live region đã sẵn sàng trước lần thay đổi đầu tiên.
- `saving`: một biểu tượng xoay nhỏ và dòng chữ "Đang lưu…".
- `saved`: biểu tượng dấu tích và chữ "Đã lưu". Khi có `savedAt` (chuỗi ISO hoặc Date), chữ sẽ là "Đã lưu 2 phút trước". Khoảng thời gian tương đối lấy từ `Intl.RelativeTimeFormat`, theo `locale`; để trống thì dùng ngôn ngữ của ứng dụng; `vi_VN` được tính là `vi-VN`. Khi đang hiện, dòng này được cập nhật mỗi phút một lần.
- `error`: biểu tượng màu `danger`, dòng "Không lưu được" và nút chữ "Thử lại". Khi khách nhấn, sự kiện `retry` được gọi. View Blade phát `ispa-save-status-retry` trên phần tử gốc.
- Chỉ có một phần tử `role="status"`, và nó chỉ chứa chữ của `saved` và `error`. Chữ của `saving` vẫn hiện trên màn hình nhưng bị ẩn khỏi trình đọc màn hình (`aria-hidden`). Nhờ vậy, trình đọc màn hình không đọc "Đang lưu…" sau mỗi lần tự lưu.
- View Blade còn lắng nghe sự kiện window `ispa-save-status` với `detail: { id, state, savedAt? }`, nên script trên trang có thể điều khiển component. Phần tử gốc cần có `id` để việc này chạy. Sự kiện gửi cho `id` khác sẽ bị bỏ qua.

## Lớp expressive

Biểu tượng chỉ xoay khi đang lưu, và vẫn đứng yên khi người dùng bật giảm chuyển động. Khi trạng thái đổi, biểu tượng và chữ hiện dần lên bằng hiệu ứng mờ.
