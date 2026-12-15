---
summary: "Một sự kiện của timeline. Chấm tròn mang màu trạng thái hoặc màu trong bảng màu, và nội dung nằm bên cạnh chấm."
---
# Timeline item

Đường kẻ chạy xuống từ chấm tròn đến item kế tiếp. Item cuối cùng không có đường kẻ.

- `color`: `blue` (mặc định), `green`, `red`, `gray`, hoặc tên một trạng thái (`success`, `error`, `warning`, `processing`). Mọi màu hex hoặc rgb khác sẽ tô chấm tròn. Tên không xác định sẽ dùng màu mặc định.
- Chấm tròn chỉ để trang trí. Ý nghĩa nằm ở văn bản của item, nên màu sắc không bao giờ là cách duy nhất để báo thông tin.

## Chế độ expressive

Không có hiệu ứng expressive riêng.

Trong một timeline có bật `progress`, mỗi item có thêm `data-state` (`lit` hoặc `idle`), và đường kẻ của item có phần tô màu chạy dần xuống. Xem thêm ở trang timeline.
