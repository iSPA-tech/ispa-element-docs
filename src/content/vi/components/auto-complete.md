---
summary: "Ô nhập văn bản gợi ý giá trị khi người dùng gõ; vẫn cho phép nhập bất kỳ văn bản nào."
keyboard:
  - "mở danh sách gợi ý; chuyển đến gợi ý kế tiếp hoặc gợi ý trước đó"
  - "đưa gợi ý đang được chọn vào ô nhập; nếu chưa có gợi ý nào được chọn, Enter được để cho biểu mẫu xử lý"
  - "đóng danh sách gợi ý và giữ nguyên văn bản"
  - "đóng danh sách gợi ý và chuyển focus sang phần tử tiếp theo"
reduced:
  - "hiện ngay lập tức"
---
# Auto-complete

Ô nhập văn bản có gợi ý. `v-model` giữ phần văn bản: người dùng có thể chọn một gợi ý hoặc gõ bất kỳ nội dung nào.

- `options`: danh sách chuỗi, hoặc các đối tượng `{ value, label }`. Khi chọn một gợi ý, `value` của nó được đưa vào ô nhập và `select` được phát ra.
- `filterOption`: `true` (mặc định) giữ lại các gợi ý chứa văn bản đã gõ; một hàm
  `(input, option)` sẽ quyết định gợi ý nào được giữ; `false` hiển thị gợi ý đúng như được cung cấp, dùng cho các gợi ý lấy từ máy chủ khi có `search`.
- Danh sách chỉ hiện khi có gợi ý để hiển thị.
- `allowClear` thêm một nút xóa nội dung ô nhập; nút này không nằm trong thứ tự Tab.

Home, End và các phím chuyển trang di chuyển con trỏ như trong mọi ô nhập văn bản: chỉ các phím mũi tên và Enter điều khiển danh sách.

Component báo thay đổi và blur cho form item thông qua tùy chọn plugin `formField`, giống như `i-input`.

## Chế độ expressive

Với `data-motion="expressive"`, bảng gợi ý mờ dần và phóng to từ điểm neo (`animate-pop-in`, 160ms), gốc phóng to theo `data-placement`, nên bảng bị lật lên phía trên điểm neo sẽ phóng ra từ cạnh dưới. Với `data-look="expressive"`, bảng là một bề mặt kính mờ (`bg-glass`, `backdrop-blur-md`, `inset-ring-glass-line`, `shadow-lift`). Bảng không có hiệu ứng thoát: khi đóng, nó bị gỡ ngay, nên không còn bảng mờ dở dang. Tám tùy chọn đầu tiên cũng hiện dần, cách nhau 15ms.
