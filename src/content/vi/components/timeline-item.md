---
summary: "Một sự kiện của timeline. Chấm tròn mang màu trạng thái hoặc màu trong bảng màu, và nội dung nằm bên cạnh chấm."
---
# Timeline item

Đường kẻ chạy xuống từ chấm tròn đến item kế tiếp. Item cuối cùng không có đường kẻ.

- `color`: `blue` (mặc định), `green`, `red`, `gray`, hoặc tên một trạng thái (`success`, `error`, `warning`, `processing`). Một màu hex (3, 4, 6 hoặc 8 chữ số) hoặc `rgb()`/`rgba()` gồm các số thuần sẽ tô chấm tròn. Mọi giá trị khác dùng màu mặc định: giá trị này có thể đến từ dữ liệu và cuối cùng nằm trong attribute `style`, nên nó được đưa qua `cssColor` (core) trước.
- Chấm tròn chỉ để trang trí. Ý nghĩa nằm ở văn bản của item, nên màu sắc không bao giờ là cách duy nhất để báo thông tin.

## Lớp expressive

Không có hiệu ứng expressive riêng.

Trong một timeline có bật `progress`, mỗi item có thêm `data-state` (`lit` hoặc `idle`), và đường kẻ của item có phần tô màu chạy dần xuống. Xem thêm ở trang timeline.
